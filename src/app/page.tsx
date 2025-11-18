"use client";

import { Fragment, useState } from 'react';
import { DndContext, DragEndEvent } from '@dnd-kit/core';
import { DraggablePlanet } from '../components/DraggablePlanet';
import { t as t1, languages } from '../translations';
import type { TranslationKey, Language } from '../translations';
import { LanguageDropdown } from '../components/LanguageDropdown';
import BirthDetailsForm from '../components/BirthDetailsForm';
import SouthernChart from '../components/SouthernChart';
import PlanetAttributesTable from '../components/PlanetAttributesTable';
import { RasiAttributes, rasiAttributes } from '@/data/rasiAttributes';
import { HouseAttributes, houseAttributes } from '@/data/houseAttributes';
import { planetAttributes, PlanetAttributes, PLANETS } from '@/data/planetAttributes';
import { starAttributes } from '@/data/starAttributes';
import { getSignRelativeLocation, getStarAndPada, normalizeDegrees, calculatePlanetAttributes } from '@/calcUtil';
import { AmshaChartUtil } from '../AmshaChartUtil';
import { Planet, BirthDetails, PlanetNatalPosition, PlanetId } from '../types';

export default function Home() {
  const [houseContents, setHouseContents] = useState<{ [key: string]: { [key: number]: (Planet | null)[] } }>({});
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('తెలుగు');
  const [chartView, setChartView] = useState<'signs' | 'houses'>('houses');
  const [lagnaHouse, setLagnaHouse] = useState<{ [key: string]: number }>({});
  const [retrogradeState, setRetrogradeState] = useState<{ [key: string]: boolean }>({});
  const [selectedRasi, setSelectedRasi] = useState<string | null>(null);
  const [selectedRasiAttributes, setSelectedRasiAttributes] = useState<RasiAttributes | null>(null);
  const [selectedHouseNumber, setSelectedHouseNumber] = useState<number | null>(null);
  const [selectedHouseAttributes, setSelectedHouseAttributes] = useState<HouseAttributes | null>(null);
  const [selectedPlanetId, setSelectedPlanetId] = useState<PlanetId | null>(null);
  const [selectedPlanetAttributes, setSelectedPlanetAttributes] = useState<PlanetAttributes | null>(null);
  const [editLocation, setEditLocation] = useState<boolean>(false);
  const [newPlanetLocation, setNewPlanetLocation] = useState<number>(0);
  const [showBirthDetailsForm, setShowBirthDetailsForm] = useState<boolean>(false);
  const [selectedChartId, setSelectedChartId] = useState<string | null>(null);
  const [selectedPlanetData, setSelectedPlanetData] = useState<Planet | null>(null);
  const [calculatedPlanetAttributes, setCalculatedPlanetAttributes] = useState<{ [key: string]: PlanetAttributes } | null>(null);
  const [showPlanetAttributes, setShowPlanetAttributes] = useState<boolean>(false);

  // This method is hack to trigger re-rendering with updated translations
  // Need to check if this works in production build as well
  const t = (key: TranslationKey | string) => {
    if (key == "Astrology Playground") console.log("Rendering page in ", selectedLanguage);
    return t1(key);
  };

  const handleBirthDetailsSubmit = (natalPlanets: PlanetNatalPosition[]) => {
    // Calculate D1 (Rashi) chart attributes
    const chartIdD1 = "CHRT001";
    const calculatedAttributes = {} as { [key in PlanetId]: PlanetAttributes };
    const lagna = natalPlanets.find(p => p.id === 'lagna') || natalPlanets[0];
    const attributes = calculatePlanetAttributes(lagna.id, lagna.longitude, lagna.isRetro, -1, 1);
    calculatedAttributes[lagna.id] = attributes;
    const lagnaHseNo = attributes.house || 1;
    setLagnaHouse(prev => ({ ...prev, [chartIdD1]: lagnaHseNo + 1 }));
    for (const p of natalPlanets) {
      if (p.id === 'lagna') continue;
      calculatedAttributes[p.id] = calculatePlanetAttributes(p.id, p.longitude, p.isRetro, -1, lagnaHseNo);
    }
    setCalculatedPlanetAttributes(calculatedAttributes);

    // Update houseContents for CHRT001 (D1 Chart)
    setHouseContents(prevContents => {
      let newContents = { ...prevContents[chartIdD1] };

      // Clear existing planets in CHRT001 to avoid duplicates
      for (const houseKey in newContents) {
        newContents[houseKey] = newContents[houseKey].map(planet => null);
      }

      for (const planetId in calculatedAttributes) {
        const attrs = calculatedAttributes[planetId as PlanetId];
        const house = (attrs.house || 1) + 1;
        const cellIdx = planetId == 'lagna' ? 1 : 4; // Default cell index, can be refined later
        newContents = getNewHouseContents(newContents, planetId as PlanetId, house, cellIdx, attrs.relativeLocation, attrs.retrograde === 'Yes');
      }
      return { ...prevContents, [chartIdD1]: newContents };
    });

    // Calculate D9 (Navamsha) chart
    const chartIdD9 = "CHRT002";
    const natalBirthDetails: BirthDetails = { planets: natalPlanets };
    const d9Chart = AmshaChartUtil.calculateD9Chart(natalBirthDetails);

    // Update houseContents for CHRT002 (D9 Chart)
    setHouseContents(prevContents => {
      let newContents = { ...prevContents[chartIdD9] };

      // Clear existing planets in CHRT002
      for (const houseKey in newContents) {
        newContents[houseKey] = newContents[houseKey].map(planet => null);
      }

      // Determine Lagna House for D9
      const d9LagnaPlanet = d9Chart.planets.find(p => p.id === 'lagna');
      let lagnaHouseNumberD9 = 1; // Default to 1st house if lagna not found or calculated differently
      if (d9LagnaPlanet) {
        lagnaHouseNumberD9 = (d9LagnaPlanet.sign + 1 + 12) % 12 + 1;
      }
      setLagnaHouse(prev => ({ ...prev, [chartIdD9]: lagnaHouseNumberD9 }));

      for (const d9Planet of d9Chart.planets) {
        const location = (d9Planet.sign * 30) + d9Planet.degree; // Convert D9 sign/degree back to total longitude for getSignRelativeLocation
        const { sign, relativeLocation } = getSignRelativeLocation(location);
        const cellIdx = d9Planet.id === 'lagna' ? 1 : 4;

        newContents = getNewHouseContents(newContents, d9Planet.id, sign.sno + 1, cellIdx, relativeLocation, calculatedAttributes[d9Planet.id]?.retrograde === 'Yes' || false);
      }
      return { ...prevContents, [chartIdD9]: newContents };
    });

    setShowBirthDetailsForm(false); // Optionally hide the form after submission
  };

  const handleLocationChange = () => {
    if (!selectedPlanetId || !selectedPlanetAttributes || selectedChartId === null || !selectedPlanetData) return;
    const location = normalizeDegrees(newPlanetLocation);
    const { sign, relativeLocation } = getSignRelativeLocation(location);

    let newHouseNumber = (sign.sno - (lagnaHouse[selectedChartId] - 1) + 12) % 12 + 1;
    if (newHouseNumber < 1) newHouseNumber += 12; // Ensure house number is 1-12

    const newAttributes: PlanetAttributes = { ...planetAttributes[selectedPlanetId as keyof typeof planetAttributes], location: 0, relativeLocation: 0 };
    newAttributes.retrograde = selectedPlanetAttributes.retrograde;
    newAttributes.sign = sign.id;
    newAttributes.house = newHouseNumber;
    newAttributes.location = location;
    newAttributes.relativeLocation = relativeLocation;

    const star = getStarAndPada(location);
    newAttributes.star = t(star.name);
    newAttributes.pada = star.pada;
    newAttributes.starLord = t(star.ruler);
    newAttributes.padaLord = star.padaRulers ? t(star.padaRulers[star.pada - 1]) : "";
    newAttributes.aspect = newAttributes.aspect.map((a: number) => (a + newHouseNumber - 1) % 12 === 0 ? 12 : (a + newHouseNumber - 1) % 12);
    const starDetails = starAttributes[star.name as keyof typeof starAttributes];
    if (starDetails) {
      newAttributes.deity = t(starDetails.deity);
      newAttributes.symbol = t(starDetails.symbol);
      newAttributes.guna = t(starDetails.guna);
      newAttributes.animal = t(starDetails.animal);
      newAttributes.gender = t(starDetails.gender);
      newAttributes.element = t(starDetails.element);
    }
    setSelectedPlanetAttributes(newAttributes);
    setNewPlanetLocation(normalizeDegrees(location));
    setEditLocation(false);
    setHouseContents(prevContents => {
      let newContents = !prevContents[selectedChartId] ? {} : { ...prevContents[selectedChartId] };
      newContents = getNewHouseContents(newContents, selectedPlanetId, sign.sno + 1, 3, relativeLocation, newAttributes.retrograde === 'Yes');
      return { ...prevContents, [selectedChartId]: newContents };
    });
  };

  const handleRasiClick = (id: string) => {
    setSelectedRasi(id);
    setSelectedRasiAttributes(rasiAttributes[id as keyof typeof rasiAttributes]);
    setSelectedHouseNumber(null); // Clear house selection
    setSelectedHouseAttributes(null); // Clear house attributes
    setSelectedPlanetId(null); // Clear planet selection
    setSelectedPlanetAttributes(null); // Clear planet attributes
    setSelectedChartId(null);
    setSelectedPlanetData(null);
    setEditLocation(false);
  };

  const handleHouseClick = (houseNumber: number) => {
    setSelectedHouseNumber(houseNumber);
    setSelectedHouseAttributes(houseAttributes[`house${houseNumber}` as keyof typeof houseAttributes]);
    setSelectedRasi(null); // Clear rasi selection
    setSelectedRasiAttributes(null); // Clear rasi attributes
    setSelectedPlanetId(null); // Clear planet selection
    setSelectedPlanetAttributes(null); // Clear planet attributes
    setSelectedChartId(null);
    setSelectedPlanetData(null);
    setEditLocation(false);
  };

  const handlePlanetClick = (planet: Planet, signId: string, houseNumber: number, chartId: string) => {
    const planetId = planet.id;
    setSelectedPlanetId(planetId);
    setSelectedChartId(chartId);
    setSelectedPlanetData(planet);
    const attributes = calculatePlanetAttributes(planetId, planet.location, planet.retrograde, houseNumber);
    setSelectedPlanetAttributes(attributes);
    setEditLocation(false);
  };

  const resetChart = () => {
    setHouseContents({});
    setLagnaHouse({});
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
    if (event.delta.x === 0 && event.delta.y === 0) {
      return; // No movement, ignore
    }

    const { active, over } = event;
    const data = (active.data as any).current;
    const planetId = data.planetId;
    const location = data.location || 0.0;
    const _chartId = data.chartId; // available only when dragged from chart

    // If dropped outside any droppable area
    if (!over?.id.toString().startsWith('house-')) {
      if (_chartId === undefined || _chartId === null || _chartId === '') {
        return; // Dropped outside and no chartId, nothing to do
      }
      if (planetId === 'lagna') {
        setLagnaHouse(prev => {
          const { [_chartId]: _, ...rest } = prev;
          return rest;
        });
      }
      setHouseContents(prevContents => {
        const newContents = !prevContents[_chartId] ? {} : { ...prevContents[_chartId] };

        // Remove planet from its previous position
        for (const houseKey in newContents) {
          newContents[houseKey] = newContents[houseKey].map(p => (p?.id === planetId ? null : p));
        }

        return { ...prevContents, [_chartId]: newContents };
      });
      return;
    }

    // `house-${houseId}-part-${cell}-${chartId}`;
    const [, house, , cell, chartId] = over.id.toString().split('-');
    const houseIndex = (parseInt(house, 10) % 12) + 1;
    const cellIdx = (planetId === 'lagna' ? 1 : (parseInt(cell, 10) - 1));

    if (planetId === 'lagna') {
      setLagnaHouse(prev => ({ ...prev, [chartId]: parseInt(house, 10) + 1 }));
    }

    // For planets
    setHouseContents(prevContents => {
      let newContents = !prevContents[chartId] ? {} : { ...prevContents[chartId] };
      newContents = getNewHouseContents(newContents, planetId, houseIndex, cellIdx, location, retrogradeState[planetId] || false);
      return { ...prevContents, [chartId]: newContents };
    });
  };

  const getNewHouseContents = (contents: { [key: number]: (Planet | null)[] }, planetId: PlanetId, houseIdx: number, cellIdx: number, location: number, isRetro: boolean) => {
    // Remove planet from its previous position
    for (const houseKey in contents) {
      contents[houseKey] = contents[houseKey].map(p => (p?.id === planetId ? null : p));
    }

    if (!contents[houseIdx]) {
      contents[houseIdx] = Array(9).fill(null);
    }

    if (contents[houseIdx][cellIdx] !== null) {
      // this partindex is full. find the next available part
      for (let i = 3; i < 9; i++) {
        if (contents[houseIdx][i] === null) {
          cellIdx = i;
          break;
        }
      }
    }
    const plnt = PLANETS.find(p => p.id === planetId);
    contents[houseIdx][cellIdx] = {
      id: planetId,
      retrograde: isRetro,
      abbr: plnt ? plnt.abbr : planetId,
      name: plnt ? plnt.name : planetId,
      location,
    };
    const isRahu = planetId === 'rahu';
    const isKetu = planetId === 'ketu';

    if (isRahu || isKetu) {
      const otherPlanetId = isRahu ? 'ketu' : 'rahu';
      const seventhHouse = (houseIdx + 6) > 12 ? (houseIdx + 6) - 12 : houseIdx + 6;
      if (!contents[seventhHouse] || !contents[seventhHouse][cellIdx] || contents[seventhHouse][cellIdx]?.id !== otherPlanetId) {
        getNewHouseContents(contents, otherPlanetId, seventhHouse, cellIdx, location, true);
      }
    }
    return contents;
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className={"min-h-screen flex flex-col " + selectedLanguage} >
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
              {PLANETS.map(planet => (
                <div key={planet.id} className="flex items-center">
                  <DraggablePlanet
                    chartId=''
                    planet={{ ...planet, name: t(planet.name), location: 0.0 }}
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
                <button onClick={() => setShowBirthDetailsForm(!showBirthDetailsForm)} className={`py-2 px-4 rounded ${showBirthDetailsForm ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Birth Details')}</button>
                <button onClick={() => setShowPlanetAttributes(!showPlanetAttributes)} className={`py-2 px-4 rounded ${showPlanetAttributes ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Planet Positions')}</button>
                <button onClick={() => setChartView('signs')} className={`py-2 px-4 rounded ${chartView === 'signs' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Signs')}</button>
                <button onClick={() => setChartView('houses')} className={`py-2 px-4 rounded ${chartView === 'houses' ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Houses')}</button>
              </div>
            </div>
            {showBirthDetailsForm && <BirthDetailsForm onDetailsSubmit={handleBirthDetailsSubmit} />}
            <h2 className="text-xl font-semibold mb-4 text-center">{t('Birth Chart')}</h2>
            <div className="flex justify-around">
              <SouthernChart
                id="CHRT001"
                lagnaHouse={lagnaHouse["CHRT001"] || null}
                houseContents={houseContents["CHRT001"] || {}}
                toggleRetrograde={toggleRetrograde}
                handleRasiClick={handleRasiClick}
                handleHouseClick={handleHouseClick}
                handlePlanetClick={handlePlanetClick}
              />
              <SouthernChart
                id="CHRT002"
                lagnaHouse={lagnaHouse["CHRT002"] || null}
                houseContents={houseContents["CHRT002"] || {}}
                toggleRetrograde={toggleRetrograde}
                handleRasiClick={handleRasiClick}
                handleHouseClick={handleHouseClick}
                handlePlanetClick={handlePlanetClick}
              />
              <div id="details" className="grid grid-cols-2 auto-rows-max gap-x-2 px-4 bg-gray-700 p-2 overflow-y-auto" style={{ gridTemplateColumns: '150px 1fr', maxWidth: '30%', minWidth: '30%', height: '380px' }}>
                {selectedPlanetId ? (
                  <>
                    <div>{t('planet')}</div><div>{t(selectedPlanetId)}</div>
                    {selectedPlanetAttributes && Object.entries(selectedPlanetAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key)}</div>
                        {key === 'location' ? (
                          <div>
                            {editLocation ? (
                              <div className="flex items-center space-x-2">
                                <input
                                  type="number"
                                  value={newPlanetLocation}
                                  onChange={(e) => setNewPlanetLocation(parseFloat(e.target.value))}
                                  onBlur={handleLocationChange}
                                  className="w-20 p-1 bg-gray-600 border border-gray-500 rounded text-white"
                                />
                                <button onClick={() => setEditLocation(false)} className="ml-2 bg-transparent text-white text-xs">X</button>
                              </div>
                            ) : (
                              <div>
                                {t(value)}
                                <button onClick={() => { setNewPlanetLocation(parseFloat(value)); setEditLocation(true); }} className="ml-2 bg-transparent text-white text-xs">
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
                                  </svg>
                                </button>
                              </div>
                            )}

                          </div>
                        ) : (
                          <div>{Array.isArray(value) ? value.map(v => t(v)).join(', ') : t(value)}</div>
                        )}
                      </Fragment>
                    ))}
                  </>
                ) : selectedHouseNumber ? (
                  <>
                    <div>{t('houseNumber')}</div><div>{selectedHouseNumber}</div>
                    {selectedHouseAttributes && Object.entries(selectedHouseAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key)}</div>
                        <div>{Array.isArray(value) ? value.map(v => t(v)).join(', ') : t(value)}</div>
                      </Fragment>
                    ))}
                  </>
                ) : selectedRasi ? (
                  <>
                    <div>{t('name')}</div><div>{t(selectedRasi)}</div>
                    {selectedRasiAttributes && Object.entries(selectedRasiAttributes).map(([key, value]) => (
                      <Fragment key={key}>
                        <div>{t(key)}</div>
                        <div>{Array.isArray(value) ? value.map(v => t(v)).join(', ') : t(value)}</div>
                      </Fragment>
                    ))}
                  </>
                ) : (
                  <p className='col-span-2 text-xs'>{t('Click on a Rasi, House, or Planet to see details.')}</p>
                )}
              </div>
            </div>
            {showPlanetAttributes && <PlanetAttributesTable planetAttributes={calculatedPlanetAttributes} />}
          </section>
        </main>
        <footer className="bg-gray-800 p-4 shadow-md mt-4">
        </footer>
      </div>
    </DndContext>
  );
}
