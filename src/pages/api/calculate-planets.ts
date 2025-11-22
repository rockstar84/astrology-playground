import type { NextApiRequest, NextApiResponse } from 'next';
import swisseph from 'swisseph-v2';
import { PlanetNatalPosition, PlanetId } from '../../types';

const PLANETS_TO_CALCULATE: { id: PlanetId, seId: number }[] = [
  { id: 'sun', seId: swisseph.SE_SUN },
  { id: 'moon', seId: swisseph.SE_MOON },
  { id: 'mercury', seId: swisseph.SE_MERCURY },
  { id: 'venus', seId: swisseph.SE_VENUS },
  { id: 'mars', seId: swisseph.SE_MARS },
  { id: 'jupiter', seId: swisseph.SE_JUPITER },
  { id: 'saturn', seId: swisseph.SE_SATURN },
  { id: 'rahu', seId: swisseph.SE_MEAN_NODE },
];

const COMBUST_DEGS: { [key in PlanetId]?: number } = {
      mercury: 14,
      venus: 10,
      mars: 17,
      jupiter: 11,
      saturn: 15,
    };

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<PlanetNatalPosition[] | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { birthDate, latitude, longitude } = req.body;

  if (!birthDate || latitude === undefined || latitude === null || longitude === undefined || longitude === null) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    const date = new Date(birthDate);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const hour = date.getUTCHours();
    const minute = date.getUTCMinutes();
    const second = date.getUTCSeconds();
    console.log(`Received request for birthDate: ${birthDate}, local dob: ${date.toLocaleDateString()}-${date.toLocaleTimeString()}, Latitude: ${latitude}, Longitude: ${longitude}`);
    const julianDay = swisseph.swe_julday(year, month, day, hour + minute / 60 + second / 3600, swisseph.SE_GREG_CAL);

    /*
      SEPL stands for Swiss Ephemeris Planetary Files.
      These files contain pre-calculated planetary positions for different time periods, which the Swiss Ephemeris library uses to compute accurate planetary data.

      Here are the different SEPL files and their corresponding time ranges:
      File Name	Covers Years	Description
      sepl_18.se1	1800–2399	Most commonly used for modern dates
      sepl_12.se1	1200–1799	For historical calculations
      sepl_06.se1	600–1199	For medieval periods
      sepl_00.se1	0–599	For ancient periods
      sepl_-06.se1	-600–-1	For BCE dates
      sepl_-12.se1	-1200–-601	Older BCE dates

      SEMO stands for SE (Swiss Ephemeris) + MO (Moon Osculating).
      These files store osculating lunar apogee and perigee data, which are essential for precise lunar position calculations in astrology.
    */
    swisseph.swe_set_ephe_path('public/ephe');
    swisseph.swe_set_sid_mode(swisseph.SE_SIDM_LAHIRI, 0, 0);

    console.log(`Calculating planet positions for JD: ${julianDay}, Latitude: ${latitude}, Longitude: ${longitude}`);

    const planetPositions: PlanetNatalPosition[] = [];
    // @ts-expect-error: swisseph typing issue
    const lagna = swisseph.swe_houses_ex(julianDay, swisseph.SEFLG_SIDEREAL, latitude, longitude, 'P').ascendant;
    if (lagna.error) {
      throw new Error('Error calculating Lagna: ' + lagna.error);
    }
    planetPositions.push({ id: 'lagna', longitude: lagna, retrograde: false, combust: false });
    let sunLongitude;

    PLANETS_TO_CALCULATE.forEach(planet => {
      // @ts-expect-error: swisseph typing issue
      const { longitude, longitudeSpeed } = swisseph.swe_calc_ut(julianDay, planet.seId, swisseph.SEFLG_SPEED | swisseph.SEFLG_SIDEREAL);
      const plntPos = { id: planet.id, longitude, retrograde: longitudeSpeed < 0, combust: false };
      if (planet.id === 'sun') {
        sunLongitude = longitude;
      }
      if (planet.id === 'rahu') {
        // For Ketu, it's 180 degrees opposite to Rahu
        planetPositions.push({ id: 'ketu', longitude: (longitude + 180) % 360, retrograde: true, combust: false });
      }
      // if planet is one of cumbustible planets, calculate combust status
      if (COMBUST_DEGS[planet.id]) {
        plntPos.combust = isCombust(planet.id, longitude, sunLongitude!);
      }
      planetPositions.push(plntPos);
    });

    console.table(planetPositions);
    res.status(200).json(planetPositions);
  } catch (e: any) {
    res.status(500).json({ error: 'Error calculating planet positions: ' + e.message });
  }
}

const isCombust = (planetid: PlanetId, planetLongitude: number, sunLongitude: number): boolean => {
  const orb = COMBUST_DEGS[planetid];
  if (!orb) {
    return false;
  }
  const diff = Math.abs(planetLongitude - sunLongitude);
  const distance = Math.min(diff, 360 - diff);
  return distance <= orb;
};