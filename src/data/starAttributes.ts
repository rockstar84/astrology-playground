export interface StarAttributes {
  ruler: string;
  padaRulers: string[];
  deity: string;
  symbol: string;
  gender: string;
  guna: string;
  animal: string;
  element: string;
}

export const starAttributes: { [key: string]: StarAttributes } = {
  "ashwini": {
    "ruler": "Ketu",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Ashwini Kumaras",
    "symbol": "Horse's Head",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Horse",
    "element": "Earth"
  },
  "bharani": {
    "ruler": "Venus",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Yama",
    "symbol": "Yoni",
    "gender": "Female",
    "guna": "Rajas",
    "animal": "Elephant",
    "element": "Earth"
  },
  "krittika": {
    "ruler": "Sun",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Agni",
    "symbol": "Razor",
    "gender": "Female",
    "guna": "Rajas",
    "animal": "Goat",
    "element": "Earth"
  },
  "rohini": {
    "ruler": "Moon",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Brahma",
    "symbol": "Cart",
    "gender": "Female",
    "guna": "Rajas",
    "animal": "Serpent",
    "element": "Earth"
  },
  "mrigashira": {
    "ruler": "Mars",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Soma",
    "symbol": "Deer's Head",
    "gender": "Neutral",
    "guna": "Tamas",
    "animal": "Serpent",
    "element": "Earth"
  },
  "ardra": {
    "ruler": "Rahu",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Rudra",
    "symbol": "Teardrop",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Dog",
    "element": "Water"
  },
  "punarvasu": {
    "ruler": "Jupiter",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Aditi",
    "symbol": "Quiver of Arrows",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Cat",
    "element": "Water"
  },
  "pushya": {
    "ruler": "Saturn",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Brihaspati",
    "symbol": "Cow's Udder",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Goat",
    "element": "Water"
  },
  "ashlesha": {
    "ruler": "Mercury",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Nagas",
    "symbol": "Coiled Serpent",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Cat",
    "element": "Water"
  },
  "magha": {
    "ruler": "Ketu",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Pitris",
    "symbol": "Royal Throne",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Rat",
    "element": "Water"
  },
  "purvaPhalguni": {
    "ruler": "Venus",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Bhaga",
    "symbol": "Hammock",
    "gender": "Female",
    "guna": "Rajas",
    "animal": "Rat",
    "element": "Fire"
  },
  "uttaraPhalguni": {
    "ruler": "Sun",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Aryaman",
    "symbol": "Bed",
    "gender": "Female",
    "guna": "Manushya",
    "animal": "Cow",
    "element": "Fire"
  },
  "hasta": {
    "ruler": "Moon",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Savitar",
    "symbol": "Hand",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Buffalo",
    "element": "Fire"
  },
  "chitra": {
    "ruler": "Mars",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Vishwakarma",
    "symbol": "Pearl",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Tiger",
    "element": "Fire"
  },
  "swati": {
    "ruler": "Rahu",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Vayu",
    "symbol": "Coral",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Buffalo",
    "element": "Air"
  },
  "vishakha": {
    "ruler": "Jupiter",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Indra, Agni",
    "symbol": "Triumphal Arch",
    "gender": "Female",
    "guna": "Sattwa",
    "animal": "Tiger",
    "element": "Air"
  },
  "anuradha": {
    "ruler": "Saturn",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Mitra",
    "symbol": "Lotus",
    "gender": "Male",
    "guna": "Tamas",
    "animal": "Deer",
    "element": "Air"
  },
  "jyeshtha": {
    "ruler": "Mercury",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Indra",
    "symbol": "Earring",
    "gender": "Female",
    "guna": "Sattwa",
    "animal": "Deer",
    "element": "Air"
  },
  "mula": {
    "ruler": "Ketu",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Nirriti",
    "symbol": "Root",
    "gender": "Neutral",
    "guna": "Tamas",
    "animal": "Dog",
    "element": "Air"
  },
  "purvaAshadha": {
    "ruler": "Venus",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Apah",
    "symbol": "Fan",
    "gender": "Female",
    "guna": "Rajas",
    "animal": "Monkey",
    "element": "Water"
  },
  "uttaraAshadha": {
    "ruler": "Sun",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Vishvadevas",
    "symbol": "Elephant's Tusk",
    "gender": "Female",
    "guna": "Sattwa",
    "animal": "Mongoose",
    "element": "Water"
  },
  "shravana": {
    "ruler": "Moon",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Vishnu",
    "symbol": "Ear",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Monkey",
    "element": "Water"
  },
  "dhanishta": {
    "ruler": "Mars",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Vasus",
    "symbol": "Drum",
    "gender": "Female",
    "guna": "Sattwa",
    "animal": "Lion",
    "element": "Water"
  },
  "shatabhisha": {
    "ruler": "Rahu",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Varuna",
    "symbol": "Empty Circle",
    "gender": "Female",
    "guna": "Tamas",
    "animal": "Horse",
    "element": "Air"
  },
  "purvaBhadrapada": {
    "ruler": "Jupiter",
    "padaRulers": ["Mars", "Venus", "Mercury", "Moon"],
    "deity": "Ajaikapada",
    "symbol": "Two Front Legs of a Bed",
    "gender": "Male",
    "guna": "Sattwa",
    "animal": "Lion",
    "element": "Air"
  },
  "uttaraBhadrapada": {
    "ruler": "Saturn",
    "padaRulers": ["Sun", "Mercury", "Venus", "Mars"],
    "deity": "Ahirbudhnya",
    "symbol": "Two Back Legs of a Bed",
    "gender": "Male",
    "guna": "Tamas",
    "animal": "Cow",
    "element": "Air"
  },
  "revati": {
    "ruler": "Mercury",
    "padaRulers": ["Jupiter", "Saturn", "Saturn", "Jupiter"],
    "deity": "Pushan",
    "symbol": "Fish",
    "gender": "Female",
    "guna": "Sattwa",
    "animal": "Elephant",
    "element": "Ether"
  }
};