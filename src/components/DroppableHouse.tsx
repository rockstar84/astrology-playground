"use client";

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { DraggablePlanet } from './DraggablePlanet';

interface DroppablePartProps {
  id: string;
  children?: React.ReactNode;
  isDroppable: boolean;
}

function DroppablePart({ id, children, isDroppable }: DroppablePartProps) {
  const { isOver, setNodeRef } = useDroppable({ id, disabled: !isDroppable });
  const style = {
    backgroundColor: isOver && isDroppable ? 'rgba(74, 222, 128, 0.2)' : 'transparent',
    //border: '1px solid rgba(255, 255, 255, 0.1)',
    minHeight: '30px',
  };

  return (
    <div ref={isDroppable ? setNodeRef : null} style={style} className="flex items-center justify-center">
      {children}
    </div>
  );
}

interface DroppableHouseProps {
  houseNumber: number | null;
  sign: { id: string, name: string; abbr: string, sno: number };
  planets: ({ id: string, name: string, abbr: string, retrograde: boolean } | null)[];
  isLagna: boolean;
  toggleRetrograde: (planetId: string) => void;
  t: (key: any) => string;
  onRasiClick: (rasiName: string) => void;
}

export function DroppableHouse({ houseNumber, sign, planets, isLagna, toggleRetrograde, t, onRasiClick }: DroppableHouseProps) {
const houseId = `house-${sign.sno}`;
  const parts = Array.from({ length: 9 }, (_, i) => i + 1);
  const planetParts = [...planets]; // Copy of planets to iterate over

  return (
    <div className="grid grid-cols-3 grid-rows-3 gap-0.5 bg-gray-600 border border-gray-500 rounded-sm">
      {parts.map(partNumber => {
        const partId = `${houseId}-part-${partNumber}`;
        let content = null;

        if (partNumber === 1) {
          content = <span className="text-xs font-bold text-blue-300 cursor-pointer" onClick={() => onRasiClick(sign.id)}>{sign.abbr}</span>;
        } else if (partNumber === 2 && isLagna) {
          content = <span className="text-red-400">{t('La')}</span>;
        } else if (partNumber === 3) {
          content = <span className="text-xs text-gray-400">{houseNumber !== null ? `${houseNumber}` : ''}</span>;
        } else {
          const planet = planetParts[partNumber-1];
          if (planet) {
            content = (
              <DraggablePlanet planet={planet} styling={false} retrogradeState={planet.retrograde} toggleRetrograde={toggleRetrograde}></DraggablePlanet>
            );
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
