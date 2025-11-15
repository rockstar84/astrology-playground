"use client";

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

interface DraggablePlanetProps {
  id: string;
  styling?: boolean;
  children: React.ReactNode;
}

export function DraggablePlanet({ id, styling=true, children }: DraggablePlanetProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: id,
  });
  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (<div className={"" + (styling ? "bg-gray-700 rounded" : "")}>
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={"cursor-grab touch-action-none w-max" + (styling ? " bg-gray-700 p-2 rounded" : "")}
    >
      {children}
    </div></div>
  );
}
