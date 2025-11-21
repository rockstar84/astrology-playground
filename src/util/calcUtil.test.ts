import { normalizeDegrees, getStarAndPada, getSignRelativeLocation, calculatePlanetAttributes } from './calcUtil';

describe('calcUtil', () => {
  describe('normalizeDegrees', () => {
    it('should return the same value for degrees between 0 and 360', () => {
      expect(normalizeDegrees(0)).toBe(0);
      expect(normalizeDegrees(180)).toBe(180);
      expect(normalizeDegrees(360)).toBe(0);
    });

    it('should normalize negative degrees', () => {
      expect(normalizeDegrees(-90)).toBe(270);
      expect(normalizeDegrees(-360)).toBe(0);
      expect(normalizeDegrees(-450)).toBe(270);
    });

    it('should normalize degrees greater than 360', () => {
      expect(normalizeDegrees(450)).toBe(90);
      expect(normalizeDegrees(720)).toBe(0);
      expect(normalizeDegrees(810)).toBe(90);
    });
  });

  describe('getStarAndPada', () => {
    it('should return Ashwini 1 for 0 degrees', () => {
      const result = getStarAndPada(0);
      expect(result.name).toBe('ashwini');
      expect(result.pada).toBe(1);
    });

    it('should return Ashwini 2 for 3.34 degrees', () => {
      const result = getStarAndPada(3.34);
      expect(result.name).toBe('ashwini');
      expect(result.pada).toBe(2);
    });

    it('should return Revati 4 for 359.99 degrees', () => {
      const result = getStarAndPada(359.99);
      expect(result.name).toBe('revati');
      expect(result.pada).toBe(4);
    });
  });

  describe('getSignRelativeLocation', () => {
    it('should return Aries for 0 degrees', () => {
      const { sign, relativeLocation } = getSignRelativeLocation(0);
      expect(sign.id).toBe('aries');
      expect(relativeLocation).toBe(0);
    });

    it('should return Aries for 29.99 degrees', () => {
      const { sign, relativeLocation } = getSignRelativeLocation(29.99);
      expect(sign.id).toBe('aries');
      expect(relativeLocation).toBeCloseTo(29.99);
    });

    it('should return Taurus for 30 degrees', () => {
      const { sign, relativeLocation } = getSignRelativeLocation(30);
      expect(sign.id).toBe('taurus');
      expect(relativeLocation).toBe(0);
    });

    it('should return Pisces for 359.99 degrees', () => {
      const { sign, relativeLocation } = getSignRelativeLocation(359.99);
      expect(sign.id).toBe('pisces');
      expect(relativeLocation).toBeCloseTo(29.99);
    });
  });

  describe('calculatePlanetAttributes', () => {
    it('should calculate attributes for Sun in Aries', () => {
      const attributes = calculatePlanetAttributes('sun', 15, false, false, 1, 1);
      expect(attributes.sign).toBe('aries');
      expect(attributes.house).toBe(1);
      expect(attributes.star).toBe('bharani');
      expect(attributes.pada).toBe(1);
      expect(attributes.retrograde).toBe(false);
    });

    it('should calculate attributes for a retrograde planet', () => {
      const attributes = calculatePlanetAttributes('saturn', 208.55, true, false, 0, 10);
      expect(attributes.retrograde).toBe(true);
      expect(attributes.sign).toBe('libra');
      expect(attributes.house).toBe(10);
    });

    it('should calculate house correctly when lagna is not Aries', () => {
      // Planet in Scorpio (210-240), Lagna in Cancer (90-120)
      // Scorpio is the 8th sign, Cancer is the 4th sign.
      // (8 - 4 + 12) % 12 + 1 = 5th house
      const attributes = calculatePlanetAttributes('mars', 230, false, false, 0, 4);
      expect(attributes.house).toBe(5);
    });

    it('should set combust to true when a planet is combust', () => {
      const attributes = calculatePlanetAttributes('mercury', 20, false, true, 1, 1);
      expect(attributes.combust).toBe(true);
    });

    it('should set combust to false when a planet is not combust', () => {
      const attributes = calculatePlanetAttributes('jupiter', 150, false, false, 5, 1);
      expect(attributes.combust).toBe(false);
    });
  });
});
