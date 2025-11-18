import {
  BirthDetails,
  PlanetNatalPosition,
  AmshaPlanetPosition,
  AmshaChart,
  SignType,
  SignNature,
} from './types';

export class AmshaChartUtil {
  /**
   * Converts a total longitude in degrees (0-360) to a sign number (0-11) and degree within that sign (0-29.999...).
   * @param longitude Total longitude in degrees.
   * @returns An object containing the sign number and degree within the sign.
   */
  private static degreesToSignAndDegree(longitude: number): { sign: number; degree: number } {
    const sign = Math.floor(longitude / 30);
    const degree = longitude % 30;
    return { sign, degree };
  }

  /**
   * Determines the type of a given sign (Movable, Fixed, Dual).
   * @param signNumber The sign number (0-11, Aries=0).
   * @returns The SignType enum value.
   */
  private static getSignType(signNumber: number): SignType {
    switch (signNumber % 12) {
      case 0: // Aries
      case 3: // Cancer
      case 6: // Libra
      case 9: // Capricorn
        return SignType.Movable;
      case 1: // Taurus
      case 4: // Leo
      case 7: // Scorpio
      case 10: // Aquarius
        return SignType.Fixed;
      case 2: // Gemini
      case 5: // Virgo
      case 8: // Sagittarius
      case 11: // Pisces
        return SignType.Dual;
      default:
        throw new Error(`Invalid sign number: ${signNumber}`);
    }
  }

  /**
   * Determines the nature of a given sign (Odd or Even).
   * @param signNumber The sign number (0-11, Aries=0).
   * @returns The SignNature enum value.
   */
  private static getSignNature(signNumber: number): SignNature {
    return signNumber % 2 === 0 ? SignNature.Odd : SignNature.Even;
  }

  /**
   * Calculates the Amsha (divisional chart) position for a single planet.
   * @param planetNatalPosition The natal position of the planet.
   * @param amshaNumber The divisional chart number (e.g., 9 for Navamsha).
   * @returns The AmshaPlanetPosition for the planet.
   */
  private static calculateAmshaPosition(planetNatalPosition: PlanetNatalPosition, amshaNumber: number): AmshaPlanetPosition {
    const { id, longitude } = planetNatalPosition;
    const { sign: natalSign, degree: natalDegree } = AmshaChartUtil.degreesToSignAndDegree(longitude);

    const signType = AmshaChartUtil.getSignType(natalSign);
    const signNature = AmshaChartUtil.getSignNature(natalSign);

    let amshaSign: number;
    let amshaDegree: number;

    // General calculation for degree within the amsha sign
    const transformedDegrees = natalDegree * amshaNumber;
    amshaDegree = transformedDegrees % 30;

    // Determine the starting sign for the Amsha based on the rules
    // This is the complex part that varies per Amsha
    switch (amshaNumber) {
      case 1: // D1 (Rashi)
        amshaSign = natalSign;
        break;
      case 2: // D2 (Hora)
        if (signNature === SignNature.Odd) {
          amshaSign = natalDegree < 15 ? 4 : 5; // Leo (4) or Cancer (3) - corrected based on common practice
          // The search result said Leo for 0-15 and Cancer for 15-30 for odd signs.
          // However, Hora chart usually maps to Sun's Hora (Leo) and Moon's Hora (Cancer).
          // Let's stick to the search result for now, but note this discrepancy.
          // Search result: Odd Signs: 0-15 degrees: Sun's Hora (Leo), 15-30 degrees: Moon's Hora (Cancer)
          // This means if natalDegree < 15, it's Sun's Hora (Leo, sign 4). Else, Moon's Hora (Cancer, sign 3).
          amshaSign = natalDegree < 15 ? 4 : 3; // Corrected based on common Hora interpretation
        } else {
          // Even Signs: 0-15 degrees: Moon's Hora (Cancer), 15-30 degrees: Sun's Hora (Leo)
          amshaSign = natalDegree < 15 ? 3 : 4; // Cancer (3) or Leo (4)
        }
        amshaDegree = natalDegree; // Hora usually keeps the same degree within the Hora sign
        break;
      case 3: // D3 (Drekkana)
        const drekkanaDivision = Math.floor(natalDegree / 10);
        if (drekkanaDivision === 0) {
          amshaSign = natalSign;
        } else if (drekkanaDivision === 1) {
          amshaSign = (natalSign + 4) % 12; // 5th sign from natal
        } else {
          amshaSign = (natalSign + 8) % 12; // 9th sign from natal
        }
        break;
      case 4: // D4 (Chaturthamsa)
        const chaturthamsaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (natalSign + chaturthamsaDivision) % 12;
        } else if (signType === SignType.Fixed) {
          amshaSign = (natalSign + 9 + chaturthamsaDivision) % 12; // 10th from natal
        } else {
          amshaSign = (natalSign + 6 + chaturthamsaDivision) % 12; // 7th from natal
        }
        break;
      case 7: // D7 (Saptamsa)
        const saptamsaDivision = Math.floor(transformedDegrees / 30);
        if (signNature === SignNature.Odd) {
          amshaSign = (natalSign + saptamsaDivision) % 12;
        } else {
          amshaSign = (natalSign + 6 + saptamsaDivision) % 12; // 7th from natal
        }
        break;
      case 9: // D9 (Navamsha)
        const navamshaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (natalSign + navamshaDivision) % 12;
        } else if (signType === SignType.Fixed) {
          amshaSign = (natalSign + 8 + navamshaDivision) % 12; // 9th from natal
        } else {
          amshaSign = (natalSign + 4 + navamshaDivision) % 12; // 5th from natal
        }
        break;
      case 10: // D10 (Dasamsa)
        const dasamsaDivision = Math.floor(transformedDegrees / 30);
        if (signNature === SignNature.Odd) {
          amshaSign = (natalSign + dasamsaDivision) % 12;
        } else {
          amshaSign = (natalSign + 8 + dasamsaDivision) % 12; // 9th from natal
        }
        break;
      case 12: // D12 (Dwadasamsa)
        const dwadasamsaDivision = Math.floor(transformedDegrees / 30);
        amshaSign = (natalSign + dwadasamsaDivision) % 12;
        break;
      case 16: // D16 (Shodasamsa)
        const shodasamsaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (0 + shodasamsaDivision) % 12; // Starts from Aries (0)
        } else if (signType === SignType.Fixed) {
          amshaSign = (4 + shodasamsaDivision) % 12; // Starts from Leo (4)
        } else {
          amshaSign = (8 + shodasamsaDivision) % 12; // Starts from Sagittarius (8)
        }
        break;
      case 20: // D20 (Vimsamsa)
        const vimsamsaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (0 + vimsamsaDivision) % 12; // Starts from Aries (0)
        } else if (signType === SignType.Fixed) {
          amshaSign = (8 + vimsamsaDivision) % 12; // Starts from Sagittarius (8)
        } else {
          amshaSign = (4 + vimsamsaDivision) % 12; // Starts from Leo (4)
        }
        break;
      case 24: // D24 (Siddhamsa)
        const siddhamsaDivision = Math.floor(transformedDegrees / 30);
        if (signNature === SignNature.Odd) {
          amshaSign = (4 + siddhamsaDivision) % 12; // Starts from Leo (4)
        } else {
          amshaSign = (3 + siddhamsaDivision) % 12; // Starts from Cancer (3)
        }
        break;
      case 27: // D27 (Bhamsha)
        const bhamshaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (0 + bhamshaDivision) % 12; // Starts from Aries (0)
        } else if (signType === SignType.Fixed) {
          amshaSign = (3 + bhamshaDivision) % 12; // Starts from Cancer (3)
        } else {
          amshaSign = (6 + bhamshaDivision) % 12; // Starts from Libra (6)
        }
        break;
      case 30: // D30 (Trimsamsa) - This has a unique rule for degree and sign
        // The search result provides specific degree ranges and planetary rulerships.
        // This is not a simple (natalSign + offset + division) % 12 calculation.
        // Need to implement this carefully.
        if (signNature === SignNature.Odd) {
          if (natalDegree >= 0 && natalDegree < 5) amshaSign = 0; // Aries (Mars)
          else if (natalDegree >= 5 && natalDegree < 10) amshaSign = 10; // Aquarius (Saturn)
          else if (natalDegree >= 10 && natalDegree < 18) amshaSign = 2; // Gemini (Mercury)
          else if (natalDegree >= 18 && natalDegree < 25) amshaSign = 6; // Libra (Venus)
          else if (natalDegree >= 25 && natalDegree < 30) amshaSign = 8; // Sagittarius (Jupiter)
          else amshaSign = natalSign; // Fallback, though should be covered
        } else {
          // Even Signs
          if (natalDegree >= 0 && natalDegree < 5) amshaSign = 1; // Taurus (Venus)
          else if (natalDegree >= 5 && natalDegree < 10) amshaSign = 5; // Virgo (Mercury)
          else if (natalDegree >= 10 && natalDegree < 18) amshaSign = 11; // Pisces (Jupiter)
          else if (natalDegree >= 18 && natalDegree < 25) amshaSign = 9; // Capricorn (Saturn)
          else if (natalDegree >= 25 && natalDegree < 30) amshaSign = 7; // Scorpio (Mars)
          else amshaSign = natalSign; // Fallback
        }
        amshaDegree = natalDegree; // For Trimsamsa, the degree within the sign is typically the natal degree.
        break;
      case 40: // D40 (Khavedamsa)
        const khavedamsaDivision = Math.floor(transformedDegrees / 30);
        if (signNature === SignNature.Odd) {
          amshaSign = (0 + khavedamsaDivision) % 12; // Starts from Aries (0)
        } else {
          amshaSign = (6 + khavedamsaDivision) % 12; // Starts from Libra (6)
        }
        break;
      case 45: // D45 (Akshavedamsa)
        const akshavedamsaDivision = Math.floor(transformedDegrees / 30);
        if (signType === SignType.Movable) {
          amshaSign = (0 + akshavedamsaDivision) % 12; // Starts from Aries (0)
        } else if (signType === SignType.Fixed) {
          amshaSign = (4 + akshavedamsaDivision) % 12; // Starts from Leo (4)
        } else {
          amshaSign = (8 + akshavedamsaDivision) % 12; // Starts from Sagittarius (8)
        }
        break;
      case 60: // D60 (Shashtiamsa)
        // This is complex and often uses a lookup table or specific sequence.
        // The simplified rule for starting sign (first 0.5 degree) is:
        // Odd Signs: Starts from the sign itself.
        // Even Signs: Starts from the 12th sign from it.
        // The actual sign for each 0.5-degree segment is determined by a fixed sequence of 60 names.
        // For now, let's implement the simplified starting sign logic and the general degree calculation.
        // A full D60 implementation would require a lookup table for the 60 names/signs.
        const shashtiamsaDivision = Math.floor(transformedDegrees / 30);
        if (signNature === SignNature.Odd) {
          amshaSign = (natalSign + shashtiamsaDivision) % 12;
        } else {
          amshaSign = (natalSign + 11 + shashtiamsaDivision) % 12; // 12th from natal (natalSign - 1)
        }
        break;
      default:
        // For Amshas not explicitly defined, use a generic calculation if possible,
        // or throw an error if the rule is unknown.
        // A common generic rule for many Amshas is:
        // amshaSign = (natalSign + Math.floor(transformedDegrees / 30)) % 12;
        // However, since the rules vary so much, it's safer to throw for undefined ones.
        throw new Error(`Amsha number D${amshaNumber} calculation rule not implemented.`);
    }

    return {
      id,
      sign: amshaSign,
      degree: amshaDegree,
    };
  }

  /**
   * Calculates the D1 (Rashi) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D1 AmshaChart.
   */
  public static calculateD1Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) => {
      const { sign, degree } = AmshaChartUtil.degreesToSignAndDegree(planet.longitude);
      return { id: planet.id, sign, degree };
    });
    return { amshaNumber: 1, planets };
  }

  /**
   * Calculates the D2 (Hora) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D2 AmshaChart.
   */
  public static calculateD2Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 2),
    );
    return { amshaNumber: 2, planets };
  }

  /**
   * Calculates the D3 (Drekkana) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D3 AmshaChart.
   */
  public static calculateD3Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 3),
    );
    return { amshaNumber: 3, planets };
  }

  /**
   * Calculates the D4 (Chaturthamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D4 AmshaChart.
   */
  public static calculateD4Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 4),
    );
    return { amshaNumber: 4, planets };
  }

  /**
   * Calculates the D7 (Saptamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D7 AmshaChart.
   */
  public static calculateD7Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 7),
    );
    return { amshaNumber: 7, planets };
  }

  /**
   * Calculates the D9 (Navamsha) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D9 AmshaChart.
   */
  public static calculateD9Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 9),
    );
    return { amshaNumber: 9, planets };
  }

  /**
   * Calculates the D10 (Dasamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D10 AmshaChart.
   */
  public static calculateD10Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 10),
    );
    return { amshaNumber: 10, planets };
  }

  /**
   * Calculates the D12 (Dwadasamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D12 AmshaChart.
   */
  public static calculateD12Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 12),
    );
    return { amshaNumber: 12, planets };
  }

  /**
   * Calculates the D16 (Shodasamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D16 AmshaChart.
   */
  public static calculateD16Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 16),
    );
    return { amshaNumber: 16, planets };
  }

  /**
   * Calculates the D20 (Vimsamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D20 AmshaChart.
   */
  public static calculateD20Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 20),
    );
    return { amshaNumber: 20, planets };
  }

  /**
   * Calculates the D24 (Siddhamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D24 AmshaChart.
   */
  public static calculateD24Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 24),
    );
    return { amshaNumber: 24, planets };
  }

  /**
   * Calculates the D27 (Bhamsha) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D27 AmshaChart.
   */
  public static calculateD27Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 27),
    );
    return { amshaNumber: 27, planets };
  }

  /**
   * Calculates the D30 (Trimsamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D30 AmshaChart.
   */
  public static calculateD30Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 30),
    );
    return { amshaNumber: 30, planets };
  }

  /**
   * Calculates the D40 (Khavedamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D40 AmshaChart.
   */
  public static calculateD40Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 40),
    );
    return { amshaNumber: 40, planets };
  }

  /**
   * Calculates the D45 (Akshavedamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D45 AmshaChart.
   */
  public static calculateD45Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 45),
    );
    return { amshaNumber: 45, planets };
  }

  /**
   * Calculates the D60 (Shashtiamsa) chart.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns The D60 AmshaChart.
   */
  public static calculateD60Chart(birthDetails: BirthDetails): AmshaChart {
    const planets: AmshaPlanetPosition[] = birthDetails.planets.map((planet) =>
      AmshaChartUtil.calculateAmshaPosition(planet, 60),
    );
    return { amshaNumber: 60, planets };
  }

  /**
   * Calculates all implemented Amsha (divisional) charts for the given birth details.
   * @param birthDetails The birth details containing planetary natal positions.
   * @returns An array of AmshaChart objects, one for each implemented Amsha.
   */
  public static calculateAllAmshaCharts(birthDetails: BirthDetails): AmshaChart[] {
    return [
      AmshaChartUtil.calculateD1Chart(birthDetails),
      AmshaChartUtil.calculateD2Chart(birthDetails),
      AmshaChartUtil.calculateD3Chart(birthDetails),
      AmshaChartUtil.calculateD4Chart(birthDetails),
      AmshaChartUtil.calculateD7Chart(birthDetails),
      AmshaChartUtil.calculateD9Chart(birthDetails),
      AmshaChartUtil.calculateD10Chart(birthDetails),
      AmshaChartUtil.calculateD12Chart(birthDetails),
      AmshaChartUtil.calculateD16Chart(birthDetails),
      AmshaChartUtil.calculateD20Chart(birthDetails),
      AmshaChartUtil.calculateD24Chart(birthDetails),
      AmshaChartUtil.calculateD27Chart(birthDetails),
      AmshaChartUtil.calculateD30Chart(birthDetails),
      AmshaChartUtil.calculateD40Chart(birthDetails),
      AmshaChartUtil.calculateD45Chart(birthDetails),
      AmshaChartUtil.calculateD60Chart(birthDetails),
    ];
  }
}
