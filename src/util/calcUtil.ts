import { starAttributes } from '@/data/starAttributes';
import { SIGNS } from '@/data/rasiAttributes';
import { planetAttributes, PlanetAttributes } from '@/data/planetAttributes';

const stars = Object.keys(starAttributes);

const SIGN_SPAN = 30;
const STAR_SPAN = 13.333333333; // 13° 20'
const PADA_SPAN = 3.333333333;  // 3° 20'

/**
 * Calculates the Star and Pada (quarter) for a given celestial longitude.
 * 
 * The total zodiac is 360 degrees.
 * There are 27 Stars, each spanning 13 degrees 20 minutes (13.3333 degrees).
 * Each Star has 4 Padas, each spanning 3 degrees 20 minutes (3.3333 degrees).
 *
 * @param {number} longitude The planet's longitude in degrees (0 to 360).
 * @returns {object} An object containing the Star name and Pada number.
 */
export function getStarAndPada(longitude: number) {
    // Ensure the longitude is within the 0-360 range
    const totalDegrees = longitude % 360;

    // Calculate the index of the Star (0 to 26)
    // The floor function gives the full number of stars completed
    const starIndex = Math.floor(totalDegrees / STAR_SPAN);

    // Calculate the degree within the current Star
    const degreesWithinStar = totalDegrees % STAR_SPAN;

    // Calculate the Pada number (1 to 4)
    // The floor function gives the number of full padas completed (0, 1, 2, or 3), so add 1 to get 1-based index
    const pada = Math.floor(degreesWithinStar / PADA_SPAN) + 1;

    // Get the Star name
    // Use the index, but ensure it doesn't exceed the array bounds if longitude is exactly 360
    const star = stars[starIndex % stars.length];

    return { name: star, pada: pada, ...starAttributes[star as keyof typeof starAttributes] };
}

/**
 * Calculates the astrological sign (Rasi) and the relative degree within that sign
 * for a given total celestial longitude.
 *
 * @param {number} totalDegrees The total celestial longitude in degrees (0 to 360).
 * @returns {{signId: string, relativeLocation: number}} An object containing the sign ID and the relative degree within the sign.
 */
export function getSignRelativeLocation(totalDegrees: number) {
    const signIndex = Math.floor(totalDegrees / SIGN_SPAN);
    const relativeLocation = totalDegrees % SIGN_SPAN;
    return { sign: SIGNS[signIndex], relativeLocation };
}

// normalize degrees to 0-360
export function normalizeDegrees(degrees: number) {
    return (degrees % 360 + 360) % 360;
}

/**
 * Calculates the detailed attributes of a planet based on its position, retrograde status, and house.
 *
 * @param {string} planetId The ID of the planet (e.g., 'sun', 'moon').
 * @param {number} location The celestial longitude of the planet in degrees (0 to 360).
 * @param {boolean} retrograde Whether the planet is in retrograde motion.
 * @param {number} house The house number (1 to 12) where the planet is located. If less than 1, it will be calculated based on lagna.
 * @param {number} lagna The ascendant sign number (1 to 12). Default is 1 (Aries).
 * @returns {PlanetAttributes} An object containing the calculated attributes of the planet.
 */
export function calculatePlanetAttributes(planetId: string, location: number, retrograde: boolean, combust: boolean, house: number, lagna: number = 1): PlanetAttributes {
    const { sign, relativeLocation } = getSignRelativeLocation(location);
    const star = getStarAndPada(location);

    const attributes: PlanetAttributes = { ...planetAttributes[planetId], sign: sign.id, location, relativeLocation, retrograde, combust };

    if (house < 1) {
        const signIdx = SIGNS.findIndex(s => s.id === sign.id) + 1;
        house = ((signIdx - lagna + 12) % 12) + 1;
        if (house < 1) house += 12; // Ensure house number is 1-12
    }
    attributes.house = house;
    attributes.aspect = attributes.aspect.map((a: number) => (a + house - 1) % 12 === 0 ? 12 : (a + house - 1) % 12);
    attributes.kendra = [1, 4, 7, 10].includes(house);
    attributes.trikona = [1, 5, 9].includes(house);
    attributes.star = star.name
    attributes.pada = star.pada;
    attributes.starLord = star.ruler;
    attributes.padaLord = star.padaRulers[star.pada - 1];

    const starDetails = starAttributes[star.name];
    if (starDetails) {
        attributes.deity = starDetails.deity;
        attributes.symbol = starDetails.symbol;
        attributes.guna = starDetails.guna;
        attributes.animal = starDetails.animal;
        attributes.gender = starDetails.gender;
        attributes.starElement = starDetails.element;
    }

    return attributes;
}

export function formatDegrees(degrees: number) {
    const deg = Math.floor(degrees);
    const minFloat = (degrees - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = Math.round((minFloat - min) * 60);
    return [deg, min, sec].map(v => String(v).padStart(2,'0')).join(':');
}
