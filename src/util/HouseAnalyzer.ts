import { BirthDetails } from "@/types";
import { AmshaChartUtil, AMSHAS } from "./AmshaChartUtil";
import { SIGNS, rasiAttributes } from "@/data/rasiAttributes";
import { PLANETS, PlanetAttributes, planetAttributes } from "@/data/planetAttributes";
import { calculatePlanetAttributes } from "./calcUtil";
import { houseAttributes } from "@/data/houseAttributes";
import { TranslationKey, t } from "@/translations";

/**
 * Analyze houses for a given birth chart.
 *
 * The `HouseAnalyzer` takes birth details and a translator function and
 * provides analysis utilities for individual houses such as retrieving the
 * house sign, house lord, planets in the house, aspects, and amsha/shadbala
 * related information.
 */
export class HouseAnalyzer {
    /** The birth details (planets, time, location, etc.) */
    private birthDetails: BirthDetails;
    /** Planets enriched with calculated attributes (house, sign, aspects, etc.) */
    private planetsWithAttributes: { [planetId: string]: PlanetAttributes };
    /** Translation function for localization */
    private t: (key: TranslationKey) => string;

    /**
     * Create a new HouseAnalyzer.
     *
     * @param birthDetails - The birth chart details including planet longitudes.
     * @param translator - A function that maps translation keys to localized strings.
     */
    constructor(birthDetails: BirthDetails, translator: (key: TranslationKey) => string) {
        this.birthDetails = birthDetails;
        this.t = translator;
        const lagnaSignIndex = Math.floor(birthDetails.planets[0].longitude / 30);
        this.planetsWithAttributes = {};
        this.birthDetails.planets.forEach(p => 
            this.planetsWithAttributes[p.id] = calculatePlanetAttributes(p.id, p.longitude, p.retrograde, p.combust, 0, lagnaSignIndex + 1)
        );
    }

    /**
     * Generate a textual analysis for the requested house.
     *
     * @param houseNumber - House number (1-12) to analyze.
     * @param amshaNumber - Amsha (sub-division) number to include amsha-based insights.
     * @returns A localized analysis string for the house.
     */
    public analyze(houseNumber: number, amshaNumber: number): string {
        const houseSign = this.getHouseSign(houseNumber);
        if (!houseSign) return this.t("House analysis not available." as TranslationKey);

        const houseLord = this.getHouseLord(houseSign.id);
        const houseLordPlacement = this.getPlanetPlacement(houseLord.id);
        const planetsInHouse = this.getPlanetsInHouse(houseNumber);
        const isKendra = [1, 4, 7, 10].includes(houseLordPlacement.house);
        const dignities = this.getPlanetToHouseDignity(houseLord.id, houseLordPlacement.sign);
        const aspectsOnHouse = this.getAspectsOnHouse(houseNumber);
        const houseLordAspects = this.getPlanetAspects(houseLord.id);
        const rahuKetuAxis = this.getRahuKetuAxis();
        const amshaData = this.getAmshaData(houseLord.id, amshaNumber);
        const shadbala = this.getShadbala();

        const houseSignifications = houseAttributes[`house${houseNumber}` as keyof typeof houseAttributes]?.areas.map(area => this.t(area as TranslationKey)).join(', ') || '';
        const signSignifications = rasiAttributes[houseSign.id].areas.map(area => this.t(area as TranslationKey)).join(', ') || '';
        const themesOfAspectedHouses = houseLordAspects.map(h => houseAttributes[`house${h}` as keyof typeof houseAttributes]?.areas.map(area => this.t(area as TranslationKey)).join(', ')).filter(Boolean).join(', ');
        const planetsInHouseTranslated = planetsInHouse.map(p => this.t(p as TranslationKey)).join(', ');
        const aspectsOnHouseTranslated = aspectsOnHouse.map(p => this.t(p as TranslationKey)).join(', ');
        const amshaInfo = AMSHAS.find(a => a.number === amshaNumber);
        const amshaThemesTranslated = amshaInfo ? this.t(amshaInfo.represents as TranslationKey) : '';

        let analysis = '';
        analysis += this.t('analysis_sentence_0' as TranslationKey)
            .replace('{houseNumber}', houseNumber.toString())
            .replace('{sign}', this.t(houseSign.id as TranslationKey));

        analysis += this.t('analysis_sentence_1' as TranslationKey)
            .replace('{houseSignifications}', houseSignifications)
            .replace('{sign}', this.t(houseSign.id as TranslationKey))
            .replace('{signSignifications}', signSignifications);

        analysis += ' ' + this.t('analysis_sentence_2' as TranslationKey)
            .replace('{houseLordName}', this.t(houseLord.name as TranslationKey))
            .replace('{vakra}', this.planetsWithAttributes[houseLord.id].retrograde ? this.t('retrograded ' as TranslationKey) : '')
            .replace('{trikona}', this.t(this.getHouseTrikonaType(houseLordPlacement.house) as TranslationKey))
            .replace('{houseLordPlacementHouse}', houseLordPlacement.house.toString())
            .replace('{houseLordPlacementSign}', this.t(houseLordPlacement.sign as TranslationKey))
            .replace('{dignities}', dignities.length == 1 && dignities[0] == "normal" && isKendra ? this.t('kendra') : this.t(dignities.join(' / ') as TranslationKey) + isKendra ? this.t(' and kendra' as TranslationKey) : '')
            .replace(/{aspect_1([^{]*)}/g, (_, word) => houseLordAspects.length == 1 ? houseLordAspects.join() + word : '')
            .replace(/{aspect_many([^{]*)}/g, (_, word) => houseLordAspects.length > 1 ? houseLordAspects.join(', ') + word : '')
            .replace('{themesOfAspectedHouses}', themesOfAspectedHouses);
            
        analysis += ' ' + this.t('analysis_sentence_3' as TranslationKey)
            .replace('{houseFromOwn}', this.getHouseDistance(houseNumber, houseLordPlacement.house).toString());

        // if (houseLordAspects.length > 0) {
        //     analysis += ' ' + this.t('analysis_sentence_4' as TranslationKey)
        //         .replace(/{houseLordAspects_1([^{]*)}/g, (_, word) => houseLordAspects.length == 1 ? houseLordAspects.join() + word : '')
        //         .replace(/{houseLordAspects_2([^{]*)}/g, (_, word) => houseLordAspects.length > 1 ? houseLordAspects.join(', ') + word : '')
        //         .replace('{themesOfAspectedHouses}', themesOfAspectedHouses);
        // }

        if (planetsInHouse.length > 0) {
            analysis += ' ' + this.t('analysis_sentence_5' as TranslationKey)
                .replace('{houseNumber}', houseNumber.toString())
                .replace('{planetsInHouse}', planetsInHouseTranslated);
        }

        if (aspectsOnHouse.length > 0) {
            analysis += ' ' + this.t('analysis_sentence_6' as TranslationKey)
                .replace('{houseNumber}', houseNumber.toString())
                .replace('{aspectsOnHouse}', aspectsOnHouseTranslated);
        }
        
        if (houseNumber === 1) {
            analysis += ' ' + this.t('analysis_sentence_7' as TranslationKey).replace('{rahuKetuAxis}', rahuKetuAxis);
        }

        if (amshaNumber > 1) {
            analysis += '\n\n' + this.t('analysis_sentence_8' as TranslationKey)
                .replace('{amshaName}', amshaInfo ? this.t(amshaInfo.represents as TranslationKey) : '')
                .replace('{amshaNumber}', amshaNumber.toString())
                .replace('{amshaSign}', this.t(amshaData.sign as TranslationKey))
                .replace('{amshaThemes}', amshaThemesTranslated);
        }

        // analysis += ' ' + this.t('analysis_sentence_9' as TranslationKey);

        // analysis += ' ' + this.t('analysis_sentence_10' as TranslationKey)
        //     .replace('{shadbala}', this.t(shadbala as TranslationKey));
            
        analysis += '\n\n' + this.t('analysis_sentence_11' as TranslationKey)
            .replace('{houseNumber}', houseNumber.toString())
            .replace('{summary}', houseSignifications);

        return analysis;
    }

    /**
     * Get the sign object occupying the given house number based on lagna.
     *
     * @param houseNumber - The house index (1-12).
     * @returns The sign object or `null` if not available.
     */
    private getHouseSign(houseNumber: number): { id: string, name: string; abbr: string, sno: number } | null {
        const lagnaSignIndex = Math.floor(this.birthDetails.planets[0].longitude / 30);
        const houseSignIndex = (lagnaSignIndex + houseNumber - 1) % 12;
        return SIGNS[houseSignIndex];
    }

    /**
     * Determine the ruling planet (house lord) for a given sign id.
     *
     * @param signId - The sign identifier (e.g., 'aries').
     * @returns An object with `id` and localized `name` for the ruler.
     */
    private getHouseLord(signId: string): {id: string, name: string} {
        const signRasiAttributes = rasiAttributes[signId as keyof typeof rasiAttributes];
        const rulerId = signRasiAttributes ? signRasiAttributes.rulingPlanet.toLowerCase() : 'sun'; // fallback to sun
        const ruler = PLANETS.find(p => p.id === rulerId);
        return { id: rulerId, name: ruler ? ruler.name : rulerId };
    }

    /**
     * Get the current placement (house and sign) for a planet id from calculated attributes.
     *
     * @param planetId - The planet identifier (e.g., 'mars').
     * @returns An object with `house` number and `sign` id.
     */
    private getPlanetPlacement(planetId: string): { house: number, sign: string } {
        const planet = this.planetsWithAttributes[planetId];
        return { house: planet.house || 0, sign: planet.sign || 'unknown' };
    }
    
    /**
     * Return an array of planets located in the specified house.
     *
     * @param houseNumber - House number (1-12).
     * @returns Array of planet attribute objects in that house.
     */
    private getPlanetsInHouse(houseNumber: number): any[] {
        return Object.entries(this.planetsWithAttributes).filter(p => p[1].house === houseNumber).map(p => p[0]);
    }

    /**
     * Determine the dignity/status of a planet in a given sign.
     *
     * Possible return values include: 'exalted', 'debilitated', 'own',
     * 'in moolatrikona', or 'normal'.
     *
     * @param planetId - Planet identifier (e.g., 'venus').
     * @param signId - Sign identifier (e.g., 'taurus').
     * @returns A short string describing the planet's dignity.
     */
    private getPlanetToHouseDignity(planetId: string, signId: string): string[] {
        const planetStaticAttributes = planetAttributes[planetId];
        const dignities = [];
        if (planetStaticAttributes.debilitationSign === signId) dignities.push("debilitated");
        else if (planetStaticAttributes.exaltationSign === signId) dignities.push("exalted");
        else {
            if (planetStaticAttributes.rulerOf.includes(signId)) dignities.push("own");
            //TODO also consider start and end degrees for moolatrikona
            if (planetStaticAttributes.moolatrikona?.sign === signId) dignities.push("moolatrikona");
        }
        return dignities.length > 0 ? dignities : ["normal"];
    }

    /**
     * Get planet's house belongs to which trikona.
     *
     * @param houseNumber - The house number being checked for aspects.
     * @returns A short string desribing trikona type.
     */
    private getHouseTrikonaType(houseNumber: number): string {
        if ([1, 5, 9].includes(houseNumber)) {
            return "dharma";
        } else if ([2, 6, 10].includes(houseNumber)) {
            return "artha";
        } else if ([3, 7, 11].includes(houseNumber)) {
            return "kama";
        } else {
            return "moksha";
        }
    }

    /**
     * Get planets that aspect (cast aspect on) the specified house.
     *
     * @param houseNumber - The house number being checked for aspects.
     * @returns Array of planet attribute objects that aspect the house.
     */
    private getAspectsOnHouse(houseNumber: number): any[] {
        const aspectingPlanets: any[] = [];
        for (const [planet, attribs] of Object.entries(this.planetsWithAttributes)) {
            if (attribs.aspect && attribs.aspect.includes(houseNumber)) {
                aspectingPlanets.push(planet);
            }
        }
        return aspectingPlanets;
    }

    /**
     * Get the list of houses a particular planet aspects.
     *
     * @param planetId - The planet identifier.
     * @returns An array of house numbers the planet aspects (or empty array).
     */
    private getPlanetAspects(planetId: string): number[] {
        return this.planetsWithAttributes[planetId].aspect || [];
    }

    /**
     * Get the distance between two houses.
     *
     * @param sourceHse - The start house number.
     * @param targetHse - The target house number.
     * @returns An number representing the distance in houses.
     */
    private getHouseDistance(sourceHse: number, targetHse: number): number {
        let distance = targetHse - sourceHse;
        if (distance < 0) {
            distance += 12;
        }
        return distance + 1; // +1 to convert to 1-based distance
    }

    
    /**
     * Return a textual representation of the Rahu/Ketu axis (house/sign positions).
     *
     * @returns A string like "7/aries and 1/libra" or "N/A" if not present.
     */
    private getRahuKetuAxis(): string {
        const rahu = this.planetsWithAttributes['rahu'];
        const ketu = this.planetsWithAttributes['ketu'];
        return t(`${rahu.sign} (${rahu.house}) and ${ketu.sign} (${ketu.house})`);
    }
    
    /**
     * Calculate and return amsha (sub-division) related data for a planet.
     *
     * @param planetId - The planet identifier to lookup in the amsha chart.
     * @param amshaNumber - The amsha/sub-division number to compute.
     * @returns An object containing the amsha `sign` and a short `themes` string.
     */
    private getAmshaData(planetId: string, amshaNumber: number): { sign: string, themes: string } {
        const amshaChart = AmshaChartUtil.calculateAmshaChart(this.birthDetails, amshaNumber);
        const planetInAmsha = amshaChart.planets.find(p => p.id === planetId);
        if (planetInAmsha) {
            const amshaSign = SIGNS[planetInAmsha.sign].id;
            return { sign: amshaSign, themes: "related themes" };
        }
        return { sign: "N/A", themes: ""};
    }

    /**
     * Get a simple (placeholder) shadbala evaluation.
     *
     * NOTE: This is currently a dummy implementation returning a random value.
     *
     * @returns One of 'strong', 'weak', or 'mixed'.
     */
    private getShadbala(): string {
        // Dummy function as requested
        const strengths = ["strong", "weak", "mixed"];
        return strengths[Math.floor(Math.random() * strengths.length)];
    }
}