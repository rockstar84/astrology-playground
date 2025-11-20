import React from 'react';
import { DroppableHouse } from './DroppableHouse';
import { SIGNS } from '@/data/rasiAttributes';
import { Planet } from '@/types';

const HOUSE_GRID = [
    { pos: 1, style: "col-start-1 row-start-1" }, { pos: 2, style: "col-start-2 row-start-1" }, { pos: 3, style: "col-start-3 row-start-1" }, { pos: 4, style: "col-start-4 row-start-1" },
    { pos: 12, style: "col-start-1 row-start-2" }, { pos: 5, style: "col-start-4 row-start-2" },
    { pos: 11, style: "col-start-1 row-start-3" }, { pos: 6, style: "col-start-4 row-start-3" },
    { pos: 10, style: "col-start-1 row-start-4" }, { pos: 9, style: "col-start-2 row-start-4" }, { pos: 8, style: "col-start-3 row-start-4" }, { pos: 7, style: "col-start-4 row-start-4" },
];

interface SouthernChartProps {
  id: string;
  lagnaHouse: number | null;
  houseContents: { [key: number]: (Planet | null)[] };
  toggleRetrograde: (planetId: string) => void;
  handleRasiClick: (id: string) => void;
  handleHouseClick: (houseNumber: number) => void;
  handlePlanetClick: (planet: Planet, signId: string, houseNumber: number, chartId: string) => void;
  chartData?: {
    name: string;
    date: string;
    time: string;
    location: string;
  };
}

const SouthernChart: React.FC<SouthernChartProps> = ({
  id,
  lagnaHouse,
  houseContents,
  toggleRetrograde,
  handleRasiClick,
  handleHouseClick,
  handlePlanetClick,
  chartData,
}) => {

  const getHouseNumber = (gridPosition: number) => {
    return (lagnaHouse === null) ? lagnaHouse : ((gridPosition - lagnaHouse + 12) % 12) + 1;
  };

  const renderHouse = (gridPosition: number) => {
    const displayHouseNumber = getHouseNumber(gridPosition);
    const sign = SIGNS[(gridPosition - 2 + 12) % 12];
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
        {chartData && (
          <>
            <div>{chartData.name}</div> 
            <div>{chartData.date}</div>
            <div>{chartData.time}</div>
            <div>{chartData.location}</div>
          </>
        )}
      </div>
    </div>
  );
};

export default SouthernChart;