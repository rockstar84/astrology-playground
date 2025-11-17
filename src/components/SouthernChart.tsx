import React, { useId } from 'react';
import { DroppableHouse } from './DroppableHouse';
import { Planet } from '../app/page';
import { ASTRO_SIGNS, HOUSE_GRID } from '@/constants';

interface SouthernChartProps {
  id: string;
  lagnaHouse: number | null;
  houseContents: { [key: number]: (Planet | null)[] };
  toggleRetrograde: (planetId: string) => void;
  handleRasiClick: (id: string) => void;
  handleHouseClick: (houseNumber: number) => void;
  handlePlanetClick: (planet: Planet, signId: string, houseNumber: number, chartId: string) => void;
}

const SouthernChart: React.FC<SouthernChartProps> = ({
  id,
  lagnaHouse,
  houseContents,
  toggleRetrograde,
  handleRasiClick,
  handleHouseClick,
  handlePlanetClick,
}) => {

  const getHouseNumber = (gridPosition: number) => {
    return (lagnaHouse === null) ? lagnaHouse : ((gridPosition - lagnaHouse + 12) % 12) + 1;
  };

  const renderHouse = (gridPosition: number) => {
    const displayHouseNumber = getHouseNumber(gridPosition);
    const sign = ASTRO_SIGNS[(gridPosition - 2 + 12) % 12];
    const planets = houseContents[gridPosition] || [];

    return (
      <DroppableHouse
        chartId={id}
        houseNumber={displayHouseNumber}
        sign={{ ...sign }}
        planets={planets}
        toggleRetrograde={toggleRetrograde}
        onRasiClick={handleRasiClick}
        onHouseClick={handleHouseClick}
        onPlanetClick={handlePlanetClick}
      />
    );
  };

  return (
    <div className="grid grid-cols-4 grid-rows-4">
      {HOUSE_GRID.map(h => (
        <div key={h.pos} className={h.style}>{renderHouse(h.pos)}</div>
      ))}
      <div className="col-start-2 row-start-2 col-span-2 row-span-2 bg-gray-700 flex flex-col items-center justify-center rounded">
        <div>11/11/2025 21:27:00</div>
        <div>IST(5.5) DST: No</div>
        <div>Lat: 17:28N Log: 78:20E</div>
      </div>
    </div>
  );
};

export default SouthernChart;