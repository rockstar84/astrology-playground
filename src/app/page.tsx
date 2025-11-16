"use client";

import { Fragment, useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { DraggablePlanet } from '../components/DraggablePlanet';
import { DroppableHouse } from '../components/DroppableHouse';
import { translations } from '../translations';
import type { TranslationKeys, Language } from '../translations';
import { LanguageDropdown } from '../components/LanguageDropdown';
import { rasiAttributes, RasiAttributes } from '../data/rasiAttributes';
import { houseAttributes, HouseAttributes } from '../data/houseAttributes';
import { planetAttributes, PlanetAttributes as PlanetAttributesType } from '../data/planetAttributes';
import { starAttributes } from '../data/starAttributes';
import { getStarAndPada } from '@/calcUtil';

// type TranslationKeys = keyof (typeof translations)['English'];
export type Planet = { id: string, name: string, abbr: string, retrograde: boolean, location: number };

interface PlanetAttributes extends PlanetAttributesType {
  retrograde?: string;
  sign?: string;
  house?: string;
  location?: string;
  relativeLocation?: string;
  star?: string;
  starLord?: string;
  padaLord?: string;
  deity?: string;
  symbol?: string;
  guna?: string;
  animal?: string;
}

export default function Home() {
  const [houseContents, setHouseContents] = useState<{ [key: number]: (Planet | null)[] }>({});
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('తెలుగు');
  const [chartView, setChartView] = useState<'signs' | 'houses'>('houses');
  const [lagnaHouse, setLagnaHouse] = useState<number | null>(null);
  const [retrogradeState, setRetrogradeState] = useState<{ [key: string]: boolean }>({});
  const [selectedRasi, setSelectedRasi] = useState<string | null>(null);
  const [selectedRasiAttributes, setSelectedRasiAttributes] = useState<RasiAttributes | null>(null);
  const [selectedHouseNumber, setSelectedHouseNumber] = useState<number | null>(null);
  const [selectedHouseAttributes, setSelectedHouseAttributes] = useState<HouseAttributes | null>(null);
  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);
  const [selectedPlanetAttributes, setSelectedPlanetAttributes] = useState<PlanetAttributes | null>(null);

  const t = (key: TranslationKeys): string => {
    if (key === null || key === undefined) {
      return 'null key value';
    }
    if (typeof key !== 'string') {
      return key;
    }
    if (typeof translations[selectedLanguage][key] === 'string') {
      return translations[selectedLanguage][key] || key;
    } else {
      // find key with case insensitive match
      const foundKey = Object.keys(translations[selectedLanguage]).find(k => k.toLowerCase() === key.toLowerCase());
      return foundKey ? (translations[selectedLanguage][foundKey as TranslationKeys] || key) : key;
    }
  };

  const handleRasiClick = (id: string) => {
    setSelectedRasi(id);
    setSelectedRasiAttributes(rasiAttributes[id as keyof typeof rasiAttributes]);
    setSelectedHouseNumber(null); // Clear house selection
    setSelectedHouseAttributes(null); // Clear house attributes
    setSelectedPlanetId(null); // Clear planet selection
    setSelectedPlanetAttributes(null); // Clear planet attributes
  };

  const handleHouseClick = (houseNumber: number) => {
    setSelectedHouseNumber(houseNumber);
    setSelectedHouseAttributes(houseAttributes[`house${houseNumber}` as keyof typeof houseAttributes]);
    setSelectedRasi(null); // Clear rasi selection
    setSelectedRasiAttributes(null); // Clear rasi attributes
    setSelectedPlanetId(null); // Clear planet selection
    setSelectedPlanetAttributes(null); // Clear planet attributes
  };

  const handlePlanetClick = (planet: Planet, signId: string, houseNumber: number) => {
    setSelectedPlanetId(planet.id);
    const attributes: PlanetAttributes = { ...planetAttributes[planet.id as keyof typeof planetAttributes] };
    attributes.retrograde = planet.retrograde ? "Yes" : "No";
    attributes.sign = signId;
    attributes.house = isNaN(houseNumber) ? "" : houseNumber + "";
    const signIdx = ASTRO_SIGNS.findIndex(s => s.id === signId) + 1;
    attributes.location = ((signIdx - 1) * 30 + planet.location).toFixed(2) + "°";
    attributes.relativeLocation = planet.location.toFixed(2) + "°";
    const star = getStarAndPada(parseFloat(attributes.location) as number);
    attributes.star = `${t(star.name as TranslationKeys)} - ${t('pada')} ${star.pada}`;
    attributes.starLord = t(star.ruler as TranslationKeys);
    attributes.padaLord = star.padaRulers ? t(star.padaRulers[star.pada - 1] as TranslationKeys) : "";
    attributes.aspect = attributes.aspect.map((a: number) => (a + houseNumber - 1) % 12 === 0 ? 12 : (a + houseNumber - 1) % 12);
    const starDetails = starAttributes[star.name as keyof typeof starAttributes];
    if (starDetails) {
      attributes.deity = t(starDetails.deity as TranslationKeys);
      attributes.symbol = t(starDetails.symbol as TranslationKeys);
      attributes.guna = t(starDetails.guna as TranslationKeys);
      attributes.animal = t(starDetails.animal as TranslationKeys);
      attributes.gender = t(starDetails.gender as TranslationKeys);
      attributes.element = t(starDetails.element as TranslationKeys);
    }
    setSelectedPlanetAttributes(attributes);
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
    setSelectedRasi(null);
    setSelectedRasiAttributes(null);
    setSelectedHouseNumber(null);
    setSelectedHouseAttributes(null);
    setSelectedPlanetId(null);
    setSelectedPlanetAttributes(null);
  };

  const toggleRetrograde = (planetId: string) => {
    setRetrogradeState(prevState => {
      return ({
        ...prevState,
        [planetId]: !prevState[planetId],
      })
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    const activeId = active.id.toString();
    const location = (active.data as any)?.current.location || 0.0;
    if (event.delta.x === 0 && event.delta.y === 0) {
      return; // No movement, ignore
    }

    if (activeId === 'lagna') {
      if (over && over.id.toString().startsWith('house-')) {
        const [, house] = over.id.toString().split('-');
        setLagnaHouse(parseInt(house, 10) + 1);
      } else {
        setLagnaHouse(null);
      }
      // return;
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
        const [, house, , part] = over.id.toString().split('-');
        const houseIndex = (parseInt(house, 10) % 12) + 1;
        const partIndex = (activeId === 'lagna' ? 1 : (parseInt(part, 10) - 1));

        if (!newContents[houseIndex]) {
          newContents[houseIndex] = Array(9).fill(null);
        }
        // Place planet in the new part, only if the part is empty
        if (newContents[houseIndex][partIndex] === null) {
          const plnt = initialPlanets.find(p => p.id === activeId);
          newContents[houseIndex][partIndex] = {
            id: activeId,
            retrograde: !!retrogradeState[activeId],
            abbr: plnt ? plnt.abbr : activeId,
            name: plnt ? plnt.name : activeId,
            location,
          };
          const isRahu = activeId === 'rahu';
          const isKetu = activeId === 'ketu';

          if (isRahu || isKetu) {
            const otherPlanetId = isRahu ? 'ketu' : 'rahu';
            const seventhHouse = (houseIndex + 6) > 12 ? (houseIndex + 6) - 12 : houseIndex + 6;

            // Remove other planet from its previous position
            for (const houseKey in newContents) {
              newContents[houseKey] = newContents[houseKey].map(p => (p?.id === otherPlanetId ? null : p));
            }

            if (!newContents[seventhHouse]) {
              newContents[seventhHouse] = Array(9).fill(null);
            }

            // Place other planet in the 7th house from it
            const otherPlnt = initialPlanets.find(p => p.id === otherPlanetId);
            if (otherPlnt) {
              let newPartIndex = partIndex;
              if (newContents[seventhHouse][newPartIndex] !== null) {
                // this partindex is full. find the next available part
                for (let i = 3; i < 9; i++) {
                  if (newContents[seventhHouse][i] === null) {
                    newPartIndex = i;
                    break;
                  }
                }
              }
              newContents[seventhHouse][newPartIndex] = {
                id: otherPlanetId,
                retrograde: !!retrogradeState[otherPlanetId],
                abbr: otherPlnt.abbr,
                name: otherPlnt.name,
                location,
              };
            }
          }
        }
      }

      return newContents;
    });
  };

  const languages = Object.keys(translations) as Language[];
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

    return (
      <DroppableHouse
        houseNumber={displayHouseNumber}
        sign={{ ...sign, abbr: t(sign.abbr as TranslationKeys) }}
        planets={planets}
        toggleRetrograde={toggleRetrograde}
        onRasiClick={handleRasiClick}
        onHouseClick={handleHouseClick}
        onPlanetClick={handlePlanetClick}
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
                  <DraggablePlanet
                    planet={{ ...planet, name: t(planet.name as TranslationKeys), location: 0.0 }}
                    toggleRetrograde={toggleRetrograde}
                    retrogradeState={retrogradeState[planet.id]}
                  ></DraggablePlanet>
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
            <div className="flex justify-around">
              <div className="grid grid-cols-4 grid-rows-4">
                {houseGrid.map(h => (
                  <div key={h.pos} className={h.style}>{renderHouse(h.pos)}</div>
                ))}
                <div className="col-start-2 row-start-2 col-span-2 row-span-2 bg-gray-700 flex flex-col items-center justify-center rounded">
                  <div>11/11/2025 21:27:00</div>
                  <div>IST(5.5) DST: No</div>
                  <div>Lat: 17:28N Log: 78:20E</div>
                </div>
              </div>
              <div className="grid grid-cols-4 grid-rows-4">
                {houseGrid.map(h => (
                  <div key={h.pos + "1"} className={h.style}>{renderHouse(h.pos)}</div>
                ))}
                <div className="col-start-2 row-start-2 col-span-2 row-span-2 bg-gray-700 flex flex-col items-center justify-center rounded">
                  <div>11/11/2025 21:27:00</div>
                  <div>IST(5.5) DST: No</div>
                  <div>Lat: 17:28N Log: 78:20E</div>
                </div>
              </div>
              <div id="details" className="grid grid-cols-2 auto-rows-max gap-x-2 px-4 bg-gray-700 p-2 overflow-y-auto" style={{ gridTemplateColumns: '150px 1fr', maxWidth: '30%', minWidth: '30%', height: '380px' }}>
                {selectedPlanetId ? (
                  <>
                    <div>{t('planet')}</div><div>{t(selectedPlanetId as TranslationKeys)}</div>
                    {selectedPlanetAttributes && Object.entries(selectedPlanetAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key as TranslationKeys)}</div>
                        <div>{Array.isArray(value) ? value.map(v => t(v as TranslationKeys)).join(', ') : t(value as TranslationKeys)}</div>
                      </Fragment>
                    ))}
                  </>
                ) : selectedHouseNumber ? (
                  <>
                    <div>{t('houseNumber')}</div><div>{selectedHouseNumber}</div>
                    {selectedHouseAttributes && Object.entries(selectedHouseAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key as TranslationKeys)}</div>
                        <div>{Array.isArray(value) ? value.map(v => t(v as TranslationKeys)).join(', ') : t(value as TranslationKeys)}</div>
                      </Fragment>
                    ))}
                  </>
                ) : selectedRasi ? (
                  <>
                    <div>{t('name')}</div><div>{t(selectedRasi as TranslationKeys)}</div>
                    {selectedRasiAttributes && Object.entries(selectedRasiAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key as TranslationKeys)}</div>
                        <div>{Array.isArray(value) ? value.map(v => t(v as TranslationKeys)).join(', ') : t(value as TranslationKeys)}</div>
                      </Fragment>
                    ))}
                  </>
                ) : (
                  <p className='col-span-2 text-xs'>{t('Click on a Rasi, House, or Planet to see details.')}</p>
                )}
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
