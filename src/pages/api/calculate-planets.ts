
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
    swisseph.swe_set_ephe_path('public/ephe1');
    swisseph.swe_set_sid_mode(swisseph.SE_SIDM_LAHIRI, 0, 0);

    console.log(`Calculating planet positions for JD: ${julianDay}, Latitude: ${latitude}, Longitude: ${longitude}`);

    const planetPositions: PlanetNatalPosition[] = [];
    const lagna = swisseph.swe_houses_ex(julianDay, swisseph.SEFLG_SIDEREAL, latitude, longitude, 'P').ascendant;
    if (lagna.error) {
      throw new Error('Error calculating Lagna: ' + lagna.error);
    }
    planetPositions.push({ id: 'lagna', longitude: lagna, isRetro: false });

    PLANETS_TO_CALCULATE.forEach(planet => {
      const { longitude, longitudeSpeed, ..._ } = swisseph.swe_calc_ut(julianDay, planet.seId, swisseph.SEFLG_SPEED | swisseph.SEFLG_SIDEREAL);
      planetPositions.push({ id: planet.id, longitude, isRetro: longitudeSpeed < 0 });
      if (planet.id === 'rahu') {
        // For Ketu, it's 180 degrees opposite to Rahu
        planetPositions.push({ id: 'ketu', longitude: (longitude + 180) % 360, isRetro: true});
      }
    });

    console.log(planetPositions);
    res.status(200).json(planetPositions);
  } catch (e: any) {
    res.status(500).json({ error: 'Error calculating planet positions: ' + e.message });
  }
}

function getPlanet(date: Date, planet: number): any {
  const julianDate = toJulianUTCDate(date);
  const flags = swisseph.SEFLG_SPEED;
  const planetData = swisseph.swe_calc_ut(julianDate, planet, flags);
  return planetData;
}

function toJulianUTCDate(date: Date) {
  const julianDay = swisseph.swe_utc_to_jd(
    date.getUTCFullYear(),
    date.getUTCMonth() + 1,
    date.getUTCDate(),
    date.getUTCHours(),
    date.getUTCMinutes(),
    0,
    swisseph.SE_GREG_CAL
  );

  let jdUT: any;
  if ('julianDayUT' in julianDay) {
    jdUT = julianDay.julianDayUT;
  } else if ('error' in julianDay) {
    // Handle the error case
    jdUT = julianDay.error;
  }
  return jdUT;
}

function toGregorianUTCDate(julianDate: number): any {
  return swisseph.swe_jdut1_to_utc(julianDate, swisseph.SE_GREG_CAL);
}