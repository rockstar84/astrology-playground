"use client";

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

interface DraggablePlanetProps {
  planet: { id: string; name: string; abbr: string; canRetrograde?: boolean };
  retrogradeState: boolean;
  toggleRetrograde: (planetId: string) => void;
  styling?: boolean;
}

export function DraggablePlanet({ planet, toggleRetrograde, retrogradeState, styling = true }: DraggablePlanetProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: planet.id,
  });
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (<div className={"" + (styling ? "bg-gray-700 rounded w-100 flex" : "")}>
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={"cursor-grab touch-action-none w-max " + (styling ? " bg-gray-700 p-2 rounded" : "")}
    >
      {styling ? planet.name : (<span className="text-xs">{planet.abbr}{(retrogradeState ? <sup className='bg-red-400'>Re</sup> : "")}</span>)}
    </div>
    {styling && planet.canRetrograde && (
      <button
        onClick={() => toggleRetrograde(planet.id)}
        className={`ml-2 my-2 px-1 rounded text-xs text-white ${retrogradeState ? 'bg-red-600' : 'bg-gray-600 hover:bg-gray-700'}`}
      >
        Re
      </button>
    )}
  </div>
  );
}
