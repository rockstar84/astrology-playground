"use client";

import { PlanetNatalPosition } from '@/types';
import { useState } from 'react';
import { usePlanetCalculator } from '../hooks/usePlanetCalculator';
import { t } from '../translations';

const BirthDetailsForm = ({ onDetailsSubmit }: { onDetailsSubmit: (natalPlanets: PlanetNatalPosition[], latitude: number, longitude: number, birthDate: Date) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'male',
    date: '1984-12-07',
    time: '',
    daylightSaving: false,
    place: '',
    latitude: 0,
    longitude: 0,
    timezoneOffset: 0,
  });

  const { calculatePlanetPositions } = usePlanetCalculator();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prevData) => ({
        ...prevData,
        [name]: checked,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Mock formData
    const data = [{
      name: 'sri',
      date: '1984-12-07',
      time: '15:57:00',
      latitude: 17.01,
      longitude: 81.86,
    },{
      name: 'kas book p 36',
      date: '1961-10-26',
      time: '04:15:00',
      latitude: 21.09,
      longitude: 79.06,
    },{
      name: 'kas book p 242',
      date: '1972-06-23',
      time: '01:10:00',
      latitude: 17.7,
      longitude: 74.0,
    }];
    const mockFormData = data[2];
    const birthDate = new Date(`${mockFormData.date}T${mockFormData.time}Z`);
    console.log("Calculating natal planets position for", birthDate, mockFormData.latitude, mockFormData.longitude);
    const planetPositions = await calculatePlanetPositions(birthDate, mockFormData.latitude, mockFormData.longitude);
    if (planetPositions) {
      onDetailsSubmit(planetPositions, mockFormData.latitude, mockFormData.longitude, birthDate);
    }
    // const birthDate = new Date(`${formData.date}T${formData.time}Z`);
    // const planetPositions = await calculatePlanetPositions(birthDate, formData.latitude, formData.longitude);
    // if (planetPositions) {
    //   onDetailsSubmit(planetPositions, formData.latitude, formData.longitude, birthDate);
    // }
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gray-700 mb-8 absolute">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="flex flex-col md:col-span-4">
            <label htmlFor="name" className="text-sm font-medium text-gray-300 mb-1">{t('Name')}</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('Enter your name')}
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="gender" className="text-sm font-medium text-gray-300 mb-1">{t('Gender')}</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="male">{t('Male')}</option>
              <option value="female">{t('Female')}</option>
              <option value="other">{t('Other')}</option>
            </select>
          </div>
          <div className="flex flex-col col-span-2">
            <label htmlFor="date" className="text-sm font-medium text-gray-300 mb-1">{t('Date of Birth')}</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={{ colorScheme: 'dark' }}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col col-span-2">
            <label htmlFor="time" className="text-sm font-medium text-gray-300 mb-1">{t('Time of Birth')}</label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              step="1"
              style={{ colorScheme: 'dark' }}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center md:col-span-2 mt-5">
            <input
              type="checkbox"
              id="daylightSaving"
              name="daylightSaving"
              checked={formData.daylightSaving}
              onChange={handleChange}
              className="h-4 w-4 bg-gray-900 border-gray-700 rounded text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="daylightSaving" className="ml-2 text-sm font-medium text-gray-300">{t('Daylight Saving')}</label>
          </div>
          <div className="flex flex-col col-span-4">
            <label htmlFor="place" className="text-sm font-medium text-gray-300 mb-1">{t('Place of Birth')}</label>
            {/* <LoadScript googleMapsApiKey={G_KEY_1} libraries={['places']}>
              <LocationSearch updateLocation={updateLocation} />
            </LoadScript> */}
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="latitude" className="text-sm font-medium text-gray-300 mb-1">{t('Latitude')}</label>
            <input
              type="number"
              id="latitude"
              name="latitude"
              value={formData.latitude || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('Latitude')}
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="longitude" className="text-sm font-medium text-gray-300 mb-1">{t('Longitude')}</label>
            <input
              type="number"
              id="longitude"
              name="longitude"
              value={formData.longitude || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('Longitude')}
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="timezoneOffset" className="text-sm font-medium text-gray-300 mb-1">{t('Timezone Offset')}</label>
            <input
              type="number"
              id="timezoneOffset"
              name="timezoneOffset"
              value={formData.timezoneOffset || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t('Timezone Offset (Minutes)')}
            />
          </div>
          <div className="mt-6 text-center md:col-span-1">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors duration-300">
              {t('Submit')}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BirthDetailsForm;