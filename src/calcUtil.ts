import { starAttributes } from './data/starAttributes';

// Define the 27 Stars
// const stars = [
//     "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashirsha", "Ardra", 
//     "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni", 
//     "Hasta", "Chitra", "Swati", "Vishakha", "Anurada", "Jyeshtha", 
//     "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha", 
//     "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
// ];
const stars = Object.keys(starAttributes);

const STAR_SPAN_DEGREES = 13.333333333; // 13° 20'
const PADA_SPAN_DEGREES = 3.333333333;     // 3° 20'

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
    const starIndex = Math.floor(totalDegrees / STAR_SPAN_DEGREES);

    // Calculate the degree within the current Star
    const degreesWithinStar = totalDegrees % STAR_SPAN_DEGREES;

    // Calculate the Pada number (1 to 4)
    // The floor function gives the number of full padas completed (0, 1, 2, or 3), so add 1 to get 1-based index
    const pada = Math.floor(degreesWithinStar / PADA_SPAN_DEGREES) + 1;

    // Get the Star name
    // Use the index, but ensure it doesn't exceed the array bounds if longitude is exactly 360
    const star = stars[starIndex % stars.length];

    return { name: star, pada: pada, ...starAttributes[star as keyof typeof starAttributes] };
}