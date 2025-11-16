export interface PlanetAttributesBase {
  keywords: string[];
  gender: string;
  element: string | string[];
  rulerOf: string | string[];
  aspect: number[];
}

export interface PlanetAttributes extends PlanetAttributesBase {
  retrograde?: string;
  sign?: string;
  house?: string;
  location?: string;
  relativeLocation?: string;
  star?: string;
  starLord?: string;
  padaLord?: string;
  deity?: string;
  symbol?: string;
  guna?: string;
  animal?: string;
}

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
