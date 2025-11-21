import { getStarAndPada } from './calcUtil';
import { PlanetNatalPosition } from '@/types';

const DASHA_ORDER = [
  { planet: 'Ketu', duration: 7 },
  { planet: 'Venus', duration: 20 },
  { planet: 'Sun', duration: 6 },
  { planet: 'Moon', duration: 10 },
  { planet: 'Mars', duration: 7 },
  { planet: 'Rahu', duration: 18 },
  { planet: 'Jupiter', duration: 16 },
  { planet: 'Saturn', duration: 19 },
  { planet: 'Mercury', duration: 17 },
];

const NAKSHATRA_SPAN = 13.3333333333; // 13 degrees 20 minutes

export interface DashaPeriod {
  planet: string;
  start: Date;
  end: Date;
  subPeriods?: DashaPeriod[];
}

export function calculateVimsottariDasha(moonPosition: PlanetNatalPosition, birthDate: Date): DashaPeriod[] {
  const moonLongitude = moonPosition.longitude;
  const starInfo = getStarAndPada(moonLongitude);
  const dashaLord = starInfo.ruler;

  const dashaLordIndex = DASHA_ORDER.findIndex(d => d.planet === dashaLord);
  if (dashaLordIndex === -1) {
    throw new Error(`Dasha lord ${dashaLord} not found in DASHA_ORDER`);
  }

  const traversedLongitudeInNakshatra = moonLongitude % NAKSHATRA_SPAN;
  const remainingLongitudeInNakshatra = NAKSHATRA_SPAN - traversedLongitudeInNakshatra;
  const remainingPercentage = remainingLongitudeInNakshatra / NAKSHATRA_SPAN;

  const firstDashaDuration = DASHA_ORDER[dashaLordIndex].duration;
  const remainingDashaDurationYears = firstDashaDuration * remainingPercentage;
  const remainingDashaDurationDays = remainingDashaDurationYears * 365.25; // Using 365.25 for better accuracy

  const dashaPeriods: DashaPeriod[] = [];
  let currentDashaStartDate = new Date(birthDate);

  // First Dasha
  const firstDashaEndDate = new Date(currentDashaStartDate);
  firstDashaEndDate.setDate(firstDashaEndDate.getDate() + remainingDashaDurationDays);
  dashaPeriods.push({
    planet: DASHA_ORDER[dashaLordIndex].planet,
    start: currentDashaStartDate,
    end: firstDashaEndDate,
  });

  currentDashaStartDate = new Date(firstDashaEndDate);

  // Subsequent Dashas
  for (let i = 1; i < DASHA_ORDER.length; i++) {
    const nextDashaIndex = (dashaLordIndex + i) % DASHA_ORDER.length;
    const nextDasha = DASHA_ORDER[nextDashaIndex];
    const nextDashaDurationYears = nextDasha.duration;
    
    const nextDashaEndDate = new Date(currentDashaStartDate);
    nextDashaEndDate.setFullYear(nextDashaEndDate.getFullYear() + nextDashaDurationYears);

    dashaPeriods.push({
      planet: nextDasha.planet,
      start: currentDashaStartDate,
      end: nextDashaEndDate,
    });
    currentDashaStartDate = new Date(nextDashaEndDate);
  }

  // Calculate sub-periods (Bhuktis)
  dashaPeriods.forEach(majorPeriod => {
    majorPeriod.subPeriods = [];
    let subPeriodStartDate = new Date(majorPeriod.start);
    const majorPeriodDurationYears = (majorPeriod.end.getTime() - majorPeriod.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    const majorLord = majorPeriod.planet;
    const majorLordIndex = DASHA_ORDER.findIndex(d => d.planet === majorLord);

    for (let i = 0; i < DASHA_ORDER.length; i++) {
        const subLordIndex = (majorLordIndex + i) % DASHA_ORDER.length;
        const subLord = DASHA_ORDER[subLordIndex];
        const subPeriodDurationMs = (majorPeriod.end.getTime() - majorPeriod.start.getTime()) * (subLord.duration / 120);
        const subPeriodEndDate = new Date(subPeriodStartDate.getTime() + subPeriodDurationMs);

        majorPeriod.subPeriods.push({
            planet: subLord.planet,
            start: subPeriodStartDate,
            end: subPeriodEndDate
        });

        subPeriodStartDate = new Date(subPeriodEndDate);
    }
  });


  return dashaPeriods;
}
