"use client";

import { useState, useEffect } from 'react';
import { DashaPeriod } from '@/util/VimsottariDashaUtil';
import { calculateAlanLeoAnalysis } from '@/util/AlanLeoAnalysisUtil';
import { t as t1 } from '../translations';
import type { TranslationKey } from '../translations';
import { PLANETS } from '@/data/planetAttributes';
import './VimsottariDasha.css';

interface VimsottariDashaProps {
  dashaPeriods: DashaPeriod[];
  birthDate: Date;
}

const now = new Date();

const VimsottariDasha: React.FC<VimsottariDashaProps> = ({ dashaPeriods, birthDate }) => {
  const [currentDashaIndex, setCurrentDashaIndex] = useState(0);
  const [currentSubDashaPlanet, setCurrentSubDashaPlanet] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    let foundMahaDashaIndex = 0;
    let foundSubDashaPlanet: string | null = null;

    for (let i = 0; i < dashaPeriods.length; i++) {
      const dasha = dashaPeriods[i];
      if (now >= dasha.start && now <= dasha.end) {
        foundMahaDashaIndex = i;
        // Find current sub-dasha within this maha dasha
        if (dasha.subPeriods) {
          for (const subDasha of dasha.subPeriods) {
            if (now >= subDasha.start && now <= subDasha.end) {
              foundSubDashaPlanet = subDasha.planet;
              break;
            }
          }
        }
        break;
      }
    }

    setCurrentDashaIndex(foundMahaDashaIndex);
    setCurrentSubDashaPlanet(foundSubDashaPlanet);
  }, [dashaPeriods]);

  if (!dashaPeriods || dashaPeriods.length === 0) {
    return null;
  }

  const t = (key: TranslationKey | string) => t1(key as TranslationKey);

  const handleNextDasha = () => {
    setCurrentDashaIndex((prevIndex) => (prevIndex + 1) % dashaPeriods.length);
    setCurrentSubDashaPlanet(null); // Reset sub-dasha highlight when changing maha dasha
  };

  const handlePrevDasha = () => {
    setCurrentDashaIndex((prevIndex) => (prevIndex - 1 + dashaPeriods.length) % dashaPeriods.length);
    setCurrentSubDashaPlanet(null); // Reset sub-dasha highlight when changing maha dasha
  };

  const currentDasha = dashaPeriods[currentDashaIndex];
  const { analysis1, analysis2 } = calculateAlanLeoAnalysis();
  const planetInfo = PLANETS.find(p => p.name === currentDasha.planet);
  const dashaDurationYears = Math.round(((currentDasha.end.getTime() - currentDasha.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)) * 100) / 100;

  return (
    <div className="vimsottari-dasha-container bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 mt-8">
      <div className="flex items-center justify-between mb-4">
        <button onClick={handlePrevDasha} className="arrow-button">‹</button>
        <div className="flex items-center">
          {planetInfo && <div className="text-5xl mr-4">{planetInfo.icon}</div>}
          <div className="text-center">
            <h3 className="text-2xl font-bold">{t(currentDasha.planet)} {t('Maha Dasha')} - {dashaDurationYears} {t('Yrs')} <span className='text-sm'>({currentDashaIndex + 1} / {dashaPeriods.length})</span></h3>
            <div className="flex justify-center">
              <p className={`text-2xl font-bold ${analysis1 >= 0 ? 'text-green-400' : 'text-red-400'}`}>{analysis1}</p>
              <p className="text-2xl font-bold mx-2">|</p>
              <p className={`text-2xl font-bold ${analysis2 >= 0 ? 'text-green-400' : 'text-red-400'}`}>{analysis2}</p>
            </div>
          </div>
        </div>
        <button onClick={handleNextDasha} className="arrow-button">›</button>
      </div>

      <div className="sub-dasha-strip mb-4 bg-gray-700">
        {currentDasha.subPeriods?.map((subPeriod, index) => {
          const subDashaDuration = (subPeriod.end.getTime() - subPeriod.start.getTime());
          const totalDashaDuration = (currentDasha.end.getTime() - currentDasha.start.getTime());
          const widthPercentage = (subDashaDuration / totalDashaDuration) * 100;
          const subPlanetInfo = PLANETS.find(p => p.name === subPeriod.planet);
          const subDashaYears = Math.round(((subPeriod.end.getTime() - subPeriod.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)) * 100) / 100;
          const { analysis1: subAnalysis1, analysis2: subAnalysis2 } = calculateAlanLeoAnalysis();
          const isCurrentSubDasha = subPeriod.planet === currentSubDashaPlanet && 
                                    now >= subPeriod.start && now <= subPeriod.end && 
                                    dashaPeriods[currentDashaIndex].planet === currentDasha.planet;

          return (
            <div
              key={index}
              className={`sub-dasha-segment group ${isCurrentSubDasha ? 'current-dasha' : ''}`}
              style={{ width: `${widthPercentage}%` }}
            >
              <div className="flex items-center">
                {subPlanetInfo && <div className="text-xl">{subPlanetInfo.icon}</div>}
                <p className="planet-name ml-1">{t(subPeriod.planet)}</p>
              </div>
              <div className="alan-leo-numbers">
                <span className={subAnalysis1 >= 0 ? 'text-green-400' : 'text-red-400'}>{Math.abs(subAnalysis1)}</span>
                <span className="mx-1">|</span>
                <span className={subAnalysis2 >= 0 ? 'text-green-400' : 'text-red-400'}>{Math.abs(subAnalysis2)}</span>
              </div>
              <div className="sub-dasha-dates">
                {subPeriod.start.toLocaleDateString()} - {subPeriod.end.toLocaleDateString()}
              </div>
              <p className="duration">{subDashaYears} {t('yrs')}</p>
              
            </div>
          );
        })}
        
      </div>
      <div className="timeline border-t border-gray-700 pt-1">
        {currentDasha.subPeriods?.map((subPeriod, index) => {
          const subDashaDuration = (subPeriod.end.getTime() - subPeriod.start.getTime());
          const totalDashaDuration = (currentDasha.end.getTime() - currentDasha.start.getTime());
          const widthPercentage = (subDashaDuration / totalDashaDuration) * 100;
          const age = Math.floor((subPeriod.start.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25));

          return (
            <div key={index} style={{ width: `${widthPercentage}%` }} className="timeline-segment">
              <span>{subPeriod.start.getFullYear()} ({age})</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VimsottariDasha;