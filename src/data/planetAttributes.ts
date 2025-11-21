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
  element: string | string[];
  rulerOf: string | string[];
  aspect: number[];
}

export interface PlanetAttributes extends PlanetAttributesBase {
  sign?: string;
  location: number;
  retrograde?: boolean;
  combust?: boolean;
  house?: number;
  relativeLocation: number;
  star?: string;
  pada?: number;
  starLord?: string;
  padaLord?: string;
  deity?: string;
  symbol?: string;
  guna?: string;
  animal?: string;
}

export type PlanetAttributesKey = PlanetId | keyof typeof planetAttributes;

export const planetAttributes: { [key: string]: PlanetAttributesBase } = {
  "lagna": {
    "keywords": ["Self", "Identity", "Physical Body"],
    "gender": "",
    "element": "",
    "rulerOf": "",
    "aspect": [],
  },
  "sun": {
    "keywords": ["Ego", "Self", "Vitality"],
    "gender": "Male",
    "element": "Fire",
    "rulerOf": "Leo",
    "aspect": [7],
  },
  "moon": {
    "keywords": ["Emotions", "Mind", "Mother"],
    "gender": "Female",
    "element": "Water",
    "rulerOf": "Cancer",
    "aspect": [7],
  },
  "mars": {
    "keywords": ["Action", "Energy", "Aggression"],
    "gender": "Male",
    "element": "Fire",
    "rulerOf": ["Aries", "Scorpio"],
    "aspect": [4, 7, 8],
  },
  "mercury": {
    "keywords": ["Communication", "Intellect", "Logic"],
    "gender": "Neutral",
    "element": ["Earth", "Air"],
    "rulerOf": ["Gemini", "Virgo"],
    "aspect": [7],
  },
  "jupiter": {
    "keywords": ["Expansion", "Wisdom", "Fortune"],
    "gender": "Male",
    "element": "Ether",
    "rulerOf": ["Sagittarius", "Pisces"],
    "aspect": [5, 7, 9],
  },
  "venus": {
    "keywords": ["Love", "Beauty", "Comfort"],
    "gender": "Female",
    "element": ["Water", "Earth"],
    "rulerOf": ["Taurus", "Libra"],
    "aspect": [7],
  },
  "saturn": {
    "keywords": ["Discipline", "Structure", "Karma"],
    "gender": "Neutral",
    "element": "Air",
    "rulerOf": ["Capricorn", "Aquarius"],
    "aspect": [3, 7, 10],
  },
  "rahu": {
    "keywords": ["Desire", "Obsession", "Illusion"],
    "gender": "Neutral",
    "element": "Air",
    "rulerOf": "None",
    "aspect": [7],
  },
  "ketu": {
    "keywords": ["Liberation", "Spirituality", "Detachment"],
    "gender": "Neutral",
    "element": "Fire",
    "rulerOf": "None",
    "aspect": [7],
  }
};
