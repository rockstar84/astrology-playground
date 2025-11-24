export type HouseSignAnalysisResult = {
  summary: string;
  mental_phrases: string[];
  relational_phrases: string[];
  physical_phrases: string[];
  situational_phrases: string[];
};

export enum SignType {
  Movable,
  Fixed,
  Dual,
}

export enum SignNature {
  Odd,
  Even,
}

export type PlanetId = 'lagna' | 'sun' | 'moon' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn' | 'rahu' | 'ketu';

export interface Planet {
  id: PlanetId;
  name: string;
  abbr: string;
  location: number;
  retrograde?: boolean;
  combust?: boolean;
}

export interface PlanetNatalPosition {
  id: PlanetId;
  longitude: number;
  retrograde?: boolean;
  combust?: boolean;
}

export interface BirthDetails {
  planets: PlanetNatalPosition[];
  ascendant?: number;
  birthDate?: Date;
}

export interface AmshaPlanetPosition {
  id: PlanetId;
  sign: number;
  degree: number;
}

export interface AmshaChart {
  amshaNumber: number;
  planets: AmshaPlanetPosition[];
}
