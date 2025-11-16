export interface HouseAttributes {
  areas: string[];
  rulingPlanet: string;
}

export const houseAttributes: { [key: string]: HouseAttributes } = {
  "house1": {
    "areas": ["Self", "Personality", "Physical Body"],
    "rulingPlanet": "Mars",
  },
  "house2": {
    "areas": ["Possessions", "Wealth", "Values"],
    "rulingPlanet": "Venus",
  },
  "house3": {
    "areas": ["Communication", "Siblings", "Short Journeys"],
    "rulingPlanet": "Mercury",
  },
  "house4": {
    "areas": ["Home", "Family", "Roots"],
    "rulingPlanet": "Moon",
  },
  "house5": {
    "areas": ["Creativity", "Children", "Romance"],
    "rulingPlanet": "Sun",
  },
  "house6": {
    "areas": ["Work", "Health", "Service"],
    "rulingPlanet": "Mercury",
  },
  "house7": {
    "areas": ["Partnerships", "Marriage", "Open Enemies"],
    "rulingPlanet": "Venus",
  },
  "house8": {
    "areas": ["Transformation", "Shared Resources", "Death"],
    "rulingPlanet": "Mars",
  },
  "house9": {
    "areas": ["Higher Education", "Travel", "Philosophy"],
    "rulingPlanet": "Jupiter",
  },
  "house10": {
    "areas": ["Career", "Public Image", "Status"],
    "rulingPlanet": "Saturn",
  },
  "house11": {
    "areas": ["Friends", "Hopes", "Wishes"],
    "rulingPlanet": "Saturn",
  },
  "house12": {
    "areas": ["Spirituality", "Hidden Enemies", "Confinement"],
    "rulingPlanet": "Jupiter",
  }
};