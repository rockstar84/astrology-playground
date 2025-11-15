"use client";

import React, { useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { DraggablePlanet } from '../components/DraggablePlanet';
import { DroppableHouse } from '../components/DroppableHouse';
import { translations } from '../translations';
import { LanguageDropdown } from '../components/LanguageDropdown';

type TranslationKeys = keyof (typeof translations)['English'];

export default function Home() {
  const [houseContents, setHouseContents] = useState<{ [key: number]: ({ id: string, name: string, abbr: string, retrograde: boolean } | null)[] }>({});
  const [selectedLanguage, setSelectedLanguage] = useState<string>('Telugu');
  const [chartView, setChartView] = useState<'signs' | 'houses'>('houses');
  const [lagnaHouse, setLagnaHouse] = useState<number | null>(null);
  const [retrogradeState, setRetrogradeState] = useState<{ [key: string]: boolean }>({});

  const t = (key: TranslationKeys) => {
    return translations[selectedLanguage as keyof typeof translations][key] || key;
  };

  const initialPlanets = [
    { id: 'lagna', name: t('Lagna'), abbr: t('La') },
    { id: 'sun', name: t('Sun'), abbr: t('Su') },
    { id: 'moon', name: t('Moon'), abbr: t('Mo') },
    { id: 'mars', name: t('Mars'), abbr: t('Ma'), canRetrograde: true },
    { id: 'mercury', name: t('Mercury'), abbr: t('Me'), canRetrograde: true },
    { id: 'jupiter', name: t('Jupiter'), abbr: t('Ju'), canRetrograde: true },
    { id: 'venus', name: t('Venus'), abbr: t('Ve'), canRetrograde: true },
    { id: 'saturn', name: t('Saturn'), abbr: t('Sa'), canRetrograde: true },
    { id: 'rahu', name: t('Rahu'), abbr: t('Ra') },
    { id: 'ketu', name: t('Ketu'), abbr: t('Ke') },
  ];

  const ASTRO_SIGNS = [
    { id: 'aries', name: t('Aries'), abbr: t('Ar'), sno: 1 },
    { id: 'taurus', name: t('Taurus'), abbr: t('Ta'), sno: 2 },
    { id: 'gemini', name: t('Gemini'), abbr: t('Ge'), sno: 3 },
    { id: 'cancer', name: t('Cancer'), abbr: t('Ca'), sno: 4 },
    { id: 'leo', name: t('Leo'), abbr: t('Le'), sno: 5 },
    { id: 'virgo', name: t('Virgo'), abbr: t('Vi'), sno: 6 },
    { id: 'libra', name: t('Libra'), abbr: t('Li'), sno: 7 },
    { id: 'scorpio', name: t('Scorpio'), abbr: t('Sc'), sno: 8 },
    { id: 'sagittarius', name: t('Sagittarius'), abbr: t('Sg'), sno: 9 },
    { id: 'capricorn', name: t('Capricorn'), abbr: t('Cp'), sno: 10 },
    { id: 'aquarius', name: t('Aquarius'), abbr: t('Aq'), sno: 11 },
    { id: 'pisces', name: t('Pisces'), abbr: t('Pi'), sno: 12 },
  ];

  const resetChart = () => {
    setHouseContents({});
    setLagnaHouse(null);
  };

  const toggleRetrograde = (planetId: string) => {
    setRetrogradeState(prevState => {
      console.log("Toggling retrograde for", planetId, "from", prevState[planetId]);
      return ({
      ...prevState,
      [planetId]: !prevState[planetId],
    })});
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active.id.toString();
    if (event.delta.x === 0 && event.delta.y === 0) {
      return; // No movement, ignore
    }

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
        newContents[houseKey] = newContents[houseKey].map(p => (p?.id === activeId ? null : p));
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
          let plnt = initialPlanets.find(p => p.id === activeId);
          newContents[houseIndex][partIndex] = { id: activeId, retrograde: !!retrogradeState[activeId], abbr: plnt ? plnt.abbr : activeId, name: plnt ? plnt.name : activeId};
        }
      }
      
      return newContents;
    });
  };

  const getPlanet = (id: string) => initialPlanets.find(p => p.id === id);
  const getPlanetName = (id: string) => getPlanet(id)?.name || id;
  const getPlanetAbbr = (planet: { id: string, retrograde: boolean } | null) => {
    if (!planet) return '';
    const p = initialPlanets.find(pl => pl.id === planet.id);
    if (!p) return '';
    return planet.retrograde ? `*${t(p.abbr as TranslationKeys)}` : t(p.abbr as TranslationKeys);
  };

  const generatePrompt = () => {
    // ... (prompt generation logic can be updated later)
  };

  const languages = ['English', 'Telugu', 'Hindi', 'Tamil', 'Kannada', 'Malayalam'];
  const allPlanetsInHouses = Object.values(houseContents).flat().filter(p => p).map(p => p!.id);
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
        sign={{...sign, abbr: t(sign.abbr as TranslationKeys)}}
        planets={planets}
        isLagna={isLagna}
        getPlanetAbbr={getPlanetAbbr}
        toggleRetrograde={toggleRetrograde}
        t={t}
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
        <header className="bg-gray-800 text-white p-4 shadow-md flex justify-between items-center">
          <h1 className="text-2xl font-bold">{t('Astrology Playground')}</h1>
          <LanguageDropdown
            languages={languages}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
          />
        </header>
        <main className="flex flex-1 p-4">
          <aside className="w-1/6 bg-gray-800 p-4 rounded-lg shadow-inner mr-4">
            <h2 className="text-xl font-semibold mb-4">{t('Planets')}</h2>
            <div className="space-y-2">
              {availablePlanets.map(planet => (
                <div key={planet.id} className="flex items-center">
                  <DraggablePlanet planet={{...planet, name: t(planet.name as TranslationKeys)}} toggleRetrograde={toggleRetrograde} retrogradeState={retrogradeState[planet.id]}>
                  </DraggablePlanet>
                </div>
              ))}
            </div>
          </aside>
          <section className="flex-1 bg-gray-800 p-4 rounded-lg shadow-inner">
            <div className="flex justify-between items-center mb-4">
              <button onClick={resetChart} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">{t('Reset')}</button>
              <div className="flex space-x-2">
                <button onClick={() => setChartView('signs')} className={`py-2 px-4 rounded ${chartView === 'signs' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Signs')}</button>
                <button onClick={() => setChartView('houses')} className={`py-2 px-4 rounded ${chartView === 'houses' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Houses')}</button>
              </div>
            </div>
            <h2 className="text-xl font-semibold mb-4 text-center">{t('Birth Chart')}</h2>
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
