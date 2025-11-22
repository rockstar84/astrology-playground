"use client";

import { useState, useCallback } from 'react';
import { PlanetNatalPosition } from '../types';

export const usePlanetCalculator = () => {
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculatePlanetPositions = useCallback(async (
    birthDate: Date,
    latitude: number,
    longitude: number
  ): Promise<PlanetNatalPosition[] | null> => {
    setIsCalculating(true);
    setError(null);

    try {
      const response = await fetch('/api/calculate-planets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ birthDate, latitude, longitude }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to calculate planet positions');
      }

      const planetPositions = await response.json();
      setIsCalculating(false);
      return planetPositions;
    } catch (e: any) {
      setError(e.message);
      setIsCalculating(false);
      return null;
    }
  }, []);

  return { calculatePlanetPositions, isCalculating, error };
};
