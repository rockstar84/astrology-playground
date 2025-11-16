export interface RasiAttributes {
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