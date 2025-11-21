"use client";

import { useState } from 'react';
import { DashaPeriod } from '@/util/VimsottariDashaUtil';
import { calculateAlanLeoAnalysis } from '@/util/AlanLeoAnalysisUtil';
import { t as t1 } from '../translations';
import type { TranslationKey } from '../translations';
import { PLANETS } from '@/data/planetAttributes';
import './VimsottariDasha.css';

interface VimsottariDashaProps {
  dashaPeriods: DashaPeriod[];
}

const VimsottariDasha: React.FC<VimsottariDashaProps> = ({ dashaPeriods }) => {
  const [currentDashaIndex, setCurrentDashaIndex] = useState(0);

  if (!dashaPeriods || dashaPeriods.length === 0) {
    return null;
  }

  const t = (key: TranslationKey | string) => t1(key as TranslationKey);

  const handleNextDasha = () => {
    setCurrentDashaIndex((prevIndex) => (prevIndex + 1) % dashaPeriods.length);
  };

  const handlePrevDasha = () => {
    setCurrentDashaIndex((prevIndex) => (prevIndex - 1 + dashaPeriods.length) % dashaPeriods.length);
  };

  const currentDasha = dashaPeriods[currentDashaIndex];
  const alanLeoNumber = calculateAlanLeoAnalysis(currentDasha.planet);
  const planetInfo = PLANETS.find(p => p.name === currentDasha.planet);

  const dashaDurationYears = Math.round(((currentDasha.end.getTime() - currentDasha.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)) * 100) / 100;

  return (
    <div className="vimsottari-dasha-container bg-gray-900 text-white p-4 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <button onClick={handlePrevDasha} className="arrow-button">‹</button>
        <div className="flex items-center">
          {planetInfo && <div className="text-5xl mr-4">{planetInfo.icon}</div>}
          <div className="text-center">
            <h3 className="text-2xl font-bold">{t(currentDasha.planet)} Maha Dasha</h3>
            <p className="text-lg">{dashaDurationYears} Years</p>
            <p className={`text-2xl font-bold ${alanLeoNumber >= 0 ? 'text-green-500' : 'text-red-500'}`}>{alanLeoNumber}</p>
          </div>
        </div>
        <button onClick={handleNextDasha} className="arrow-button">›</button>
      </div>

      <div className="sub-dasha-strip">
        {currentDasha.subPeriods?.map((subPeriod, index) => {
          const subDashaDuration = (subPeriod.end.getTime() - subPeriod.start.getTime());
          const totalDashaDuration = (currentDasha.end.getTime() - currentDasha.start.getTime());
          const widthPercentage = (subDashaDuration / totalDashaDuration) * 100;
          const subPlanetInfo = PLANETS.find(p => p.name === subPeriod.planet);
          const subDashaYears = Math.round(((subPeriod.end.getTime() - subPeriod.start.getTime()) / (1000 * 60 * 60 * 24 * 365.25)) * 100) / 100;

          return (
            <div
              key={index}
              className="sub-dasha-segment group"
              style={{ width: `${widthPercentage}%` }}
            >
              <div className="sub-dasha-info">
                <span className="tooltip-text">
                  {subPeriod.start.toLocaleDateString()} - {subPeriod.end.toLocaleDateString()}
                </span>
                <p className="duration">{subDashaYears} yrs</p>
              </div>
              {subPlanetInfo && <div className="text-2xl">{subPlanetInfo.icon}</div>}
            </div>
          );
        })}
      </div>
      <div className="timeline">
        {currentDasha.subPeriods?.map((subPeriod, index) => {
          const subDashaDuration = (subPeriod.end.getTime() - subPeriod.start.getTime());
          const totalDashaDuration = (currentDasha.end.getTime() - currentDasha.start.getTime());
          const widthPercentage = (subDashaDuration / totalDashaDuration) * 100;

          return (
            <div key={index} style={{ width: `${widthPercentage}%` }} className="timeline-segment">
              <span>{subPeriod.start.getFullYear()}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VimsottariDasha;