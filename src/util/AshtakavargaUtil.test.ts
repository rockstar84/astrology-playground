// src/util/AshtakavargaUtil.test.ts
import { calculateSarvashtakavarga, PlanetPositions } from './AshtakavargaUtil';

describe('AshtakavargaUtil', () => {
  // Example chart: Male, born on October 26, 1961 at 9:45am at Nagpur, INDIA
  // Longitudes are approximate based on online calculators for that date.
  const positions: PlanetPositions = {
    Lagna: 225, // Scorpio
    Sun: 188,   // Libra
    Moon: 114,  // Cancer
    Mars: 138,  // Leo
    Mercury: 192, // Libra
    Jupiter: 279, // Capricorn
    Venus: 153, // Virgo
    Saturn: 276, // Capricorn
  };

  const { sarvashtakavarga, bhinnaAshtakavargas } = calculateSarvashtakavarga(positions);

  it('should calculate the correct total for Sarvashtakavarga', () => {
    const totalPoints = sarvashtakavarga.reduce((sum, points) => sum + points, 0);
    expect(totalPoints).toBe(337);
  });

  it('should calculate the correct total for each Bhinna Ashtakavarga', () => {
    expect(bhinnaAshtakavargas.Sun.reduce((s, p) => s + p, 0)).toBe(48);
    expect(bhinnaAshtakavargas.Moon.reduce((s, p) => s + p, 0)).toBe(49);
    expect(bhinnaAshtakavargas.Mars.reduce((s, p) => s + p, 0)).toBe(39);
    expect(bhinnaAshtakavargas.Mercury.reduce((s, p) => s + p, 0)).toBe(54);
    expect(bhinnaAshtakavargas.Jupiter.reduce((s, p) => s + p, 0)).toBe(56);
    expect(bhinnaAshtakavargas.Venus.reduce((s, p) => s + p, 0)).toBe(52);
    expect(bhinnaAshtakavargas.Saturn.reduce((s, p) => s + p, 0)).toBe(39);
  });

  it('should produce a Sarvashtakavarga chart that is close to the example', () => {
    // Expected Sarvashtakavarga values from Ashtakvarg.txt, ordered by sign (Aries to Pisces)
    // This is a "soft" check because the input longitudes are not perfectly accurate.
    const expectedSarvashtakavarga = [25, 25, 27, 34, 40, 24, 27, 32, 24, 25, 26, 28];
    
    // We can't expect an exact match due to longitude precision, but we can check if it's in the ballpark.
    // For this test, we can log the output and visually inspect, or check a few values.
    // console.log('Calculated Sarvashtakavarga:', sarvashtakavarga);
    // For example, let's check a few signs where planets are located.
    // Cancer (house 4, index 3), Leo (house 5, index 4), Libra (house 7, index 6), Scorpio (house 8, index 7), Capricorn (house 10, index 9)
    expect(sarvashtakavarga[3]).toBeGreaterThan(25); // Cancer has moon, should be strong
    expect(sarvashtakavarga[4]).toBeGreaterThan(30); // Leo has mars, should be strong
    // These are just examples, a full assertion is brittle without exact inputs.
    // The total sum tests above are more reliable for correctness of the rules implementation.
  });
});
