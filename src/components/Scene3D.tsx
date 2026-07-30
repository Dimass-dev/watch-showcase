import { Component, type ErrorInfo, type ReactNode, Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { WATCH_EDITIONS, type EditionId } from '../data/watchData';
import { scrollState } from '../state/scrollState';

useGLTF.preload('/models/watch.glb', '/draco/');

interface Scene3DProps {
  activeEdition: EditionId;
  onModelReady?: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Graceful fallback rendered below
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-obsidian">
          <div className="text-center px-6">
            <p className="font-mono text-xs tracking-horology uppercase text-champagne">
              WEBGL STUDIO FALLBACK
            </p>
            <p className="mt-2 text-sm text-steel-muted">
              3D rendering requires WebGL hardware acceleration.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface KeyframePose {
  camPos: [number, number, number];
  lookAt: [number, number, number];
  watchPos: [number, number, number];
  watchRot: [number, number, number];
  watchScale: number;
}

const EXPLODE_Z_OFFSETS: Record<string, number> = {
  'Glass Face': 1.48,
  'Bezel Frame': 0.78,
  Hands: 0.46,
  'Watch Face': 0.08,
  'Button Metal': -0.1,
  'Button Plastic': -0.1,
  'Backplate Khronos': -0.96,
  'Band Carbon Fiber': -0.58,
  'Band Plastic': -0.56,
  'Clasp DGG': -0.64,
};

const CORE_PILLAR_POSITIONS: ReadonlyArray<[number, number, number]> = Array.from(
  { length: 8 },
  (_, idx) => {
    const angle = (idx / 8) * Math.PI * 2;
    return [Math.cos(angle) * 0.56, Math.sin(angle) * 0.56, 0.04];
  }
);

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

interface PoseSet {
  heroStart: KeyframePose;
  macroDial: KeyframePose;
  macroBezel: KeyframePose;
  macroPushers: KeyframePose;
  calibreExploded: KeyframePose;
  editionsStage: KeyframePose;
  specsFinale: KeyframePose;
}

function createPoseSet(isCompact: boolean): PoseSet {
  const xOffset = isCompact ? 0 : 1;
  return {
    heroStart: {
      camPos: [0.35, 0.25, isCompact ? 7.6 : 6.1],
      lookAt: [0, 0, 0],
      watchPos: [0.78 * xOffset, -0.06, 0],
      watchRot: [-0.14, -0.34, 0.04],
      watchScale: isCompact ? 0.56 : 0.68,
    },
    macroDial: {
      camPos: [0.08, 0.08, isCompact ? 4.4 : 3.45],
      lookAt: [0.05, 0.02, 0.2],
      watchPos: [0.18 * xOffset, 0.0, 0],
      watchRot: [-0.04, 0.08, 0.0],
      watchScale: isCompact ? 0.64 : 0.76,
    },
    macroBezel: {
      camPos: [-1.85, 1.15, isCompact ? 4.1 : 3.15],
      lookAt: [0.0, 0.12, 0.25],
      watchPos: [-0.16 * xOffset, -0.04, 0],
      watchRot: [0.18, 0.36, -0.06],
      watchScale: isCompact ? 0.64 : 0.76,
    },
    macroPushers: {
      camPos: [2.85, -0.22, isCompact ? 3.5 : 2.65],
      lookAt: [0.12, -0.04, 0.0],
      watchPos: [0.22 * xOffset, 0.02, 0],
      watchRot: [-0.08, -0.22, 0.04],
      watchScale: isCompact ? 0.62 : 0.74,
    },
    calibreExploded: {
      camPos: [-3.35, 1.18, isCompact ? 6.4 : 5.1],
      lookAt: [0.15, -0.02, 0.0],
      watchPos: [0.82 * xOffset, 0.0, 0],
      watchRot: [0.06, 0.28, -0.04],
      watchScale: isCompact ? 0.52 : 0.64,
    },
    editionsStage: {
      camPos: [0.3, 0.28, isCompact ? 7.2 : 5.65],
      lookAt: [0, 0, 0],
      watchPos: [-0.88 * xOffset, isCompact ? 0.3 : 0.0, 0],
      watchRot: [-0.1, 0.34, -0.03],
      watchScale: isCompact ? 0.56 : 0.68,
    },
    specsFinale: {
      camPos: [1.35, -0.85, isCompact ? 8.2 : 6.7],
      lookAt: [0, -0.15, 0],
      watchPos: [0.95 * xOffset, 0.35, -0.4],
      watchRot: [-0.26, -0.58, 0.08],
      watchScale: isCompact ? 0.52 : 0.62,
    },
  };
}

const DESKTOP_POSES = createPoseSet(false);
const COMPACT_POSES = createPoseSet(true);

// Pre-allocated scratch poses so useFrame performs zero heap allocations per frame
const SCRATCH_POSE: KeyframePose = {
  camPos: [0, 0, 0],
  lookAt: [0, 0, 0],
  watchPos: [0, 0, 0],
  watchRot: [0, 0, 0],
  watchScale: 1,
};

const SCRATCH_MACRO_POSE: KeyframePose = {
  camPos: [0, 0, 0],
  lookAt: [0, 0, 0],
  watchPos: [0, 0, 0],
  watchRot: [0, 0, 0],
  watchScale: 1,
};

function blendPoseInto(out: KeyframePose, a: KeyframePose, b: KeyframePose, t: number): void {
  const k = clamp01(t);
  out.camPos[0] = lerp(a.camPos[0], b.camPos[0], k);
  out.camPos[1] = lerp(a.camPos[1], b.camPos[1], k);
  out.camPos[2] = lerp(a.camPos[2], b.camPos[2], k);
  out.lookAt[0] = lerp(a.lookAt[0], b.lookAt[0], k);
  out.lookAt[1] = lerp(a.lookAt[1], b.lookAt[1], k);
  out.lookAt[2] = lerp(a.lookAt[2], b.lookAt[2], k);
  out.watchPos[0] = lerp(a.watchPos[0], b.watchPos[0], k);
  out.watchPos[1] = lerp(a.watchPos[1], b.watchPos[1], k);
  out.watchPos[2] = lerp(a.watchPos[2], b.watchPos[2], k);
  out.watchRot[0] = lerp(a.watchRot[0], b.watchRot[0], k);
  out.watchRot[1] = lerp(a.watchRot[1], b.watchRot[1], k);
  out.watchRot[2] = lerp(a.watchRot[2], b.watchRot[2], k);
  out.watchScale = lerp(a.watchScale, b.watchScale, k);
}

function computeTargetPose(isCompact: boolean, outPose: KeyframePose): number {
  const poses = isCompact ? COMPACT_POSES : DESKTOP_POSES;

  const h = scrollState.heroProgress;
  const m = scrollState.macroProgress;
  const c = scrollState.calibreProgress;
  const e = scrollState.editionsProgress;
  const s = scrollState.specsProgress;

  // Start with Hero -> Macro Dial transition
  blendPoseInto(outPose, poses.heroStart, poses.macroDial, smoothstep(0.15, 1.0, h));

  // Macro Inspection pinned sequence (Dial -> Bezel -> Pushers)
  if (m > 0.001) {
    if (m < 0.5) {
      blendPoseInto(SCRATCH_MACRO_POSE, poses.macroDial, poses.macroBezel, smoothstep(0.05, 0.48, m));
    } else {
      blendPoseInto(
        SCRATCH_MACRO_POSE,
        poses.macroBezel,
        poses.macroPushers,
        smoothstep(0.52, 0.95, m)
      );
    }
    const macroWeight = smoothstep(0.0, 0.08, m);
    blendPoseInto(outPose, outPose, SCRATCH_MACRO_POSE, macroWeight);
  }

  // Calibre & Architecture exploded view
  let explode = 0;
  if (c > 0.001) {
    const enterCalibre = smoothstep(0.0, 0.28, c);
    blendPoseInto(outPose, outPose, poses.calibreExploded, enterCalibre);
    // Smooth trapezoid: expand in, hold during reading, close cleanly on exit
    const rampUp = smoothstep(0.08, 0.34, c);
    const rampDown = 1 - smoothstep(0.76, 0.98, c);
    explode = rampUp * rampDown;
  }

  // Edition Switcher showcase
  if (e > 0.001) {
    const enterEditions = smoothstep(0.0, 0.35, e);
    blendPoseInto(outPose, outPose, poses.editionsStage, enterEditions);
    explode *= 1 - smoothstep(0.0, 0.15, e);
  }

  // Specs & Footer atmospheric close
  if (s > 0.001) {
    const enterSpecs = smoothstep(0.0, 0.55, s);
    blendPoseInto(outPose, outPose, poses.specsFinale, enterSpecs);
  }

  return explode;
}

function WatchModel({ activeEdition, onModelReady }: Scene3DProps) {
  const { scene } = useGLTF('/models/watch.glb', '/draco/');
  const { camera, size } = useThree();

  const rigRef = useRef<THREE.Group>(null);
  const coreRingsRef = useRef<THREE.Group>(null);
  const lookAtVec = useRef(new THREE.Vector3(0, 0, 0));

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);

  const editionData = useMemo(
    () => WATCH_EDITIONS.find((ed) => ed.id === activeEdition) ?? WATCH_EDITIONS[0],
    [activeEdition]
  );

  // Clone GLB hierarchy + materials once so we own every material instance safely
  const { clonedScene, explodeTargets, secondsHand, trackedMaterials } = useMemo(() => {
    const root = scene.clone(true);
    const targets: Array<{ node: THREE.Object3D; baseZ: number; zOffset: number }> = [];
    let handSeconds: THREE.Object3D | null = null;
    const mats: {
      bezel: THREE.MeshStandardMaterial[];
      buttonMetal: THREE.MeshStandardMaterial[];
      handAccent: THREE.MeshStandardMaterial[];
      backplate: THREE.MeshStandardMaterial[];
      band: THREE.MeshStandardMaterial[];
    } = {
      bezel: [],
      buttonMetal: [],
      handAccent: [],
      backplate: [],
      band: [],
    };

    root.traverse((obj) => {
      if (obj.name) {
        const zOffset = EXPLODE_Z_OFFSETS[obj.name];
        if (zOffset !== undefined) {
          targets.push({ node: obj, baseZ: obj.position.z, zOffset });
        }
        if (obj.name === 'Hand Seconds') {
          handSeconds = obj;
        }
      }

      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;

        const cloneAndTrack = (mat: THREE.Material): THREE.Material => {
          const cloned = mat.clone();
          if ((cloned as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
            const std = cloned as THREE.MeshStandardMaterial;
            std.envMapIntensity = 1.2;

            if (std.name === 'Bezel Frame' || mesh.name === 'Bezel Frame') {
              mats.bezel.push(std);
            } else if (
              std.name === 'Button Metal' ||
              std.name === 'Clasp DGG' ||
              mesh.name === 'Button Metal' ||
              mesh.name === 'Clasp DGG'
            ) {
              mats.buttonMetal.push(std);
            } else if (std.name === 'Hand Color' || std.name === 'Hand Metal') {
              mats.handAccent.push(std);
            } else if (std.name === 'Backplate Khronos' || mesh.name === 'Backplate Khronos') {
              mats.backplate.push(std);
            } else if (
              std.name === 'Band Carbon Fiber' ||
              std.name === 'Band Plastic' ||
              std.name === 'Button Plastic'
            ) {
              mats.band.push(std);
            } else if (std.name === 'Glass Face' || mesh.name === 'Glass Face') {
              std.roughness = 0.04;
              std.metalness = 0.08;
              std.envMapIntensity = 1.8;
            }
          }
          return cloned;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(cloneAndTrack);
        } else if (mesh.material) {
          mesh.material = cloneAndTrack(mesh.material);
        }
      }
    });

    return {
      clonedScene: root,
      explodeTargets: targets,
      secondsHand: handSeconds as THREE.Object3D | null,
      trackedMaterials: mats,
    };
  }, [scene]);

  // Pre-parsed Color instances per active edition to avoid per-frame hex parsing
  const targetColors = useMemo(() => {
    const cfg = editionData.materials;
    return {
      bezel: new THREE.Color(cfg.bezelColor),
      buttonMetal: new THREE.Color(cfg.buttonMetalColor),
      handAccent: new THREE.Color(cfg.handAccentColor),
      backplate: new THREE.Color(cfg.backplateColor),
      band: new THREE.Color(cfg.bandTint),
      keyLight: new THREE.Color(cfg.keyLightColor),
      rimLight: new THREE.Color(cfg.rimLightColor),
      accentLight: new THREE.Color(cfg.accentLightColor),
    };
  }, [editionData]);

  const materialsSettledRef = useRef(false);

  useEffect(() => {
    materialsSettledRef.current = false;
  }, [editionData]);

  useEffect(() => {
    scrollState.isLoaded = true;
    onModelReady?.();
  }, [onModelReady]);

  // Dispose cloned materials on unmount
  useEffect(() => {
    return () => {
      clonedScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else if (mesh.material) {
            mesh.material.dispose();
          }
        }
      });
    };
  }, [clonedScene]);

  const currentExplodeRef = useRef(0);
  const lastAppliedExplodeRef = useRef(-1);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.getElapsedTime();
    const isCompact = size.width < 1024;
    const dampLambda = 4.6;

    // 1. Camera + Watch Rig Pose (allocation-free)
    const explode = computeTargetPose(isCompact, SCRATCH_POSE);
    const pose = SCRATCH_POSE;

    // Subtle breathing motion & gentle pointer parallax
    const floatY = Math.sin(elapsed * 1.15) * 0.035;
    const editionsTurntable =
      scrollState.editionsProgress > 0.02 && scrollState.specsProgress < 0.3
        ? Math.sin(elapsed * 0.55) * 0.28 * smoothstep(0.02, 0.3, scrollState.editionsProgress)
        : 0;

    const parallaxX = scrollState.pointerX * 0.14;
    const parallaxY = scrollState.pointerY * 0.09;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pose.camPos[0] + parallaxX * 1.2,
      dampLambda,
      dt
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      pose.camPos[1] - parallaxY * 0.8,
      dampLambda,
      dt
    );
    camera.position.z = THREE.MathUtils.damp(camera.position.z, pose.camPos[2], dampLambda, dt);

    lookAtVec.current.x = THREE.MathUtils.damp(lookAtVec.current.x, pose.lookAt[0], dampLambda, dt);
    lookAtVec.current.y = THREE.MathUtils.damp(lookAtVec.current.y, pose.lookAt[1], dampLambda, dt);
    lookAtVec.current.z = THREE.MathUtils.damp(lookAtVec.current.z, pose.lookAt[2], dampLambda, dt);
    camera.lookAt(lookAtVec.current);

    if (rigRef.current) {
      rigRef.current.position.x = THREE.MathUtils.damp(
        rigRef.current.position.x,
        pose.watchPos[0],
        dampLambda,
        dt
      );
      rigRef.current.position.y = THREE.MathUtils.damp(
        rigRef.current.position.y,
        pose.watchPos[1] + floatY,
        dampLambda,
        dt
      );
      rigRef.current.position.z = THREE.MathUtils.damp(
        rigRef.current.position.z,
        pose.watchPos[2],
        dampLambda,
        dt
      );

      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        pose.watchRot[0] + parallaxY * 0.45,
        dampLambda,
        dt
      );
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        pose.watchRot[1] + parallaxX * 0.6 + editionsTurntable,
        dampLambda,
        dt
      );
      rigRef.current.rotation.z = THREE.MathUtils.damp(
        rigRef.current.rotation.z,
        pose.watchRot[2],
        dampLambda,
        dt
      );

      const s = THREE.MathUtils.damp(rigRef.current.scale.x, pose.watchScale, dampLambda, dt);
      rigRef.current.scale.setScalar(s);
    }

    // 2. Smoothly animate exploded calibre layers along dial axis (+Z/-Z)
    currentExplodeRef.current = THREE.MathUtils.damp(currentExplodeRef.current, explode, 5.2, dt);
    const ex = currentExplodeRef.current < 0.0005 && explode === 0 ? 0 : currentExplodeRef.current;

    if (Math.abs(ex - lastAppliedExplodeRef.current) > 0.0001) {
      lastAppliedExplodeRef.current = ex;
      for (let i = 0; i < explodeTargets.length; i++) {
        const target = explodeTargets[i];
        target.node.position.z = target.baseZ + target.zOffset * ex;
      }
    }

    // Reveal inner machined calibre rings when exploded
    if (coreRingsRef.current) {
      const ringVisibility = smoothstep(0.08, 0.45, ex);
      const isVisible = ringVisibility > 0.01;
      coreRingsRef.current.visible = isVisible;
      if (isVisible) {
        coreRingsRef.current.scale.setScalar(0.88 + ringVisibility * 0.12);
        coreRingsRef.current.rotation.z = elapsed * 0.22;
      }
    }

    // 3. Live mechanical chronograph second hand sweep (28,800 vph = 8 ticks/sec)
    if (secondsHand) {
      const steppedSeconds = Math.floor(elapsed * 8) / 8;
      secondsHand.rotation.y = -(steppedSeconds / 60) * Math.PI * 2;
    }

    // 4. Smoothly interpolate PBR finishes & studio lighting for active edition
    if (!materialsSettledRef.current) {
      const cfg = editionData.materials;
      const matLerp = 1 - Math.exp(-5.0 * dt);
      let maxDelta = 0;

      const trackColorDelta = (c: THREE.Color, target: THREE.Color) => {
        const d =
          Math.abs(c.r - target.r) + Math.abs(c.g - target.g) + Math.abs(c.b - target.b);
        if (d > maxDelta) maxDelta = d;
      };

      for (const m of trackedMaterials.bezel) {
        m.color.lerp(targetColors.bezel, matLerp);
        m.metalness = lerp(m.metalness, cfg.bezelMetalness, matLerp);
        m.roughness = lerp(m.roughness, cfg.bezelRoughness, matLerp);
        m.envMapIntensity = lerp(m.envMapIntensity, cfg.envIntensity, matLerp);
        trackColorDelta(m.color, targetColors.bezel);
      }
      for (const m of trackedMaterials.buttonMetal) {
        m.color.lerp(targetColors.buttonMetal, matLerp);
        m.metalness = lerp(m.metalness, cfg.bezelMetalness, matLerp);
        m.roughness = lerp(m.roughness, Math.max(0.14, cfg.bezelRoughness - 0.03), matLerp);
        trackColorDelta(m.color, targetColors.buttonMetal);
      }
      for (const m of trackedMaterials.handAccent) {
        m.color.lerp(targetColors.handAccent, matLerp);
        m.metalness = lerp(m.metalness, 0.92, matLerp);
        m.roughness = lerp(m.roughness, 0.18, matLerp);
        trackColorDelta(m.color, targetColors.handAccent);
      }
      for (const m of trackedMaterials.backplate) {
        m.color.lerp(targetColors.backplate, matLerp);
        m.metalness = lerp(m.metalness, cfg.bezelMetalness, matLerp);
        m.roughness = lerp(m.roughness, cfg.bezelRoughness + 0.04, matLerp);
        trackColorDelta(m.color, targetColors.backplate);
      }
      for (const m of trackedMaterials.band) {
        m.color.lerp(targetColors.band, matLerp);
        trackColorDelta(m.color, targetColors.band);
      }

      if (keyLightRef.current) {
        keyLightRef.current.color.lerp(targetColors.keyLight, matLerp);
        trackColorDelta(keyLightRef.current.color, targetColors.keyLight);
      }
      if (rimLightRef.current) {
        rimLightRef.current.color.lerp(targetColors.rimLight, matLerp);
        rimLightRef.current.intensity = lerp(
          rimLightRef.current.intensity,
          cfg.rimLightIntensity,
          matLerp
        );
        trackColorDelta(rimLightRef.current.color, targetColors.rimLight);
        const rimDelta = Math.abs(rimLightRef.current.intensity - cfg.rimLightIntensity);
        if (rimDelta > maxDelta) maxDelta = rimDelta;
      }
      if (accentLightRef.current) {
        accentLightRef.current.color.lerp(targetColors.accentLight, matLerp);
        trackColorDelta(accentLightRef.current.color, targetColors.accentLight);
      }

      if (maxDelta < 0.001) {
        materialsSettledRef.current = true;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.22} color="#C9CED6" />

      {/* Primary studio key light */}
      <directionalLight
        ref={keyLightRef}
        position={[4.2, 5.4, 5.0]}
        intensity={2.4}
        color="#F3F6FA"
      />

      {/* Dramatic cool/warm rim backlight */}
      <spotLight
        ref={rimLightRef}
        position={[-5.2, 3.4, -4.2]}
        angle={0.55}
        penumbra={0.85}
        intensity={3.5}
        color="#C8A96A"
      />

      {/* Low champagne accent kicker */}
      <pointLight
        ref={accentLightRef}
        position={[3.4, -2.6, 2.2]}
        intensity={1.5}
        distance={14}
        color="#C8A96A"
      />

      {/* Procedural Swiss-studio reflection rig (zero external HDRI fetches) */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#F7F9FC"
          position={[0, 6.5, 2.5]}
          rotation={[Math.PI / 2.4, 0, 0]}
          scale={[11, 1.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#C8A96A"
          position={[6.5, 0.8, 1.2]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[2.2, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#B5CBE6"
          position={[-6.5, 1.6, -1.8]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[1.8, 9, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#FFFFFF"
          position={[0, 0, 7]}
          scale={[5, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#8A94A6"
          position={[0, -5.5, 3.5]}
          rotation={[-Math.PI / 2.5, 0, 0]}
          scale={[10, 2.5, 1]}
        />
      </Environment>

      {/* Main watch rig centered so the dial & case sit at origin */}
      <group ref={rigRef}>
        <group position={[0, 0, -0.35]}>
          <primitive object={clonedScene} />

          {/* Machined calibre core rings revealed between dial and caseback during explosion */}
          <group ref={coreRingsRef} position={[0, 0, -0.18]} visible={false}>
            <mesh>
              <torusGeometry args={[1.28, 0.045, 16, 72]} />
              <meshStandardMaterial color="#C8A96A" metalness={0.95} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0, -0.16]}>
              <torusGeometry args={[1.02, 0.032, 16, 64]} />
              <meshStandardMaterial color="#9BA3B0" metalness={0.94} roughness={0.26} />
            </mesh>
            <mesh position={[0, 0, 0.14]}>
              <ringGeometry args={[0.42, 0.72, 48]} />
              <meshStandardMaterial
                color="#B89756"
                metalness={0.92}
                roughness={0.28}
                side={THREE.DoubleSide}
              />
            </mesh>
            {/* Column-wheel micro pillar accents */}
            {CORE_PILLAR_POSITIONS.map((pos, idx) => (
              <mesh key={idx} position={pos} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.24, 12]} />
                <meshStandardMaterial color="#DFC690" metalness={0.96} roughness={0.18} />
              </mesh>
            ))}
          </group>
        </group>
      </group>

      <ContactShadows
        position={[0, -2.9, 0]}
        opacity={0.42}
        scale={12}
        blur={2.8}
        far={6}
        resolution={256}
        frames={1}
        color="#040507"
      />
    </>
  );
}

export default function Scene3D({ activeEdition, onModelReady }: Scene3DProps) {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none select-none"
      style={{ contain: 'strict' }}
      aria-hidden="true"
    >
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0.35, 0.25, 6.1], fov: 32, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: false,
            stencil: false,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.12,
          }}
        >
          <color attach="background" args={['#090A0D']} />
          <fog attach="fog" args={['#090A0D', 11, 24]} />
          <Suspense fallback={null}>
            <WatchModel activeEdition={activeEdition} onModelReady={onModelReady} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>

      {/* Subtle studio vignette overlay */}
      <div className="absolute inset-0 studio-vignette pointer-events-none" />
    </div>
  );
}
