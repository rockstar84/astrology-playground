// src/components/Ashtakavarga.tsx

import React from 'react';
import { Planet, PLANETS } from '../util/AshtakavargaUtil';
import { SIGNS } from '../data/rasiAttributes';

type Rasi = (typeof SIGNS)[0];

interface AshtakavargaProps {
  sarvashtakavarga: number[];
  bhinnaAshtakavargas: Record<Planet, number[]>;
  lagnaSign: number; // 1-based sign number (sno)
  planetHouses: { [key in Planet]?: number };
}



const Ashtakavarga: React.FC<AshtakavargaProps> = ({ sarvashtakavarga, bhinnaAshtakavargas, lagnaSign, planetHouses }) => {

  const orderedSigns = React.useMemo(() => {
    const signs = [];
    for (let i = 0; i < 12; i++) {
      const signIndex = (lagnaSign - 1 + i) % 12;
      signs.push(SIGNS[signIndex]);
    }
    return signs;
  }, [lagnaSign]);

  const planetColors: { [key in Planet]?: string } = {
    Sun: 'bg-yellow-300 text-gray-900',
    Moon: 'bg-pink-300 text-gray-900',
    Mars: 'bg-red-400 text-white',
    Mercury: 'bg-green-300 text-gray-900',
    Jupiter: 'bg-purple-400 text-white',
    Venus: 'bg-blue-300 text-gray-900',
    Saturn: 'bg-orange-400 text-white',
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 mt-8">
     
      <h4 className="text-lg font-medium mb-2 text-center">Bhinna Ashtakavarga</h4>
        <table className="border bg-gray-600">
            <thead className="bg-gray-800">
              <tr>
                <th className=""></th>
                <th className="px-2 py-2 text-left text-xs font-medium uppercase tracking-wider">Sign</th>
                {orderedSigns.map(r => (
                  <th key={r.sno} className="px-2 py-2 text-center text-xs font-medium uppercase tracking-wider w-10">{r.abbr}</th>
                ))}
                <th className=""></th>
              </tr>
              <tr>
                <th className="px-2 py-2 text-left text-xs font-medium uppercase tracking-wider">Planet</th>
                <th className="px-2 py-2 text-left text-xs font-medium uppercase tracking-wider">House</th>
                {[...Array(12)].map((_, i) => (
                  <th key={i} className="px-2 py-2 text-center text-xs font-medium uppercase tracking-wider w-10">{i+1}</th>
                ))}
                <th className="px-2 py-2 text-center text-xs font-medium uppercase tracking-wider">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-500">
              {PLANETS.map(planet => {
                const colorClass = planetColors[planet] || '';
                const planetHouse = planetHouses[planet];
                const planetSign = planetHouse ? orderedSigns[planetHouse - 1] : null;

                return(
                  <tr key={planet} className="hover:bg-gray-500">
                    <td className={`px-2 py-2 whitespace-nowrap text-sm font-medium ${colorClass}`}>{planet}</td>
                    <td className={`px-2 py-2 whitespace-nowrap text-sm text-center ${colorClass}`}>{planetHouse || '-'}</td>
                    {orderedSigns.map(sign => {
                       const isPlanetSignInThisHouse = planetSign && planetSign.sno === sign.sno;
                       return (
                         <td key={sign.sno} className={`px-2 py-2 whitespace-nowrap text-sm text-center ${isPlanetSignInThisHouse ? colorClass : ''}`}>
                          {bhinnaAshtakavargas[planet][sign.sno - 1]}
                         </td>
                       )
                    })}
                    <td className="px-2 py-2 whitespace-nowrap text-sm text-center font-bold bg-gray-800">{bhinnaAshtakavargas[planet].reduce((a, b) => a + b, 0)}</td>
                  </tr>
                )
              })}
              <tr className="bg-gray-800 font-bold">
                <td className="px-2 py-2 whitespace-nowrap text-sm">Total</td>
                <td className="px-2 py-2"></td> {/* Empty cell for the House column */}
                {orderedSigns.map(sign => (
                    <td key={sign.sno} className={`px-2 py-2 whitespace-nowrap text-sm text-center ${sarvashtakavarga[sign.sno-1] > 28 ? 'text-green-500' : 'text-red-500'}`}>{sarvashtakavarga[sign.sno-1]}</td>
                ))}
                <td className="px-2 py-2 whitespace-nowrap text-sm text-blue-600 text-center font-extrabold">{sarvashtakavarga.reduce((a, b) => a + b, 0)}</td>
              </tr>
            </tbody>
          </table>
    </div>
  );
};

export default Ashtakavarga;
