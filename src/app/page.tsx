"use client";

import React, { useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { DraggablePlanet } from '../components/DraggablePlanet';
import { DroppableHouse } from '../components/DroppableHouse';

const initialPlanets = [
  { id: 'lagna', name: 'Lagna', abbr: 'La' },
  { id: 'sun', name: 'Sun', abbr: 'Su' },
  { id: 'moon', name: 'Moon', abbr: 'Mo' },
  { id: 'mars', name: 'Mars', abbr: 'Ma' },
  { id: 'mercury', name: 'Mercury', abbr: 'Me' },
  { id: 'jupiter', name: 'Jupiter', abbr: 'Ju' },
  { id: 'venus', name: 'Venus', abbr: 'Ve' },
  { id: 'saturn', name: 'Saturn', abbr: 'Sa' },
  { id: 'rahu', name: 'Rahu', abbr: 'Ra' },
  { id: 'ketu', name: 'Ketu', abbr: 'Ke' },
];

const ASTRO_SIGNS = [
  { id: 'aries', name: 'Aries', abbr: 'Ar', sno: 1 },
  { id: 'taurus', name: 'Taurus', abbr: 'Ta', sno: 2 },
  { id: 'gemini', name: 'Gemini', abbr: 'Ge', sno: 3 },
  { id: 'cancer', name: 'Cancer', abbr: 'Ca', sno: 4 },
  { id: 'leo', name: 'Leo', abbr: 'Le', sno: 5 },
  { id: 'virgo', name: 'Virgo', abbr: 'Vi', sno: 6 },
  { id: 'libra', name: 'Libra', abbr: 'Li', sno: 7 },
  { id: 'scorpio', name: 'Scorpio', abbr: 'Sc', sno: 8 },
  { id: 'sagittarius', name: 'Sagittarius', abbr: 'Sa', sno: 9 },
  { id: 'capricorn', name: 'Capricorn', abbr: 'Cp', sno: 10 },
  { id: 'aquarius', name: 'Aquarius', abbr: 'Aq', sno: 11 },
  { id: 'pisces', name: 'Pisces', abbr: 'Pi', sno: 12 },
];

export default function Home() {
  const [houseContents, setHouseContents] = useState<{ [key: number]: (string | null)[] }>({});
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English');
  const [chartView, setChartView] = useState<'signs' | 'houses'>('houses');
  const [lagnaHouse, setLagnaHouse] = useState<number | null>(null);

  const resetChart = () => {
    setHouseContents({});
    setLagnaHouse(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active.id.toString();

    if (activeId === 'lagna') {
      if (over && over.id.toString().startsWith('house-')) {
        const [_, house, part] = over.id.toString().split('-');
        setLagnaHouse(parseInt(house, 10) + 1);
      } else {
        setLagnaHouse(null);
      }
      return;
    }

    // For planets
    setHouseContents(prevContents => {
      const newContents = { ...prevContents };

      // Remove planet from its previous position
      for (const houseKey in newContents) {
        newContents[houseKey] = newContents[houseKey].map(p => (p === activeId ? null : p));
      }

      // If dropped on a valid droppable, place it there
      if (over && over.id.toString().startsWith('house-')) {
        const [_1, house, _2, part] = over.id.toString().split('-');
        const houseIndex = parseInt(house, 10) + 1;
        const partIndex = parseInt(part, 10) - 1;

        if (!newContents[houseIndex]) {
          newContents[houseIndex] = Array(9).fill(null);
        }

        // Place planet in the new part, only if the part is empty
        if (newContents[houseIndex][partIndex] === null) {
          if (activeId === 'lagna') {
            newContents[houseIndex][1] = activeId;
          } else {
            newContents[houseIndex][partIndex] = activeId;
          }
        }
      }
      
      return newContents;
    });
  };

  const getPlanet = (id: string) => initialPlanets.find(p => p.id === id);
  const getPlanetName = (id: string) => getPlanet(id)?.name || id;
  const getPlanetAbbr = (id: string) => getPlanet(id)?.abbr || '';

  const generatePrompt = () => {
    // ... (prompt generation logic can be updated later)
  };

  const languages = ['English', 'Telugu', 'Hindi', 'Tamil', 'Kannada', 'Malayalam'];
  const allPlanetsInHouses = Object.values(houseContents).flat();
  const availablePlanets = initialPlanets.filter(p => !allPlanetsInHouses.includes(p.id));

  const getDisplayHouseNumber = (gridPosition: number) => {
    if (lagnaHouse === null) return null;
    return ((gridPosition - lagnaHouse + 12) % 12) + 1;
  };

  const renderHouse = (gridPosition: number) => {
    const displayHouseNumber = getDisplayHouseNumber(gridPosition);
    const sign = ASTRO_SIGNS[(gridPosition - 2 + 12) % 12];
    const planets = houseContents[gridPosition] || [];
    const isLagna = lagnaHouse === gridPosition;

    return (
      <DroppableHouse
        houseNumber={displayHouseNumber}
        sign={sign}
        planets={planets as string[]}
        isLagna={isLagna}
        getPlanetAbbr={getPlanetAbbr}
      />
    );
  };

  const houseGrid = [
    { pos: 1, style: "col-start-1 row-start-1" }, { pos: 2, style: "col-start-2 row-start-1" }, { pos: 3, style: "col-start-3 row-start-1" }, { pos: 4, style: "col-start-4 row-start-1" },
    { pos: 12, style: "col-start-1 row-start-2" }, { pos: 5, style: "col-start-4 row-start-2" },
    { pos: 11, style: "col-start-1 row-start-3" }, { pos: 6, style: "col-start-4 row-start-3" },
    { pos: 10, style: "col-start-1 row-start-4" }, { pos: 9, style: "col-start-2 row-start-4" }, { pos: 8, style: "col-start-3 row-start-4" }, { pos: 7, style: "col-start-4 row-start-4" },
  ];

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="min-h-screen flex flex-col">
        <header className="bg-gray-800 text-white p-4 shadow-md">
          <h1 className="text-2xl font-bold text-center">Astrology Playground</h1>
        </header>
        <main className="flex flex-1 p-4">
          <aside className="w-1/6 bg-gray-800 p-4 rounded-lg shadow-inner mr-4">
            <h2 className="text-xl font-semibold mb-4">Planets</h2>
            <div className="space-y-2">
              {availablePlanets.map(planet => (
                <DraggablePlanet key={planet.id} id={planet.id}>
                  {planet.name}
                </DraggablePlanet>
              ))}
            </div>
          </aside>
          <section className="flex-1 bg-gray-800 p-4 rounded-lg shadow-inner">
            <div className="flex justify-between items-center mb-4">
              <button onClick={resetChart} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">Reset</button>
              <div className="flex space-x-2">
                <button onClick={() => setChartView('signs')} className={`py-2 px-4 rounded ${chartView === 'signs' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>Signs</button>
                <button onClick={() => setChartView('houses')} className={`py-2 px-4 rounded ${chartView === 'houses' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>Houses</button>
              </div>
              <div className="flex space-x-2">
                {languages.map(lang => (<button key={lang} onClick={() => setSelectedLanguage(lang)} className={`py-2 px-3 rounded text-sm ${selectedLanguage === lang ? 'bg-green-600' : 'bg-gray-600 hover:bg-gray-700'} text-white`}>{lang}</button>))}
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-4 text-center">Birth Chart</h2>
            <div className="w-full max-w-sm mx-auto">
              <div className="grid grid-cols-4 grid-rows-4 aspect-square">
                {houseGrid.map(h => (
                  <div key={h.pos} className={h.style}>{renderHouse(h.pos)}</div>
                ))}
                <div className="col-start-2 row-start-2 col-span-2 row-span-2 bg-gray-700 flex items-center justify-center rounded">
                  
                </div>
              </div>
            </div>
          </section>
        </main>
        <footer className="bg-gray-800 p-4 shadow-md mt-4">
        </footer>
      </div>
    </DndContext>
  );
}

