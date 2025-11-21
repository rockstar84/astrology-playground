export const SIGNS = [
    { id: 'aries', name: 'Aries', abbr: 'Ar', sno: 1 },
    { id: 'taurus', name: 'Taurus', abbr: 'Ta', sno: 2 },
    { id: 'gemini', name: 'Gemini', abbr: 'Ge', sno: 3 },
    { id: 'cancer', name: 'Cancer', abbr: 'Ca', sno: 4 },
    { id: 'leo', name: 'Leo', abbr: 'Le', sno: 5 },
    { id: 'virgo', name: 'Virgo', abbr: 'Vi', sno: 6 },
    { id: 'libra', name: 'Libra', abbr: 'Li', sno: 7 },
    { id: 'scorpio', name: 'Scorpio', abbr: 'Sc', sno: 8 },
    { id: 'sagittarius', name: 'Sagittarius', abbr: 'Sg', sno: 9 },
    { id: 'capricorn', name: 'Capricorn', abbr: 'Cp', sno: 10 },
    { id: 'aquarius', name: 'Aquarius', abbr: 'Aq', sno: 11 },
    { id: 'pisces', name: 'Pisces', abbr: 'Pi', sno: 12 },
];

export interface RasiAttributes {
  rulingPlanet: string;
  gender: string;
  modality: string;
  element: string;
  parity: string;
  fertility: string | null;
  ascension: string;
  areas: string[];
  bodyParts: string[];
}

export const rasiAttributes: { [key: string]: RasiAttributes } = {
  "aries": {
    "rulingPlanet": "Mars",
    "gender": "Male",
    "modality": "Movable",
    "element": "Fire",
    "parity": "Odd",
    "fertility": "Barren",
    "ascension": "Short ascension",
    "areas": [
      "Forest",
      "Hilly Areas"
    ],
    "bodyParts": [
      "Head",
      "Brain"
    ]
  },
  "taurus": {
    "rulingPlanet": "Venus",
    "gender": "Female",
    "modality": "Fixed",
    "element": "Earth",
    "parity": "Even",
    "fertility": "Semi Fruitful",
    "ascension": "Short ascension",
    "areas": [
      "Agricultural Land"
    ],
    "bodyParts": [
      "Face",
      "Eyes"
    ]
  },
  "gemini": {
    "rulingPlanet": "Mercury",
    "gender": "Male",
    "modality": "Dual",
    "element": "Air",
    "parity": "Odd",
    "fertility": "Barren",
    "ascension": "Short ascension",
    "areas": [
      "Bedroom"
    ],
    "bodyParts": [
      "Throat",
      "Shoulder",
      "Arms",
      "Lungs"
    ]
  },
  "cancer": {
    "rulingPlanet": "Moon",
    "gender": "Female",
    "modality": "Movable",
    "element": "Water",
    "parity": "Even",
    "fertility": "Fruitful",
    "ascension": "Long ascension",
    "areas": [
      "Chasm with water"
    ],
    "bodyParts": [
      "Chest"
    ]
  },
  "leo": {
    "rulingPlanet": "Sun",
    "gender": "Male",
    "modality": "Fixed",
    "element": "Fire",
    "parity": "Odd",
    "fertility": "Barren",
    "ascension": "Long ascension",
    "areas": [
      "Forest"
    ],
    "bodyParts": [
      "Heart",
      "Upper Abdomen"
    ]
  },
  "virgo": {
    "rulingPlanet": "Mercury",
    "gender": "Female",
    "modality": "Dual",
    "element": "Earth",
    "parity": "Even",
    "fertility": "Barren",
    "ascension": "Long ascension",
    "areas": [
      "Mountain"
    ],
    "bodyParts": [
      "Lower Abdomen",
      "Spleen"
    ]
  },
  "libra": {
    "rulingPlanet": "Venus",
    "gender": "Male",
    "modality": "Movable",
    "element": "Air",
    "parity": "Odd",
    "fertility": "Semi Fruitful",
    "ascension": "Long ascension",
    "areas": [
      "Entertainment Places"
    ],
    "bodyParts": [
      "Genetelia",
      "Kidney"
    ]
  },
  "scorpio": {
    "rulingPlanet": "Mars",
    "gender": "Female",
    "modality": "Fixed",
    "element": "Water",
    "parity": "Even",
    "fertility": "Fruitful",
    "ascension": "Long ascension",
    "areas": [
      "Underground"
    ],
    "bodyParts": [
      "Excretory Organs"
    ]
  },
  "sagittarius": {
    "rulingPlanet": "Jupiter",
    "gender": "Male",
    "modality": "Dual",
    "element": "Fire",
    "parity": "Odd",
    "fertility": "Semi Fruitful",
    "ascension": "Long ascension",
    "areas": [
      "Military Places"
    ],
    "bodyParts": [
      "Thighs",
      "Liver"
    ]
  },
  "capricorn": {
    "rulingPlanet": "Saturn",
    "gender": "Female",
    "modality": "Movable",
    "element": "Earth",
    "parity": "Even",
    "fertility": "Semi Fruitful",
    "ascension": "Short ascension",
    "areas": [],
    "bodyParts": [
      "Knee"
    ]
  },
  "aquarius": {
    "rulingPlanet": "Saturn",
    "gender": "Male",
    "modality": "Fixed",
    "element": "Air",
    "parity": "Odd",
    "fertility": "Barren",
    "ascension": "Short ascension",
    "areas": [
      "Porter House"
    ],
    "bodyParts": [
      "Shin"
    ]
  },
  "pisces": {
    "rulingPlanet": "Jupiter",
    "gender": "Female",
    "modality": "Dual",
    "element": "Water",
    "parity": "Even",
    "fertility": "Fruitful",
    "ascension": "Short ascension",
    "areas": [
      "Sea"
    ],
    "bodyParts": [
      "Feet"
    ]
  }
}