"use client";

import { useState } from 'react';
import { LoadScript } from "@react-google-maps/api";
import LocationSearch from './LocationSearch';

const G_KEY_1 = "AIzaSyBpOA2UZBjdKZSFaXhx7oSSd7focEkKiK8";

const BirthDetailsForm = () => {
  const [address, setAddress] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    gender: 'male',
    date: '',
    time: '',
    daylightSaving: false,
    place: '',
    latitude: null,
    longitude: null,
    timezoneOffset: null,
  });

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

  const updateLocation = (loc: {location: string, lat: number, lng: number, utc_offset_minutes: number}) => {
    console.log("In updateLocation:", loc);
    setFormData((prevData) => ({
      ...prevData,
      latitude: loc.lat,
      longitude: loc.lng,
      timezoneOffset: loc.utc_offset_minutes,
      place: loc.location,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gray-700 mb-8">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="flex flex-col md:col-span-4">
            <label htmlFor="name" className="text-sm font-medium text-gray-300 mb-1">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="gender" className="text-sm font-medium text-gray-300 mb-1">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="flex flex-col col-span-2">
            <label htmlFor="date" className="text-sm font-medium text-gray-300 mb-1">Date of Birth</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              style={{colorScheme: 'dark'}}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col col-span-2">
            <label htmlFor="time" className="text-sm font-medium text-gray-300 mb-1">Time of Birth</label>
            <input
              type="time"
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              step="1"
              style={{colorScheme: 'dark'}}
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
            <label htmlFor="daylightSaving" className="ml-2 text-sm font-medium text-gray-300">Daylight Saving</label>
          </div>
          <div className="flex flex-col col-span-4">
            <label htmlFor="place" className="text-sm font-medium text-gray-300 mb-1">Place of Birth</label>
            <LoadScript googleMapsApiKey={G_KEY_1} libraries={['places']}>
              <LocationSearch updateLocation={updateLocation} />
            </LoadScript>
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="latitude" className="text-sm font-medium text-gray-300 mb-1">Latitude</label>
            <input
              type="number"
              id="latitude"
              name="latitude"
              value={formData.latitude || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Latitude"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="longitude" className="text-sm font-medium text-gray-300 mb-1">Longitude</label>
            <input
              type="number"
              id="longitude"
              name="longitude"
              value={formData.longitude || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Longitude"
            />
          </div>
          <div className="flex flex-col md:col-span-2">
            <label htmlFor="timezoneOffset" className="text-sm font-medium text-gray-300 mb-1">Timezone Offset</label>
            <input
              type="number"
              id="timezoneOffset"
              name="timezoneOffset"
              value={formData.timezoneOffset || ''}
              onChange={handleChange}
              className="bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Timezone Offset (Minutes)"
            />
          </div>
          <div className="mt-6 text-center md:col-span-1">
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors duration-300">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BirthDetailsForm;
