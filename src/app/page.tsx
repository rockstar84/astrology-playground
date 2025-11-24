"use client";

import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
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
import { planetAttributes, PlanetAttributes, PLANETS as SvPLANETS } from '@/data/planetAttributes';
import { starAttributes } from '@/data/starAttributes';
import { getSignRelativeLocation, getStarAndPada, normalizeDegrees, calculatePlanetAttributes } from '@/util/calcUtil';
import { AmshaChartUtil, AMSHAS } from '@/util/AmshaChartUtil';
import { Planet, BirthDetails, PlanetNatalPosition, PlanetId } from '../types';
import { usePlanetCalculator } from '@/hooks/usePlanetCalculator';
import TransitForm from '@/components/TransitForm';
import { DashaPeriod, calculateVimsottariDasha } from '@/util/VimsottariDashaUtil';
import VimsottariDasha from '@/components/VimsottariDasha';
import { ChartDetails } from '@/components/ChartDetails';
import Ashtakavarga from '@/components/Ashtakavarga';
import { calculateSarvashtakavarga, Planet as AshtakaPlanet, PlanetPositions, PLANETS } from '@/util/AshtakavargaUtil';

export default function Home() {
  const [houseContents, setHouseContents] = useState<{ [key: string]: { [key: number]: (Planet | null)[] } }>({});
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('తెలుగు');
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
  const [showVimsottariPanel, setShowVimsottariPanel] = useState<boolean>(false);
  const [showChartDetailsPanel, setShowChartDetailsPanel] = useState<boolean>(false);
  const [showAshtakavargaPanel, setShowAshtakavargaPanel] = useState<boolean>(false);
  const [isPlanetsPanelOpen, setIsPlanetsPanelOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'planets' | 'details'>('planets');
  const [chartAmshas, setChartAmshas] = useState<{ [key: string]: number }>({ "CHRT001": 1, "CHRT002": 9 });
  const [birthDetails, setBirthDetails] = useState<BirthDetails | null>(null);
  const [transitDateTime, setTransitDateTime] = useState<Date>(new Date());
  const [birthLocation, setBirthLocation] = useState<{ latitude: number, longitude: number } | null>(null);
  const { calculatePlanetPositions } = usePlanetCalculator();
  const [vimsottariDasha, setVimsottariDasha] = useState<DashaPeriod[] | null>(null);


  useEffect(() => {
    if (!birthDetails || !birthDetails.birthDate) return;
    const moonPosition = birthDetails.planets.find(p => p.id === 'moon');
    if (moonPosition) {
      const dasha = calculateVimsottariDasha(moonPosition, birthDetails.birthDate);
      setVimsottariDasha(dasha);
    }
  }, [birthDetails?.birthDate]);

  const ashtakavargaData = useMemo(() => {
    if (!birthDetails) {
      return null;
    }

    const positions: PlanetPositions = {};
    const lagnaPlanet = birthDetails.planets.find(p => p.id === 'lagna');
    if (lagnaPlanet) {
      positions.Lagna = lagnaPlanet.longitude;
    }

    const toTitleCase = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

    birthDetails.planets.forEach(p => {
      const planetName = toTitleCase(p.id) as AshtakaPlanet;
      if (PLANETS.includes(planetName)) {
        positions[planetName] = p.longitude;
      }
    });

    if (!positions.Lagna) return null;

    const lagnaSign = Math.floor(positions.Lagna / 30) + 1;
    
    const planetHouses: { [key in AshtakaPlanet]?: number } = {};
    PLANETS.forEach(planet => {
      const planetData = birthDetails.planets.find(p => p.id === planet.toLowerCase());
      if (planetData) {
        const planetSign = Math.floor(planetData.longitude / 30) + 1;
        planetHouses[planet] = ((planetSign - lagnaSign + 12) % 12) + 1;
      }
    });

    const sarva = calculateSarvashtakavarga(positions);

    return { ...sarva, planetHouses };
  }, [birthDetails]);

  // This method is hack to trigger re-rendering with updated translations
  // Need to check if this works in production build as well
  const t = (key: TranslationKey | string) => {
    if (key == "Astrology Playground") console.log("Rendering page in ", selectedLanguage);
    return t1(key as TranslationKey);
  };

  const getNewHouseContents = (contents: { [key: number]: (Planet | null)[] }, planetId: PlanetId, houseIdx: number, cellIdx: number, location: number, retrograde: boolean, combust: boolean) => {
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
    const plnt = SvPLANETS.find(p => p.id === planetId);
    contents[houseIdx][cellIdx] = {
      id: planetId,
      abbr: plnt ? plnt.abbr : planetId,
      name: plnt ? plnt.name : planetId,
      location,
      retrograde,
      combust,
    };
    return contents;
  }

  const handleAmshaChange = useCallback((chartId: string, amshaNumber: number, birthDetails: BirthDetails | null) => {
    if (!birthDetails) return;

    setChartAmshas(prev => ({ ...prev, [chartId]: amshaNumber }));

    const amshaChart = AmshaChartUtil.calculateAmshaChart(birthDetails, amshaNumber);

    setHouseContents(prevContents => {
      let newContents = { ...prevContents[chartId] };

      // Clear existing planets in the chart
      for (const houseKey in newContents) {
        newContents[houseKey] = newContents[houseKey].map(() => null);
      }

      // Determine Lagna House for the chart
      const lagnaPlanet = amshaChart.planets.find(p => p.id === 'lagna');
      let lagnaHouseNumber = 1;
      if (lagnaPlanet) {
        lagnaHouseNumber = (lagnaPlanet.sign + 1 + 12) % 12 + 1;
      }
      setLagnaHouse(prev => ({ ...prev, [chartId]: lagnaHouseNumber }));

      for (const amshaPlanet of amshaChart.planets) {
        const location = (amshaPlanet.sign * 30) + amshaPlanet.degree;
        const { sign, relativeLocation } = getSignRelativeLocation(location);
        const cellIdx = amshaPlanet.id === 'lagna' ? 3 : 4;
        const birthPlanet = birthDetails.planets.find(p => p.id === amshaPlanet.id);
        const retrograde = birthPlanet?.retrograde || false;
        const combust = birthPlanet?.combust || false;

        newContents = getNewHouseContents(newContents, amshaPlanet.id, sign.sno + 1, cellIdx, relativeLocation, retrograde, combust);
      }
      return { ...prevContents, [chartId]: newContents };
    });
  }, []);

  const handleBirthDetailsSubmit = (natalPlanets: PlanetNatalPosition[], latitude: number, longitude: number, birthDate: Date) => {
    const newBirthDetails: BirthDetails = { planets: natalPlanets, birthDate };
    setBirthDetails(newBirthDetails);
    setBirthLocation({ latitude, longitude });

    // Calculate D1 (Rashi) chart attributes
    const calculatedAttributes = {} as { [key in PlanetId]: PlanetAttributes };
    const lagna = natalPlanets.find(p => p.id === 'lagna') || natalPlanets[0];
    const attributes = calculatePlanetAttributes(lagna.id, lagna.longitude, lagna.retrograde || false, false, -1, 1);
    calculatedAttributes[lagna.id] = attributes;
    const lagnaHseNo = attributes.house || 1;
    for (const p of natalPlanets) {
      if (p.id === 'lagna') continue;
      calculatedAttributes[p.id] = calculatePlanetAttributes(p.id, p.longitude, p.retrograde || false, p.combust || false, -1, lagnaHseNo);
    }
    setCalculatedPlanetAttributes(calculatedAttributes);

    // Set up D1 and D9 charts
    handleAmshaChange("CHRT001", 1, newBirthDetails);
    handleAmshaChange("CHRT002", 9, newBirthDetails);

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
      // TODO fix it later
      // newAttributes.element = t(starDetails.element);
    }
    setSelectedPlanetAttributes(newAttributes);
    setNewPlanetLocation(normalizeDegrees(location));
    setEditLocation(false);
    setHouseContents(prevContents => {
      let newContents = !prevContents[selectedChartId] ? {} : { ...prevContents[selectedChartId] };
      newContents = getNewHouseContents(newContents, selectedPlanetId, sign.sno + 1, 3, relativeLocation, newAttributes.retrograde || false, newAttributes.combust || false);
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
    const attributes = calculatePlanetAttributes(planetId, planet.location, planet.retrograde || false, planet.combust || false, houseNumber);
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
    setBirthDetails(null);
    setChartAmshas({ "CHRT001": 1, "CHRT002": 9 });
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
          const { ...rest } = prev;
          delete rest[_chartId];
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
      newContents = getNewHouseContents(newContents, planetId, houseIndex, cellIdx, location, retrogradeState[planetId] || false, false);
      return { ...prevContents, [chartId]: newContents };
    });
  };

  useEffect(() => {
    if (!birthLocation) return;
    (async() => {
      console.log("Calculating transit planets position for", transitDateTime);
      const transitPlanets = await calculatePlanetPositions(transitDateTime, birthLocation.latitude, birthLocation.longitude);
    if (transitPlanets) {
      const newTransitBirthDetails: BirthDetails = { planets: transitPlanets, birthDate: transitDateTime };
      handleAmshaChange("CHRT003", 1, newTransitBirthDetails);
    }
    })();
  }, [transitDateTime, birthLocation, calculatePlanetPositions, handleAmshaChange]);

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
          <section className="flex-1 bg-gray-800 p-4 rounded-lg shadow-inner">
            <div className="flex justify-between items-center mb-4">
              <button onClick={resetChart} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">{t('Reset')}</button>
              <div className="flex space-x-2">
                <button onClick={() => setShowBirthDetailsForm(!showBirthDetailsForm)} className={`py-2 px-4 rounded ${showBirthDetailsForm ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Birth Details')}</button>
                <button onClick={() => setShowPlanetAttributes(!showPlanetAttributes)} className={`py-2 px-4 rounded ${showPlanetAttributes ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Planetary Details')}</button>
                <button onClick={() => setShowVimsottariPanel(!showVimsottariPanel)} className={`py-2 px-4 rounded ${showVimsottariPanel ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Vimsottari Dasha')}</button>
                <button onClick={() => setShowChartDetailsPanel(!showChartDetailsPanel)} className={`py-2 px-4 rounded ${showChartDetailsPanel ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('chart_details')}</button>
                <button onClick={() => setShowAshtakavargaPanel(!showAshtakavargaPanel)} className={`py-2 px-4 rounded ${showAshtakavargaPanel ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>{t('Ashtakavarga')}</button>
                <button onClick={() => setIsPlanetsPanelOpen(!isPlanetsPanelOpen)} className={`py-2 px-4 rounded ${isPlanetsPanelOpen ? 'bg-blue-600' : 'bg-gray-600 hover:bg-gray-700'} text-white font-bold`}>
                  <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </button>
              </div>
            </div>
            {showBirthDetailsForm && <BirthDetailsForm onDetailsSubmit={handleBirthDetailsSubmit} />}
            <div className="flex justify-around">
              <h2 className="text-xl font-semibold mb-2 text-center">{t('Birth Chart')}</h2>
              <h2 className="text-xl font-semibold mb-2 text-center">{t('Amsha Chart')}</h2>
              <h2 className="text-xl font-semibold mb-2 text-center">{t('Transit Chart')}</h2>
            </div>
            <div className="flex justify-around">
              <div>
                <div className="flex justify-center mb-2">
                  <select
                    value={chartAmshas["CHRT001"]}
                    onChange={(e) => handleAmshaChange("CHRT001", parseInt(e.target.value), birthDetails)}
                    className="bg-gray-700 text-white p-1 rounded"
                  >
                    {AMSHAS.map(amsha => (
                      <option key={amsha.number} value={amsha.number}>D{amsha.number} - {t(amsha.represents)}</option>
                    ))}
                  </select>
                </div>
                <SouthernChart
                  id="CHRT001"
                  lagnaHouse={lagnaHouse["CHRT001"] || null}
                  houseContents={houseContents["CHRT001"] || {}}
                  toggleRetrograde={toggleRetrograde}
                  handleRasiClick={handleRasiClick}
                  handleHouseClick={handleHouseClick}
                  handlePlanetClick={handlePlanetClick}
                  sarvashtakavarga={ashtakavargaData?.sarvashtakavarga || null}
                />
              </div>
              <div>
                <div className="flex justify-center mb-2">
                  <select
                    value={chartAmshas["CHRT002"]}
                    onChange={(e) => handleAmshaChange("CHRT002", parseInt(e.target.value), birthDetails)}
                    className="bg-gray-700 text-white p-1 rounded"
                  >
                    {AMSHAS.map(amsha => (
                      <option key={amsha.number} value={amsha.number}>D{amsha.number} - {t(amsha.represents)}</option>
                    ))}
                  </select>
                </div>
                <SouthernChart
                  id="CHRT002"
                  lagnaHouse={lagnaHouse["CHRT002"] || null}
                  houseContents={houseContents["CHRT002"] || {}}
                  toggleRetrograde={toggleRetrograde}
                  handleRasiClick={handleRasiClick}
                  handleHouseClick={handleHouseClick}
                  handlePlanetClick={handlePlanetClick}
                  sarvashtakavarga={ashtakavargaData?.sarvashtakavarga || null}
                />
              </div>
              <div>
                <TransitForm transitDateTime={transitDateTime} setTransitDateTime={setTransitDateTime} />
                <SouthernChart
                  id="CHRT003"
                  lagnaHouse={lagnaHouse["CHRT003"] || null}
                  houseContents={houseContents["CHRT003"] || {}}
                  toggleRetrograde={toggleRetrograde}
                  handleRasiClick={handleRasiClick}
                  handleHouseClick={handleHouseClick}
                  handlePlanetClick={handlePlanetClick}
                  sarvashtakavarga={null}
                />
              </div>
            </div>
            {showPlanetAttributes && <PlanetAttributesTable planetAttributes={calculatedPlanetAttributes} />}
            {showVimsottariPanel && vimsottariDasha && birthDetails?.birthDate && <VimsottariDasha dashaPeriods={vimsottariDasha} birthDate={birthDetails.birthDate} />}
            {showAshtakavargaPanel && ashtakavargaData && birthDetails && (
              <Ashtakavarga
                sarvashtakavarga={ashtakavargaData.sarvashtakavarga}
                bhinnaAshtakavargas={ashtakavargaData.bhinnaAshtakavargas}
                lagnaSign={(() => {
                    const lagnaPlanet = birthDetails.planets.find(p => p.id === 'lagna');
                    if (lagnaPlanet) {
                        return Math.floor(lagnaPlanet.longitude / 30) + 1;
                    }
                    return 1; // Default to Aries if not found
                })()}
                planetHouses={ashtakavargaData.planetHouses}
              />
            )}
            {showChartDetailsPanel && birthDetails && <ChartDetails birthDetails={birthDetails} />}
          </section>
          {isPlanetsPanelOpen && (
            <aside className="w-1/6 bg-gray-800 p-4 rounded-lg shadow-inner ml-4 flex flex-col">
              <div className="flex border-b border-gray-700">
                <button
                  onClick={() => setActiveTab('planets')}
                  className={`py-2 px-4 font-semibold ${activeTab === 'planets' ? 'text-white border-b-2 border-blue-500' : 'text-gray-400'}`}
                >
                  {t('Planets')}
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`py-2 px-4 font-semibold ${activeTab === 'details' ? 'text-white border-b-2 border-blue-500' : 'text-gray-400'}`}
                >
                  {t('Details')}
                </button>
              </div>
              <div className="flex-grow overflow-y-auto">
                {activeTab === 'planets' && (
                  <div className="space-y-2 mt-4">
                    {SvPLANETS.map(planet => (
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
                )}
                {activeTab === 'details' && (
                  <div id="details" className="grid grid-cols-2 auto-rows-max gap-x-2 p-2 mt-4">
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
                                    {value.toFixed(4)}
                                    <button onClick={() => { setNewPlanetLocation(parseFloat(value)); setEditLocation(true); }} className="ml-2 bg-transparent text-white text-xs">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
                                      </svg>
                                    </button>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div>
                                {key === 'relativeLocation' && value.toFixed(4)}
                                {key === 'moolatrikona' && t(value.sign)}
                                {(key !== 'moolatrikona' && key !== 'relativeLocation') && (
                                  Array.isArray(value) 
                                  ? value.map(v => t(v)).join(', ') 
                                  : (typeof value !== 'object' ? t(value) : value + '')
                                )}
                              </div>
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
                )}
              </div>
            </aside>
          )}
        </main>
        <footer className="bg-gray-800 p-4 shadow-md mt-4 text-white text-center text-sm">
          <p>Copyright &copy; {new Date().getFullYear()} Sateesh Gampala. All rights reserved.</p>
        </footer>
      </div>
    </DndContext>
  );
}