import { calculateVimsottariDasha, DashaPeriod } from './VimsottariDashaUtil';
import { getStarAndPada } from './calcUtil';
import { PlanetNatalPosition } from '@/types';

// Mock the getStarAndPada function from calcUtil
jest.mock('./calcUtil', () => ({
  getStarAndPada: jest.fn(),
}));

describe('VimsottariDashaUtil', () => {
  const mockBirthDate = new Date('1990-01-01T12:00:00Z'); // Example birth date
  const mockMoonPosition: PlanetNatalPosition = {
    id: 'moon',
    longitude: 10, // Example longitude, this will determine the dasha lord based on our mock
    // other properties if necessary, but longitude is the key one for dasha calculation
  };

  beforeEach(() => {
    // Reset the mock before each test
    (getStarAndPada as jest.Mock).mockClear();
  });

  it('should calculate Vimsottari Dasha periods correctly for a given moon position and birth date', () => {
    // Mock getStarAndPada to return a specific dasha lord for deterministic testing
    (getStarAndPada as jest.Mock).mockReturnValue({
      nakshatra: 'Aswini',
      pada: 1,
      ruler: 'Ketu', // Starting dasha lord
    });

    const dashaPeriods = calculateVimsottariDasha(mockMoonPosition, mockBirthDate);

    // Expect 9 major periods
    expect(dashaPeriods).toHaveLength(9);

    // Verify the first dasha period (Ketu)
    const ketuDasha = dashaPeriods[0];
    expect(ketuDasha.planet).toBe('Ketu');
    expect(ketuDasha.start).toEqual(mockBirthDate);
    // Ketu duration is 7 years. With 10 degrees moon in a nakshatra, remaining percentage calculation
    // Nakshatra span is 13.3333333333 degrees.
    // Traversed: 10 degrees. Remaining: 3.3333333333 degrees.
    // Remaining percentage = 3.3333333333 / 13.3333333333 = 0.25
    // First dasha duration = 7 years * 0.25 = 1.75 years
    // 1.75 years from 1990-01-01 -> 1991-09-30 (approx, due to 365.25 days/year)
    // Let's check the year and month approximately first, and then full date comparison.
    const expectedEndDateForKetu = new Date(mockBirthDate);
    const remainingLongitudeInNakshatra = 13.3333333333 - mockMoonPosition.longitude;
    const remainingPercentage = remainingLongitudeInNakshatra / 13.3333333333;
    const firstDashaDuration = 7; // Ketu's duration
    const remainingDashaDurationDays = firstDashaDuration * remainingPercentage * 365.25;
    expectedEndDateForKetu.setDate(expectedEndDateForKetu.getDate() + remainingDashaDurationDays);

    expect(ketuDasha.end.getTime()).toBeCloseTo(expectedEndDateForKetu.getTime(), -3); // within 1000 seconds tolerance

    // Verify a subsequent dasha period (e.g., Venus, which is second in DASHA_ORDER after Ketu)
    // The order should be Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury
    // So Venus should be the second period
    const venusDasha = dashaPeriods[1];
    expect(venusDasha.planet).toBe('Venus');
    expect(venusDasha.start.getTime()).toBeCloseTo(ketuDasha.end.getTime(), -3); // Starts when previous ends
    expect(venusDasha.end.getFullYear()).toBe(ketuDasha.end.getFullYear() + 20); // Venus duration is 20 years

    // Test sub-periods for the first dasha (Ketu)
    expect(ketuDasha.subPeriods).toBeDefined();
    expect(ketuDasha.subPeriods).toHaveLength(9); // 9 sub-periods for each major period

    // Verify the first sub-period of Ketu Dasha (Ketu-Ketu)
    const ketuKetuSubPeriod = ketuDasha.subPeriods![0];
    expect(ketuKetuSubPeriod.planet).toBe('Ketu');
    expect(ketuKetuSubPeriod.start).toEqual(ketuDasha.start);
    // Calculate expected end date for Ketu-Ketu
    // Major period duration in years = (ketuDasha.end.getTime() - ketuDasha.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    // Sub-period duration days = (majorPeriodDurationYears * subLord.duration * 365.25) / 120;
    const ketuDashaDurationMs = ketuDasha.end.getTime() - ketuDasha.start.getTime();
    const ketuKetuSubPeriodDurationMs = ketuDashaDurationMs * (7 / 120); // Ketu's duration is 7 years
    const expectedEndDateForKetuKetu = new Date(ketuKetuSubPeriod.start.getTime() + ketuKetuSubPeriodDurationMs);
    expect(ketuKetuSubPeriod.end.getTime()).toBeCloseTo(expectedEndDateForKetuKetu.getTime(), -3);


    // Test the sum of all sub-periods for a major dasha equals the major dasha duration
    const totalSubPeriodDuration = ketuDasha.subPeriods!.reduce((sum, sub) => {
        const durationMs = sub.end.getTime() - sub.start.getTime();
        return sum + durationMs;
    }, 0);
    const majorDashaDuration = ketuDasha.end.getTime() - ketuDasha.start.getTime();
    expect(totalSubPeriodDuration).toBeCloseTo(majorDashaDuration, -3); // Within 1000 seconds
  });

  it('should handle different starting dasha lords correctly (e.g., Venus)', () => {
    // Mock getStarAndPada to return Venus as the starting dasha lord
    (getStarAndPada as jest.Mock).mockReturnValue({
      nakshatra: 'Bharani',
      pada: 1,
      ruler: 'Venus', // Starting dasha lord
    });

    // Use a moon position that results in Venus dasha, e.g., 40 degrees
    const moonPositionForVenus: PlanetNatalPosition = {
      id: 'moon',
      longitude: 40,
    };

    const dashaPeriods = calculateVimsottariDasha(moonPositionForVenus, mockBirthDate);

    expect(dashaPeriods).toHaveLength(9);
    expect(dashaPeriods[0].planet).toBe('Venus');
    expect(dashaPeriods[0].start).toEqual(mockBirthDate);

    // Calculate expected end date for Venus Dasha (first period)
    const expectedEndDateForVenus = new Date(mockBirthDate);
    const remainingLongitudeInNakshatra = 13.3333333333 - (moonPositionForVenus.longitude % 13.3333333333);
    const remainingPercentage = remainingLongitudeInNakshatra / 13.3333333333;
    const firstDashaDuration = 20; // Venus's duration
    const remainingDashaDurationDays = firstDashaDuration * remainingPercentage * 365.25;
    expectedEndDateForVenus.setDate(expectedEndDateForVenus.getDate() + remainingDashaDurationDays);

    expect(dashaPeriods[0].end.getTime()).toBeCloseTo(expectedEndDateForVenus.getTime(), -5);

    // The second dasha should be Sun (following Venus in the order)
    expect(dashaPeriods[1].planet).toBe('Sun');
  });

  it('should throw an error if the dasha lord is not found', () => {
    (getStarAndPada as jest.Mock).mockReturnValue({
      nakshatra: 'Unknown',
      pada: 1,
      ruler: 'NonExistentPlanet',
    });

    expect(() => calculateVimsottariDasha(mockMoonPosition, mockBirthDate)).toThrow(
      'Dasha lord NonExistentPlanet not found in DASHA_ORDER'
    );
  });
});
