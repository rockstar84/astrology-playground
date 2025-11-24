export interface HouseAttributes {
  areas: string[];
  categorizedAreas: {
    mental: string[];
    relational: string[];
    physical: string[];
    situational: string[];
  };
}

export const houseAttributes: { [key: string]: HouseAttributes } = {
  "house1": {
    "areas": ["Self", "Personality", "Physical Body", "Health", "Life Direction"],
    "categorizedAreas": {
      "mental": ["Self", "Personality", "Life Direction"],
      "relational": [],
      "physical": ["Physical Body", "Health"],
      "situational": []
    }
  },
  "house2": {
    "areas": ["Wealth", "Family", "Speech", "Food", "Values", "Early Education", "Eyes"],
    "categorizedAreas": {
      "mental": ["Speech", "Values", "Early Education"],
      "relational": ["Family"],
      "physical": ["Food", "Eyes"],
      "situational": ["Wealth"]
    }
  },
  "house3": {
    "areas": ["Younger Siblings", "Courage", "Communication", "Short Journeys", "Close contacts", "Skills", "Hands"],
    "categorizedAreas": {
      "mental": ["Courage", "Communication", "Skills"],
      "relational": ["Younger Siblings", "Close contacts"],
      "physical": ["Hands"],
      "situational": ["Short Journeys"]
    }
  },
  "house4": {
    "areas": ["Mother", "Home", "Domestic Happiness", "Education", "Vehicles", "Property", "Inner Peace", "Heart"],
    "categorizedAreas": {
      "mental": ["Education", "Inner Peace"],
      "relational": ["Mother"],
      "physical": ["Heart"],
      "situational": ["Home", "Domestic Happiness", "Vehicles", "Property"]
    }
  },
  "house5": {
    "areas": ["Children", "Education", "Creativity", "Romance", "Mantras", "Past-Life Merit", "Entertainment"],
    "categorizedAreas": {
      "mental": ["Education", "Creativity", "Mantras", "Past-Life Merit"],
      "relational": ["Children", "Romance"],
      "physical": [],
      "situational": ["Entertainment"]
    }
  },
  "house6": {
    "areas": ["Enemies", "Diseases", "Service", "Competition", "Workload", "Pets"],
    "categorizedAreas": {
      "mental": ["Workload"],
      "relational": ["Enemies", "Competition", "Pets"],
      "physical": ["Diseases"],
      "situational": ["Service"]
    }
  },
  "house7": {
    "areas": ["Marriage", "Partnerships", "Business Contracts", "Public Relations", "Sexual Life"],
    "categorizedAreas": {
      "mental": [],
      "relational": ["Marriage", "Partnerships", "Public Relations"],
      "physical": ["Sexual Life"],
      "situational": ["Business Contracts"]
    }
  },
  "house8": {
    "areas": ["Longevity", "Secrets", "Transformations", "Inheritance", "Occult Sciences", "Accidents", "Surgeries"],
    "categorizedAreas": {
      "mental": ["Secrets", "Transformations", "Occult Sciences"],
      "relational": [],
      "physical": ["Longevity", "Accidents", "Surgeries"],
      "situational": ["Inheritance"]
    }
  },
  "house9": {
    "areas": ["Dharma", "Father", "Higher Education", "Philosophy", "Fortune", "Foreign Travel", "Religion"],
    "categorizedAreas": {
      "mental": ["Dharma", "Higher Education", "Philosophy", "Religion"],
      "relational": ["Father"],
      "physical": [],
      "situational": ["Fortune", "Foreign Travel"]
    }
  },
  "house10": {
    "areas": ["Career", "Fame", "Authority", "Public Reputation", "Duties", "Father/Authority Figures"],
    "categorizedAreas": {
      "mental": ["Authority", "Duties"],
      "relational": ["Father/Authority Figures"],
      "physical": [],
      "situational": ["Career", "Fame", "Public Reputation"]
    }
  },
  "house11": {
    "areas": ["Gains", "Friends", "Networks", "Ambitions", "Elder Siblings", "Social Circles"],
    "categorizedAreas": {
      "mental": ["Ambitions"],
      "relational": ["Friends", "Networks", "Elder Siblings", "Social Circles"],
      "physical": [],
      "situational": ["Gains"]
    }
  },
  "house12": {
    "areas": ["Liberation (Moksha)", "Spirituality", "Foreign Connections", "Confinement", "Charity", "Losses", "Hospitals"],
    "categorizedAreas": {
      "mental": ["Liberation (Moksha)", "Spirituality"],
      "relational": ["Foreign Connections"],
      "physical": ["Confinement", "Hospitals"],
      "situational": ["Charity", "Losses"]
    }
  }
};
