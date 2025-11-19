import { AmshaChartUtil, AMSHAS } from './AmshaChartUtil';
import { BirthDetails, PlanetNatalPosition, SignType, SignNature } from './types';

describe('AmshaChartUtil', () => {
  // Helper to create a mock BirthDetails object
  const createBirthDetails = (planets: PlanetNatalPosition[]): BirthDetails => ({ planets });

  describe('degreesToSignAndDegree', () => {
    it('should correctly convert longitude to sign and degree for Aries', () => {
      const { sign, degree } = (AmshaChartUtil as any).degreesToSignAndDegree(15);
      expect(sign).toBe(0); // Aries
      expect(degree).toBe(15);
    });

    it('should correctly convert longitude to sign and degree for Taurus', () => {
      const { sign, degree } = (AmshaChartUtil as any).degreesToSignAndDegree(45);
      expect(sign).toBe(1); // Taurus
      expect(degree).toBe(15);
    });

    it('should correctly convert longitude to sign and degree for Pisces', () => {
      const { sign, degree } = (AmshaChartUtil as any).degreesToSignAndDegree(350);
      expect(sign).toBe(11); // Pisces
      expect(degree).toBe(20);
    });

    it('should handle 0 degrees', () => {
      const { sign, degree } = (AmshaChartUtil as any).degreesToSignAndDegree(0);
      expect(sign).toBe(0); // Aries
      expect(degree).toBe(0);
    });

    it('should handle 359.99 degrees', () => {
      const { sign, degree } = (AmshaChartUtil as any).degreesToSignAndDegree(359.99);
      expect(sign).toBe(11); // Pisces
      expect(degree).toBeCloseTo(29.99);
    });
  });

  describe('getSignType', () => {
    it('should return Movable for Aries (0)', () => {
      expect((AmshaChartUtil as any).getSignType(0)).toBe(SignType.Movable);
    });
    it('should return Fixed for Taurus (1)', () => {
      expect((AmshaChartUtil as any).getSignType(1)).toBe(SignType.Fixed);
    });
    it('should return Dual for Gemini (2)', () => {
      expect((AmshaChartUtil as any).getSignType(2)).toBe(SignType.Dual);
    });
    it('should return Movable for Cancer (3)', () => {
      expect((AmshaChartUtil as any).getSignType(3)).toBe(SignType.Movable);
    });
  });

  describe('getSignNature', () => {
    it('should return Odd for Aries (0)', () => {
      expect((AmshaChartUtil as any).getSignNature(0)).toBe(SignNature.Odd);
    });
    it('should return Even for Taurus (1)', () => {
      expect((AmshaChartUtil as any).getSignNature(1)).toBe(SignNature.Even);
    });
    it('should return Odd for Gemini (2)', () => {
      expect((AmshaChartUtil as any).getSignNature(2)).toBe(SignNature.Odd);
    });
    it('should return Even for Cancer (3)', () => {
      expect((AmshaChartUtil as any).getSignNature(3)).toBe(SignNature.Even);
    });
  });

  describe('calculateAmshaChart', () => {
    it('should return the natal positions for D1 chart', () => {
      const natalPlanets: PlanetNatalPosition[] = [
        { id: 'sun', longitude: 15 }, // Aries 15
        { id: 'moon', longitude: 45 }, // Taurus 15
      ];
      const birthDetails = createBirthDetails(natalPlanets);
      const d1Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 1);

      expect(d1Chart.amshaNumber).toBe(1);
      expect(d1Chart.planets).toHaveLength(2);
      expect(d1Chart.planets[0]).toEqual({ id: 'sun', sign: 0, degree: 15 });
      expect(d1Chart.planets[1]).toEqual({ id: 'moon', sign: 1, degree: 15 });
    });

    describe('D2 (Hora) Chart', () => {
      it('should correctly calculate Hora for a planet in an odd sign < 15 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'sun', longitude: 10 }]; // Aries 10
        const birthDetails = createBirthDetails(natalPlanets);
        const d2Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 2);
        expect(d2Chart.planets[0]).toEqual({ id: 'sun', sign: 4, degree: 10 }); // Leo 10
      });

      it('should correctly calculate Hora for a planet in an odd sign >= 15 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'moon', longitude: 20 }]; // Aries 20
        const birthDetails = createBirthDetails(natalPlanets);
        const d2Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 2);
        expect(d2Chart.planets[0]).toEqual({ id: 'moon', sign: 3, degree: 20 }); // Cancer 20
      });

      it('should correctly calculate Hora for a planet in an even sign < 15 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'mars', longitude: 30 + 10 }]; // Taurus 10
        const birthDetails = createBirthDetails(natalPlanets);
        const d2Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 2);
        expect(d2Chart.planets[0]).toEqual({ id: 'mars', sign: 3, degree: 10 }); // Cancer 10
      });

      it('should correctly calculate Hora for a planet in an even sign >= 15 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'mercury', longitude: 30 + 20 }]; // Taurus 20
        const birthDetails = createBirthDetails(natalPlanets);
        const d2Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 2);
        expect(d2Chart.planets[0]).toEqual({ id: 'mercury', sign: 4, degree: 20 }); // Leo 20
      });
    });

    describe('D9 (Navamsha) Chart', () => {
      it('should correctly calculate Navamsha for a planet in a movable sign', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'mars', longitude: 15.333333 }]; // Aries 15°20'
        const birthDetails = createBirthDetails(natalPlanets);
        const d9Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 9);
        expect(d9Chart.planets[0].id).toBe('mars');
        expect(d9Chart.planets[0].sign).toBe(4); // Leo
        expect(d9Chart.planets[0].degree).toBeCloseTo(17.999997); // 17°20'
      });

      it('should correctly calculate Navamsha for a planet in a fixed sign', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'jupiter', longitude: 4 * 30 + 10 }]; // Leo 10
        const birthDetails = createBirthDetails(natalPlanets);
        const d9Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 9);
        expect(d9Chart.planets[0].id).toBe('jupiter');
        expect(d9Chart.planets[0].sign).toBe(3); // Cancer (Leo (4) + 8 + 3 divisions = 15 % 12 = 3)
        expect(d9Chart.planets[0].degree).toBeCloseTo(0);
      });

      it('should correctly calculate Navamsha for a planet in a dual sign', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'venus', longitude: 2 * 30 + 10 }]; // Gemini 10
        const birthDetails = createBirthDetails(natalPlanets);
        const d9Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 9);
        expect(d9Chart.planets[0].id).toBe('venus');
        expect(d9Chart.planets[0].sign).toBe(9); // Capricorn (Gemini (2) + 4 + 3 divisions = 9)
        expect(d9Chart.planets[0].degree).toBeCloseTo(0);
      });
    });

    describe('D30 (Trimsamsa) Chart', () => {
      it('should correctly calculate Trimsamsa for an odd sign 0-5 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'saturn', longitude: 4 }]; // Aries 4
        const birthDetails = createBirthDetails(natalPlanets);
        const d30Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 30);
        expect(d30Chart.planets[0]).toEqual({ id: 'saturn', sign: 0, degree: 4 }); // Aries 4
      });

      it('should correctly calculate Trimsamsa for an odd sign 5-10 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'saturn', longitude: 7 }]; // Aries 7
        const birthDetails = createBirthDetails(natalPlanets);
        const d30Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 30);
        expect(d30Chart.planets[0]).toEqual({ id: 'saturn', sign: 10, degree: 7 }); // Aquarius 7
      });

      it('should correctly calculate Trimsamsa for an even sign 0-5 degrees', () => {
        const natalPlanets: PlanetNatalPosition[] = [{ id: 'saturn', longitude: 30 + 3 }]; // Taurus 3
        const birthDetails = createBirthDetails(natalPlanets);
        const d30Chart = AmshaChartUtil.calculateAmshaChart(birthDetails, 30);
        expect(d30Chart.planets[0]).toEqual({ id: 'saturn', sign: 1, degree: 3 }); // Taurus 3
      });
    });
  });

  describe('calculateAllAmshaCharts', () => {
    it('should calculate all implemented Amsha charts', () => {
      const natalPlanets: PlanetNatalPosition[] = [{ id: 'sun', longitude: 15 }]; // Aries 15
      const birthDetails = createBirthDetails(natalPlanets);
      const allCharts = AMSHAS.map(amsha => AmshaChartUtil.calculateAmshaChart(birthDetails, amsha.number));

      expect(allCharts).toHaveLength(AMSHAS.length);

      const d9Chart = allCharts.find((chart) => chart.amshaNumber === 9);
      expect(d9Chart).toBeDefined();
      expect(d9Chart?.planets[0].id).toBe('sun');
      // Manually calculate D9 for Aries 15:
      // Natal: Aries 15 (Movable)
      // Degrees within sign: 15
      // Transformed: 15 * 9 = 135
      // Final degree: 135 % 30 = 15
      // Navamsha sign: (natalSign + floor(135/30)) % 12 = (0 + 4) % 12 = 4 (Leo)
      expect(d9Chart?.planets[0].sign).toBe(4); // Leo
      expect(d9Chart?.planets[0].degree).toBeCloseTo(15);
    });
  });
});