import type { PlanetId } from "@/types";

export const PLANETS = [
    { id: 'lagna', name: 'Lagna', abbr: 'La', icon: '★' },
    { id: 'sun', name: 'Sun', abbr: 'Su', icon: '☉' },
    { id: 'moon', name: 'Moon', abbr: 'Mo', icon: '☽' },
    { id: 'mars', name: 'Mars', abbr: 'Ma', icon: '♂', canRetrograde: true },
    { id: 'mercury', name: 'Mercury', abbr: 'Me', icon: '☿', canRetrograde: true },
    { id: 'jupiter', name: 'Jupiter', abbr: 'Ju', icon: '♃', canRetrograde: true },
    { id: 'venus', name: 'Venus', abbr: 'Ve', icon: '♀', canRetrograde: true },
    { id: 'saturn', name: 'Saturn', abbr: 'Sa', icon: '♄', canRetrograde: true },
    { id: 'rahu', name: 'Rahu', abbr: 'Ra', icon: '☊' },
    { id: 'ketu', name: 'Ketu', abbr: 'Ke', icon: '☋' },
];

export interface PlanetAttributesBase {
  keywords: string[];
  gender: string;
  element: string[];
  rulerOf: string[];
  aspect: number[];
  exaltationSign?: string;
  debilitationSign?: string;
  moolatrikona?: {sign: string, startDegree: number, endDegree: number};
}

export interface PlanetAttributes extends PlanetAttributesBase {
  sign?: string;
  location: number;
  retrograde?: boolean;
  combust?: boolean;
  house?: number;
  relativeLocation: number;
  kendra?: boolean;
  trikona?: boolean;
  star?: string;
  pada?: number;
  starLord?: string;
  padaLord?: string;
  starElement?: string;
  deity?: string;
  symbol?: string;
  guna?: string;
  animal?: string;
}

export type PlanetAttributesKey = PlanetId | keyof typeof planetAttributes;

export const planetAttributes: { [key: string]: PlanetAttributesBase } = {
  "lagna": {
    "keywords": ["Self", "Identity", "Body", "Personality", "Health", "Life Path", "Individuality"],
    "gender": "Neutral",
    "element": [],
    "rulerOf": [],
    "aspect": [],
  },
  "sun": {
    "keywords": ["Ego", "Self", "Vitality", "Authority", "Father", "Soul", "Government", "Power"],
    "gender": "Male",
    "element": ["Fire"],
    "rulerOf": ["leo"],
    "aspect": [7],
    "exaltationSign": "aries",
    "debilitationSign": "libra",
    "moolatrikona": { "sign": "leo", "startDegree": 0, "endDegree": 20 }
  },
  "moon": {
    "keywords": ["Mind", "Emotions", "Mother", "Nurturing", "Imagination", "Public", "Fluidity"],
    "gender": "Female",
    "element": ["Water"],
    "rulerOf": ["cancer"],
    "aspect": [7],
    "exaltationSign": "taurus",
    "debilitationSign": "scorpio",
    "moolatrikona": { "sign": "taurus", "startDegree": 4, "endDegree": 30 }
  },
  "mars": {
    "keywords": ["Energy", "Courage", "Warrior", "Discipline", "Aggression", "Brothers", "Property", "Engineering"],
    "gender": "Male",
    "element": ["Fire"],
    "rulerOf": ["aries", "scorpio"],
    "aspect": [4, 7, 8],
    "exaltationSign": "capricorn",
    "debilitationSign": "cancer",
    "moolatrikona": { "sign": "aries", "startDegree": 0, "endDegree": 12 }
  },
  "mercury": {
    "keywords": ["Intellect", "Speech", "Communication", "Logic", "Commerce", "Writing", "Youth", "Analysis"],
    "gender": "Neutral",
    "element": ["Earth"],
    "rulerOf": ["gemini", "virgo"],
    "aspect": [7],
    "exaltationSign": "virgo",
    "debilitationSign": "pisces",
    "moolatrikona": { "sign": "virgo", "startDegree": 15, "endDegree": 20 }
  },
  "jupiter": {
    "keywords": ["Wisdom", "Knowledge", "Religion", "Children", "Wealth", "Expansion", "Guru", "Law"],
    "gender": "Male",
    "element": ["Ether"],
    "rulerOf": ["sagittarius", "pisces"],
    "aspect": [5, 7, 9],
    "exaltationSign": "cancer",
    "debilitationSign": "capricorn",
    "moolatrikona": { "sign": "sagittarius", "startDegree": 0, "endDegree": 10 }
  },
  "venus": {
    "keywords": ["Love", "Beauty", "Luxury", "Relationships", "Art", "Pleasure", "Vehicles", "Marriage"],
    "gender": "Female",
    "element": ["Water"],
    "rulerOf": ["taurus", "libra"],
    "aspect": [7],
    "exaltationSign": "pisces",
    "debilitationSign": "virgo",
    "moolatrikona": { "sign": "libra", "startDegree": 0, "endDegree": 15 }
  },
  "saturn": {
    "keywords": ["Discipline", "Delay", "Longevity", "Servants", "Labor", "Sorrow", "Justice", "Persistence"],
    "gender": "Neutral",
    "element": ["Air"],
    "rulerOf": ["capricorn", "aquarius"],
    "aspect": [3, 7, 10],
    "exaltationSign": "libra",
    "debilitationSign": "aries",
    "moolatrikona": { "sign": "aquarius", "startDegree": 0, "endDegree": 20 }
  },
  "rahu": {
    "keywords": ["Illusion", "Materialism", "Foreign", "Innovation", "Obsession", "Politics", "Technology"],
    "gender": "Female",
    "element": ["Air"],
    "rulerOf": ["aquarius"],
    "aspect": [5, 7, 9],
    "exaltationSign": "taurus",
    "debilitationSign": "scorpio",
    "moolatrikona": { "sign": "virgo", "startDegree": 0, "endDegree": 30 }
  },
  "ketu": {
    "keywords": ["Detachment", "Spirituality", "Liberation", "Mysticism", "Past Karma", "Research", "Renunciation"],
    "gender": "Male",
    "element": ["Fire"],
    "rulerOf": ["scorpio"],
    "aspect": [5, 7, 9],
    "exaltationSign": "scorpio",
    "debilitationSign": "taurus",
    "moolatrikona": { "sign": "sagittarius", "startDegree": 0, "endDegree": 30 }
  },
};
