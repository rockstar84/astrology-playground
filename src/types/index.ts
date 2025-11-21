export type PlanetId =
  | 'lagna'
  | 'sun'
  | 'moon'
  | 'mars'
  | 'mercury'
  | 'jupiter'
  | 'venus'
  | 'saturn'
  | 'rahu'
  | 'ketu'
  | 'uranus'
  | 'neptune'
  | 'pluto';

export type PlanetName =
  | 'Lagna'
  | 'Sun'
  | 'Moon'
  | 'Mars'
  | 'Mercury'
  | 'Jupiter'
  | 'Venus'
  | 'Saturn'
  | 'Rahu'
  | 'Ketu'
  | 'Uranus'
  | 'Neptune'
  | 'Pluto';

export interface Planet { 
  id: PlanetId;
  name: string;
  abbr: string;
  location: number;
  retrograde: boolean;
  combust: boolean;
}

export interface PlanetNatalPosition {
  id: PlanetId;
  longitude: number; // in degrees, 0-360
  retrograde: boolean;
  combust: boolean;
}

export interface BirthDetails {
  planets: PlanetNatalPosition[];
  birthDate?: Date;
  // Add other birth details as needed, e.g., ascendant, house cusps, etc.
}

export interface AmshaPlanetPosition {
  id: PlanetId;
  sign: number; // 0-11 for Aries to Pisces
  degree: number; // 0-29.999... within the sign
}

export interface AmshaChart {
  amshaNumber: number;
  planets: AmshaPlanetPosition[];
}

export enum SignType {
  Movable, // Aries, Cancer, Libra, Capricorn
  Fixed, // Taurus, Leo, Scorpio, Aquarius
  Dual, // Gemini, Virgo, Sagittarius, Pisces
}

export enum SignNature {
  Odd, // Aries, Gemini, Leo, Libra, Sagittarius, Aquarius
  Even, // Taurus, Cancer, Virgo, Scorpio, Capricorn, Pisces
}