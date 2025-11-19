"use client";

import { useState, useId } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { t, TranslationKey } from '@/translations';

interface DraggablePlanetProps {
  planet: { id: string; name: string; abbr: string; canRetrograde?: boolean, location: number };
  chartId: string;
  retrogradeState: boolean;
  toggleRetrograde: (planetId: string) => void;
  styling?: boolean;
  onPlanetClick?: (planetId: string) => void;
}

export function DraggablePlanet({ planet, chartId, toggleRetrograde, retrogradeState, onPlanetClick, styling = true }: DraggablePlanetProps) {
  const [location, setLocation] = useState(0.0);
  const id = useId();
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: id,
    data: { planetId: planet.id, location, chartId },
  });
  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  return (<div className={"" + (styling ? "bg-gray-700 rounded w-100 flex justify-between" : "")}>
    <div className='flex'>
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className={"cursor-grab w-max " + (styling ? " bg-gray-700 p-2 rounded" : "")}
        title={planet.location ? ` ${planet.location.toFixed(2)}°` : ""}
      >
        {styling ? planet.name : (
          <span className="text-xs" onMouseDown={() => onPlanetClick && onPlanetClick(planet.id)}>
            {t(planet.abbr as TranslationKey)}{(retrogradeState ? <span className='text-red-400 text-base'>*</span> : "")}
          </span>
        )}
      </div>
      {styling && planet.canRetrograde && (
        <button
          onClick={() => toggleRetrograde(planet.id)}
          className={`ml-2 my-2 px-1 rounded text-xs text-white ${retrogradeState ? 'bg-red-600' : 'bg-gray-600 hover:bg-gray-700'}`}
        >
          Re
        </button>
      )}</div>

    {styling && (
      <div className='flex relative'>
        <span className='absolute px-10 py-1 z-1'>&deg;</span>
        <input type="number" className="ml-2 w-12 rounded text-xs text-white z-2 text-right" value={location} onChange={(e) => setLocation(parseFloat(e.target.value))} placeholder="0.0" min={0} max={60} pattern='[0-6][0-9].[0-9]{1,3}' />
      </div>
    )}
  </div>
  );
}
