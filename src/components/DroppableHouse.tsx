"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { DraggablePlanet } from './DraggablePlanet';
import { t, TranslationKey } from '@/translations';
import { Planet, PlanetId } from '@/types';

interface DroppablePartProps {
  id: string;
  children?: React.ReactNode;
  isDroppable: boolean;
}

function DroppablePart({ id, children, isDroppable }: DroppablePartProps) {
  const { isOver, setNodeRef } = useDroppable({ id, disabled: !isDroppable });
  const style = {
    backgroundColor: isOver && isDroppable ? 'rgba(74, 222, 128, 0.2)' : 'transparent',
    minHeight: '30px',
  };

  return (
    <div ref={isDroppable ? setNodeRef : null} style={style} className="flex items-center justify-center">
      {children}
    </div>
  );
}

interface DroppableHouseProps {
  chartId: string;
  houseNumber: number | null;
  sign: { id: string, name: string; abbr: string, sno: number };
  planets: ({ id: PlanetId, name: string, abbr: string, retrograde: boolean, location: number } | null)[];
  toggleRetrograde: (planetId: string) => void;
  onRasiClick: (rasiName: string) => void;
  onHouseClick: (houseNumber: number) => void;
  onPlanetClick: (planet: Planet, rasiName: string, houseNumber: number, chartId: string) => void;
}

export function DroppableHouse({ chartId, houseNumber, sign, planets, toggleRetrograde, onRasiClick, onHouseClick, onPlanetClick }: DroppableHouseProps) {
  const houseId = `house-${sign.sno}`;
  const parts = Array.from({ length: 9 }, (_, i) => i + 1);
  const planetParts = [...planets]; // Copy of planets to iterate over

  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-0.5 bg-gray-600 border border-gray-500 rounded-sm">
      {parts.map(cell => {
        const partId = `${houseId}-part-${cell}-${chartId}`;
        let content = null;

        if (cell === 1) {
          content = <span className="text-xs font-bold text-blue-300 cursor-pointer" onClick={() => onRasiClick(sign.id)}>{t(sign.abbr as TranslationKey)}</span>;
        } else if (cell === 3) {
          content = <span className="text-xs text-gray-400 cursor-pointer" onClick={() => houseNumber !== null && onHouseClick(houseNumber)}>{houseNumber !== null ? `${houseNumber}` : ''}</span>;
        } else {
          const planet = planetParts[cell - 1];
          if (planet) {
            content = <DraggablePlanet planet={planet} chartId={chartId} styling={false} retrogradeState={planet.retrograde} toggleRetrograde={toggleRetrograde} onPlanetClick={() => onPlanetClick(planet, sign.id, houseNumber || 0, chartId)}></DraggablePlanet>;
          }
        }
        return (
          <DroppablePart key={partId} id={partId} isDroppable={content === null}>
            {content}
          </DroppablePart>
        );
      })}
    </div>
  );
}
