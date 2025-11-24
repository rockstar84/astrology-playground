// src/util/AshtakavargaUtil.ts

/**
 * Ashtakavarga Calculation Utility
 *
 * This utility calculates the Bhinna Ashtakavarga for each planet and the
 * Sarvashtakavarga chart based on the natal positions of the planets and the Lagna.
 * The rules for benefic points are based on standard Vedic astrology texts.
 * There are minor variations in these rules across different sources,
 * the version implemented here is a commonly accepted one.
 */

export const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'] as const;
export type Planet = typeof PLANETS[number];

type Contributor = Planet | 'Lagna';

// These rules are based on common Ashtakavarga sources.
const ashtakavargaRules: Record<Planet, Record<Contributor, number[]>> = {
  Sun: {
    Sun: [1, 2, 4, 7, 8, 9, 10, 11],
    Moon: [3, 6, 10, 11],
    Mars: [1, 2, 4, 7, 8, 9, 10, 11],
    Mercury: [3, 5, 6, 9, 10, 11, 12],
    Jupiter: [5, 6, 9, 11],
    Venus: [6, 7, 12],
    Saturn: [1, 2, 4, 7, 8, 9, 10, 11],
    Lagna: [3, 4, 6, 10, 11, 12],
  },
  Moon: {
    Sun: [3, 6, 7, 8, 10, 11],
    Moon: [1, 3, 6, 7, 10, 11],
    Mars: [2, 3, 5, 6, 9, 10, 11],
    Mercury: [1, 3, 4, 5, 7, 8, 10, 11],
    Jupiter: [1, 4, 7, 8, 10, 11, 12],
    Venus: [3, 4, 5, 7, 9, 10, 11],
    Saturn: [3, 5, 6, 11],
    Lagna: [3, 6, 10, 11],
  },
  Mars: {
    Sun: [3, 5, 6, 10, 11],
    Moon: [3, 6, 11],
    Mars: [1, 2, 4, 7, 8, 10, 11],
    Mercury: [3, 5, 6, 11],
    Jupiter: [6, 10, 11, 12],
    Venus: [6, 8, 11, 12],
    Saturn: [1, 4, 7, 8, 9, 10, 11],
    Lagna: [1, 3, 6, 10, 11],
  },
  Mercury: {
    Sun: [5, 6, 9, 11, 12],
    Moon: [2, 4, 6, 8, 10, 11],
    Mars: [1, 2, 4, 7, 8, 9, 10, 11],
    Mercury: [1, 3, 5, 6, 9, 10, 11, 12],
    Jupiter: [6, 8, 11, 12],
    Venus: [1, 2, 3, 4, 5, 8, 9, 11],
    Saturn: [1, 2, 4, 7, 8, 9, 10, 11],
    Lagna: [1, 2, 4, 6, 8, 10, 11],
  },
  Jupiter: {
    Sun: [1, 2, 3, 4, 7, 8, 9, 10, 11],
    Moon: [2, 5, 7, 9, 11],
    Mars: [1, 2, 4, 7, 8, 10, 11],
    Mercury: [1, 2, 4, 5, 6, 9, 10, 11],
    Jupiter: [1, 2, 3, 4, 7, 8, 10, 11],
    Venus: [2, 5, 6, 9, 10, 11],
    Saturn: [3, 5, 6, 12],
    Lagna: [1, 2, 4, 5, 6, 7, 9, 10, 11],
  },
  Venus: {
    Sun: [8, 11, 12],
    Moon: [1, 2, 3, 4, 5, 8, 9, 11, 12],
    Mars: [3, 5, 6, 9, 11, 12],
    Mercury: [3, 5, 6, 9, 11],
    Jupiter: [5, 8, 9, 10, 11],
    Venus: [1, 2, 3, 4, 5, 8, 9, 10, 11],
    Saturn: [3, 4, 5, 8, 9, 10, 11],
    Lagna: [1, 2, 3, 4, 5, 8, 9, 11],
  },
  Saturn: {
    Sun: [1, 2, 4, 7, 8, 10, 11],
    Moon: [3, 6, 11],
    Mars: [3, 5, 6, 10, 11, 12],
    Mercury: [6, 8, 9, 10, 11, 12],
    Jupiter: [5, 6, 11, 12],
    Venus: [6, 11, 12],
    Saturn: [3, 5, 6, 11],
    Lagna: [1, 3, 4, 6, 10, 11],
  },
};

export type PlanetPositions = {
  [key in Planet]?: number;
} & {
  Lagna?: number;
};

const getSign = (longitude: number): number => {
  if (longitude < 0 || longitude >= 360) {
    longitude = (longitude % 360 + 360) % 360;
  }
  return Math.floor(longitude / 30) + 1;
};

const calculateBhinnaAshtakavarga = (
  planet: Planet,
  positions: PlanetPositions
): number[] => {
  const bhinnaChart = new Array(12).fill(0);
  const contributors: Contributor[] = [...PLANETS, 'Lagna'];

  for (const contributor of contributors) {
    const contributorPosition = positions[contributor];
    if (contributorPosition === undefined) {
      continue;
    }

    const contributorSign = getSign(contributorPosition);
    const beneficHouses = ashtakavargaRules[planet]?.[contributor];

    if (beneficHouses) {
      for (const house of beneficHouses) {
        const beneficSignIndex = (contributorSign - 1 + house - 1) % 12;
        bhinnaChart[beneficSignIndex]++;
      }
    }
  }

  return bhinnaChart;
};

export const calculateSarvashtakavarga = (
  positions: PlanetPositions
): { sarvashtakavarga: number[]; bhinnaAshtakavargas: Record<Planet, number[]> } => {
  const sarvashtakavarga = new Array(12).fill(0);
  const bhinnaAshtakavargas: Partial<Record<Planet, number[]>> = {};

  for (const planet of PLANETS) {
    const bhinnaChart = calculateBhinnaAshtakavarga(planet, positions);
    bhinnaAshtakavargas[planet] = bhinnaChart;
    for (let i = 0; i < 12; i++) {
      sarvashtakavarga[i] += bhinnaChart[i];
    }
  }

  return { sarvashtakavarga, bhinnaAshtakavargas: bhinnaAshtakavargas as Record<Planet, number[]> };
};
