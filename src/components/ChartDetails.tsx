"use client";

import { useState, useMemo } from "react";

import { BirthDetails } from "@/types";

import { AMSHAS } from "@/util/AmshaChartUtil";

import { HouseAnalyzer } from "@/util/HouseAnalyzer";

import { t } from "@/translations";



interface ChartDetailsProps {

  birthDetails: BirthDetails | null;

}



export const ChartDetails = ({ birthDetails }: ChartDetailsProps) => {
  const [selectedHouse, setSelectedHouse] = useState<number | null>(1);
  const [selectedAmsha, setSelectedAmsha] = useState<number>(1);
  const analysis = useMemo(() => {
    if (birthDetails && selectedHouse) {
      const analysisUtil = new HouseAnalyzer(birthDetails, t);
      return analysisUtil.analyze(selectedHouse, selectedAmsha);
    }
    return "";
  }, [birthDetails, selectedHouse, selectedAmsha]);

  const houses = Array.from({ length: 12 }, (_, i) => i + 1);

  if (!birthDetails) {
    return null;
  }

  return (
    <div className="bg-gray-800 bg-opacity-50 backdrop-blur-md p-4 rounded-lg shadow-lg text-white">
      <h2 className="text-xl font-bold mb-4">{t('chart_details')}</h2>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="font-semibold">{t('houses')}:</span>
        {houses.map((house) => (
          <button
            key={`house-${house}`}
            onClick={() => setSelectedHouse(house)}
            className={`px-2 py-1 text-sm rounded-md transition-colors ${
              selectedHouse === house
                ? "bg-blue-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {`H${house}`}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="font-semibold">{t('divisional_charts')}:</span>
        {AMSHAS.map((amsha) => (
          <button
            key={`amsha-${amsha.abbr}`}
            onClick={() => setSelectedAmsha(amsha.number)}
            className={`px-2 py-1 text-sm rounded-md transition-colors ${
              selectedAmsha === amsha.number
                ? "bg-purple-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {amsha.abbr}
          </button>
        ))}
      </div>

      {selectedHouse && (
        <div className="bg-gray-900 bg-opacity-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">{`${t('house')} ${selectedHouse} ${t('analysis')}`}</h3>
          <p className="text-gray-300 whitespace-pre-wrap">
            {analysis}
          </p>
        </div>
      )}
    </div>
  );
};
