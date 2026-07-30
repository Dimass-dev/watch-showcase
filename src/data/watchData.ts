export type EditionId = 'steel' | 'titanium' | 'noir-gold';

export interface EditionMaterialConfig {
  bezelColor: string;
  bezelMetalness: number;
  bezelRoughness: number;
  buttonMetalColor: string;
  handAccentColor: string;
  backplateColor: string;
  bandTint: string;
  keyLightColor: string;
  rimLightColor: string;
  rimLightIntensity: number;
  accentLightColor: string;
  envIntensity: number;
}

export interface WatchEdition {
  id: EditionId;
  ref: string;
  name: string;
  subtitle: string;
  shortLabel: string;
  caseMaterial: string;
  finish: string;
  strap: string;
  weight: string;
  price: string;
  editionRun: string;
  description: string;
  accentHex: string;
  accentSoftHex: string;
  badgeBg: string;
  swatchGradient: string;
  materials: EditionMaterialConfig;
}

export interface MacroCallout {
  id: string;
  index: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  positionClass: string;
  range: [number, number];
}

export interface CalibreLayer {
  id: string;
  code: string;
  name: string;
  material: string;
  thickness: string;
  description: string;
}

export interface SpecItem {
  category: string;
  label: string;
  value: string;
  detail: string;
}

export const WATCH_EDITIONS: WatchEdition[] = [
  {
    id: 'steel',
    ref: 'REF. V01-904L',
    name: '904L Brushed Steel',
    subtitle: 'Manufacture Chronograph · Satin-Brushed Case',
    shortLabel: '904L Steel',
    caseMaterial: 'Cold-forged 904L stainless steel',
    finish: 'Radial satin brushing with mirror-polished bevels',
    strap: 'Integrated carbon-vulcanized strap, deployant clasp',
    weight: '118 g',
    price: 'CHF 24,500',
    editionRun: 'Edition of 250',
    description:
      'Classic manufacture chronograph architecture milled from corrosion-resistant 904L steel. Longitudinal lug brushing contrasts with hand-polished chamfers to frame the tachymeter bezel.',
    accentHex: '#C9CED6',
    accentSoftHex: '#E6EAF0',
    badgeBg: 'rgba(201, 206, 214, 0.14)',
    swatchGradient: 'linear-gradient(135deg, #E6EAF0 0%, #98A1AF 55%, #5C6370 100%)',
    materials: {
      bezelColor: '#D6DBE3',
      bezelMetalness: 0.94,
      bezelRoughness: 0.2,
      buttonMetalColor: '#E1E6EE',
      handAccentColor: '#C8A96A',
      backplateColor: '#C9CED6',
      bandTint: '#2A2E35',
      keyLightColor: '#F3F6FA',
      rimLightColor: '#A9C0DC',
      rimLightIntensity: 3.4,
      accentLightColor: '#C8A96A',
      envIntensity: 1.15,
    },
  },
  {
    id: 'titanium',
    ref: 'REF. V01-TI5',
    name: 'Grade 5 Titanium',
    subtitle: 'Micro-Blasted Case · Anthracite Tone',
    shortLabel: 'Grade 5 Ti',
    caseMaterial: 'Grade 5 titanium alloy (Ti-6Al-4V)',
    finish: 'Micro-blasted satin finish, DLC-engraved titanium bezel',
    strap: 'Woven carbon fiber with titanium folding clasp',
    weight: '79 g',
    price: 'CHF 28,900',
    editionRun: 'Edition of 150',
    description:
      'Featherweight technical execution machined from aerospace-grade titanium. Its muted anthracite sheen diffuses studio light, drawing focus to the recessed chronograph registers.',
    accentHex: '#8FA8C8',
    accentSoftHex: '#C1D4EB',
    badgeBg: 'rgba(143, 168, 200, 0.15)',
    swatchGradient: 'linear-gradient(135deg, #9AA5B4 0%, #58616E 52%, #2B3038 100%)',
    materials: {
      bezelColor: '#6D7684',
      bezelMetalness: 0.88,
      bezelRoughness: 0.34,
      buttonMetalColor: '#8B96A6',
      handAccentColor: '#9CC2EB',
      backplateColor: '#626A77',
      bandTint: '#1F242C',
      keyLightColor: '#DCE8F7',
      rimLightColor: '#7EA7D8',
      rimLightIntensity: 3.8,
      accentLightColor: '#90B8E8',
      envIntensity: 1.05,
    },
  },
  {
    id: 'noir-gold',
    ref: 'REF. V01-AU18',
    name: '18K Noir Gold',
    subtitle: 'Obsidian DLC · Champagne Gold Accents',
    shortLabel: 'Noir Gold',
    caseMaterial: 'Obsidian DLC steel & 18K 750 champagne gold',
    finish: 'Diamond-like carbon matte finish with polished gold bezel',
    strap: 'Matte woven carbon with 18K gold deployant clasp',
    weight: '142 g',
    price: 'CHF 41,800',
    editionRun: 'Limited to 50',
    description:
      'An evening interpretation of Calibre 01 pairing a deep matte obsidian case with warm 18K champagne gold across the bezel, crown, pushers, and chronograph hands.',
    accentHex: '#C8A96A',
    accentSoftHex: '#E5CA8F',
    badgeBg: 'rgba(200, 169, 106, 0.16)',
    swatchGradient: 'linear-gradient(135deg, #E7CB8E 0%, #C8A96A 48%, #3B3120 100%)',
    materials: {
      bezelColor: '#D6B472',
      bezelMetalness: 0.96,
      bezelRoughness: 0.17,
      buttonMetalColor: '#DFBF7C',
      handAccentColor: '#E8CA86',
      backplateColor: '#C5A260',
      bandTint: '#171614',
      keyLightColor: '#FFF3DC',
      rimLightColor: '#E0BA6E',
      rimLightIntensity: 4.1,
      accentLightColor: '#C8A96A',
      envIntensity: 1.25,
    },
  },
];

export const MACRO_CALLOUTS: MacroCallout[] = [
  {
    id: 'dial',
    index: '01',
    title: 'Multi-Tiered Dial',
    metric: '0.40 MM · GUILLOCHÉ',
    subtitle: 'Recessed chronograph registers',
    description:
      'Snailed sub-dials with concentric micro-grooves and diamond-faceted applied indices deliver immediate legibility from every viewing angle.',
    positionClass: 'lg:left-10 lg:top-1/2 lg:-translate-y-1/2',
    range: [0.0, 0.34],
  },
  {
    id: 'bezel',
    index: '02',
    title: 'Tachymeter Bezel',
    metric: '400 UPH · LASER',
    subtitle: 'Monobloc milled 41 mm flange',
    description:
      'A precision 24° chamfer catches studio rim light while shielding the cambered sapphire crystal and its dual-sided anti-reflective coating from lateral impact.',
    positionClass: 'lg:right-10 lg:top-1/2 lg:-translate-y-1/2',
    range: [0.33, 0.67],
  },
  {
    id: 'pushers',
    index: '03',
    title: 'Crown & Pushers',
    metric: '1.8 N · COLUMN WHEEL',
    subtitle: 'Crisp tactile actuation & reset',
    description:
      'Rectangular pushers couple directly to the column-wheel levers, producing a smooth, zero-play actuation across start, stop, and instantaneous reset.',
    positionClass: 'lg:left-10 lg:bottom-16',
    range: [0.66, 1.0],
  },
];

export const CALIBRE_LAYERS: CalibreLayer[] = [
  {
    id: 'crystal',
    code: 'LAYER 01 · +1.80 MM',
    name: 'Anti-Reflective Sapphire Crystal',
    material: 'Monocrystalline corundum · 9 Mohs',
    thickness: '2.2 mm',
    description:
      'Domed optical grinding and a seven-layer dual-sided AR treatment eliminate up to 99.4% of specular glare.',
  },
  {
    id: 'bezel-hands',
    code: 'LAYER 02 · +1.00 MM',
    name: 'Bezel & Handset Assembly',
    material: 'Diamond-cut facets · Super-LumiNova BGW9',
    thickness: '3.1 mm',
    description:
      'A counterweighted central chronograph seconds hand sweeps in crisp 1/8-second increments with zero stutter.',
  },
  {
    id: 'movement',
    code: 'LAYER 03 · MAINPLATE',
    name: 'In-House Calibre Cal. 01',
    material: '312 components · 39 jewels · 4 Hz',
    thickness: '6.4 mm',
    description:
      'Integrated column-wheel chronograph movement featuring a vertical friction clutch and Breguet overcoil balance spring.',
  },
  {
    id: 'caseback',
    code: 'LAYER 04 · −0.95 MM',
    name: 'Caseback & Monobloc Chassis',
    material: '10 ATM water resistance · 6-screw seal',
    thickness: '2.4 mm',
    description:
      'Engraved caseback with dual Viton gaskets shields the movement against pressure shifts and magnetic interference.',
  },
];

export const TECHNICAL_SPECS: SpecItem[] = [
  {
    category: 'MOVEMENT',
    label: 'Calibre',
    value: 'VÉRONIQUE Cal. 01',
    detail: 'Automatic column-wheel chronograph with vertical clutch',
  },
  {
    category: 'KINEMATICS',
    label: 'Balance Frequency',
    value: '28,800 vph (4 Hz)',
    detail: 'Free-sprung balance wheel with Breguet overcoil hairspring',
  },
  {
    category: 'ENERGY',
    label: 'Power Reserve',
    value: '72 Hours',
    detail: 'Twin series-coupled mainspring barrels for flat torque delivery',
  },
  {
    category: 'ARCHITECTURE',
    label: 'Components',
    value: '312 parts · 39 jewels',
    detail: 'Bridges finished with Côtes de Genève and hand-applied anglage',
  },
  {
    category: 'CASE',
    label: 'Dimensions',
    value: '41.0 × 12.8 mm',
    detail: '48.2 mm lug-to-lug, cambered sapphire with dual AR coating',
  },
  {
    category: 'PROTECTION',
    label: 'Water Resistance',
    value: '100 m / 10 ATM',
    detail: 'Screw-down winding crown with triple gasket system',
  },
  {
    category: 'PRECISION',
    label: 'Chronometry',
    value: '−1 / +2 sec/day',
    detail: 'Individually tested over 15 days across 6 positions',
  },
  {
    category: 'FUNCTIONS',
    label: 'Indications',
    value: '1/8-Sec Chronograph',
    detail: 'Central sweep seconds, 30-minute and 12-hour counters',
  },
];
