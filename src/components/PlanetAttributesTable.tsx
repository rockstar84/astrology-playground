import React from 'react';
import { PlanetAttributes, PLANETS } from '@/data/planetAttributes';
import { t, TranslationKey } from '../translations';
import { formatDegrees } from '@/util/calcUtil';

interface PlanetAttributesTableProps {
  planetAttributes: { [key: string]: PlanetAttributes } | null;
}

const PlanetAttributesTable: React.FC<PlanetAttributesTableProps> = ({ planetAttributes }) => {
  if (!planetAttributes) {
    return null;
  }

  const orderedPlanetIds = PLANETS.map(p => p.id);

  return (
    <div className="overflow-x-auto bg-gray-800/50 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-700 mt-8">
      <h3 className="text-xl font-semibold mb-4 text-white">{t('Planetary Details')}</h3>
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-700">
          <tr>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Planet')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Sign')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Sign') + ' ' + t('Location')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('House')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Star')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Pada')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('StarLord')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('PadaLord')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Aspect')}</th>
            <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">{t('Location')}</th>
          </tr>
        </thead>
        <tbody className="bg-gray-800 divide-y divide-gray-700">
          {orderedPlanetIds.map((planetId) => {
            const attrs = planetAttributes[planetId];
            if (!attrs) return null; // Skip if planet data is not available

            return (
              <tr key={planetId} className="hover:bg-gray-700">
                <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-white">{t(planetId as TranslationKey) + (attrs.retrograde ? '*' : '') + (attrs.combust ? '^' : '')}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{t(attrs.sign as TranslationKey)}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{formatDegrees(attrs.relativeLocation)}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{attrs.house}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{t(attrs.star as TranslationKey)}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{attrs.pada}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{t(attrs.starLord as TranslationKey)}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{t(attrs.padaLord as TranslationKey)}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{attrs.aspect.join(', ')}</td>
                <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-300">{attrs.location.toFixed(2)}°</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PlanetAttributesTable;
