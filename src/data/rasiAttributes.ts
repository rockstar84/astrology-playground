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
  areas: string[];
  bodyParts: string[];
}

export const rasiAttributes: { [key: string]: RasiAttributes } = {
  "aries": {
    rulingPlanet: "Mars",
    gender: "Male",
    modality: "Movable",
    element: "Fire",
    parity: "Odd",
    areas: [
      "Courage", "Leadership", "Initiative", "Physical Energy",
      "Pioneering Spirit", "Military/Defense", "Sports"
    ],
    bodyParts: [
      "Head", "Brain", "Face", "Scalp", "Eyes", "Upper Jaw"
    ]
  },
  "taurus": {
    rulingPlanet: "Venus",
    gender: "Female",
    modality: "Fixed",
    element: "Earth",
    parity: "Even",
    areas: [
      "Stability", "Material Comforts", "Beauty", "Persistence",
      "Luxury", "Finance", "Agriculture", "Music"
    ],
    bodyParts: [
      "Neck", "Throat", "Voice", "Vocal Cords", "Thyroid",
      "Lower Jaw", "Teeth", "Tonsils"
    ]
  },
  "gemini": {
    rulingPlanet: "Mercury",
    gender: "Male",
    modality: "Dual",
    element: "Air",
    parity: "Odd",
    areas: [
      "Communication", "Intellect", "Adaptability", "Curiosity",
      "Writing", "Teaching", "Commerce", "Networking"
    ],
    bodyParts: [
      "Arms", "Hands", "Shoulders", "Clavicle",
      "Lungs", "Bronchi", "Nervous System"
    ]
  },
  "cancer": {
    rulingPlanet: "Moon",
    gender: "Female",
    modality: "Movable",
    element: "Water",
    parity: "Even",
    areas: [
      "Emotions", "Nurturing", "Family", "Intuition",
      "Motherhood", "Real Estate", "Hospitality"
    ],
    bodyParts: [
      "Chest", "Breasts", "Rib Cage", "Stomach", "Diaphragm",
      "Gastric Tract", "Body Fluids"
    ]
  },
  "leo": {
    rulingPlanet: "Sun",
    gender: "Male",
    modality: "Fixed",
    element: "Fire",
    parity: "Odd",
    areas: [
      "Creativity", "Leadership", "Self-Expression", "Generosity",
      "Authority", "Politics", "Entertainment"
    ],
    bodyParts: [
      "Heart", "Spine", "Spinal Cord", "Upper Back",
      "Vitality/General Circulation"
    ]
  },
  "virgo": {
    rulingPlanet: "Mercury",
    gender: "Female",
    modality: "Dual",
    element: "Earth",
    parity: "Even",
    areas: [
      "Analysis", "Service", "Health", "Practicality",
      "Detail Orientation", "Medicine", "Accounting", "Craftsmanship"
    ],
    bodyParts: [
      "Intestines (Small & Large)", "Digestive System",
      "Spleen", "Pancreas", "Assimilation/Elimination"
    ]
  },
  "libra": {
    rulingPlanet: "Venus",
    gender: "Male",
    modality: "Movable",
    element: "Air",
    parity: "Odd",
    areas: [
      "Balance", "Partnerships", "Justice", "Harmony",
      "Beauty", "Law", "Design", "Diplomacy"
    ],
    bodyParts: [
      "Kidneys", "Adrenal/Urinary System", "Lower Back",
      "Skin Balance", "Buttocks"
    ]
  },
  "scorpio": {
    rulingPlanet: "Mars",
    gender: "Female",
    modality: "Fixed",
    element: "Water",
    parity: "Even",
    areas: [
      "Transformation", "Intensity", "Secrets", "Passion",
      "Resilience", "Research", "Occult", "Surgery"
    ],
    bodyParts: [
      "Reproductive Organs", "Pelvic Organs", "Bladder",
      "Colon", "Rectum", "Excretory System"
    ]
  },
  "sagittarius": {
    rulingPlanet: "Jupiter",
    gender: "Male",
    modality: "Dual",
    element: "Fire",
    parity: "Odd",
    areas: [
      "Wisdom", "Philosophy", "Exploration", "Optimism",
      "Higher Learning", "Religion", "Travel", "Teaching"
    ],
    bodyParts: [
      "Hips", "Thighs", "Liver", "Sciatic Nerve",
      "Gluteal Muscles"
    ]
  },
  "capricorn": {
    rulingPlanet: "Saturn",
    gender: "Female",
    modality: "Movable",
    element: "Earth",
    parity: "Even",
    areas: [
      "Discipline", "Ambition", "Responsibility", "Persistence",
      "Authority", "Politics", "Engineering", "Administration"
    ],
    bodyParts: [
      "Knees", "Skeletal System", "Bones", "Joints",
      "Cartilage", "Skin Structure"
    ]
  },
  "aquarius": {
    rulingPlanet: "Saturn",
    gender: "Male",
    modality: "Fixed",
    element: "Air",
    parity: "Odd",
    areas: [
      "Innovation", "Humanitarianism", "Independence",
      "Networking", "Vision", "Science", "Technology", "Social Reform"
    ],
    bodyParts: [
      "Calves", "Ankles", "Shins", "Circulatory System",
      "Venous Return"
    ]
  },
  "pisces": {
    rulingPlanet: "Jupiter",
    gender: "Female",
    modality: "Dual",
    element: "Water",
    parity: "Even",
    areas: [
      "Spirituality", "Compassion", "Imagination", "Sensitivity",
      "Mysticism", "Healing", "Arts", "Charity"
    ],
    bodyParts: [
      "Feet", "Toes", "Lymphatic System", "Immune Modulation",
      "Plantar Fascia"
    ]
  }
};