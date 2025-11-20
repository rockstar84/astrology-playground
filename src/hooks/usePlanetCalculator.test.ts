
import { renderHook, act } from '@testing-library/react';
import { usePlanetCalculator } from './usePlanetCalculator';

global.fetch = jest.fn();

describe('usePlanetCalculator', () => {
  it('should calculate planet positions correctly', async () => {
    const mockPlanetPositions = [
      { id: 'sun', longitude: 280.466, retrograde: 'No' },
      { id: 'moon', longitude: 100.0, retrograde: 'No' },
      { id: 'lagna', longitude: 120.0, retrograde: 'No' },
    ];

    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockPlanetPositions),
    });

    const { result } = renderHook(() => usePlanetCalculator());
    const birthDate = new Date('1990-01-01T12:00:00Z');
    const latitude = 0;
    const longitude = 0;

    let planetPositions;
    await act(async () => {
      planetPositions = await result.current.calculatePlanetPositions(birthDate, latitude, longitude);
    });

    expect(fetch).toHaveBeenCalledWith('/api/calculate-planets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ birthDate, latitude, longitude }),
    });

    expect(planetPositions).toEqual(mockPlanetPositions);
  });

  it('should handle errors correctly', async () => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: () => Promise.resolve({ error: 'Test error' }),
    });

    const { result } = renderHook(() => usePlanetCalculator());
    const birthDate = new Date('1990-01-01T12:00:00Z');
    const latitude = 0;
    const longitude = 0;

    await act(async () => {
      await result.current.calculatePlanetPositions(birthDate, latitude, longitude);
    });

    expect(result.current.error).toBe('Test error');
  });
});