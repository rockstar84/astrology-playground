"use client";

import { useState } from 'react';
import { t } from '../translations';

interface TransitFormProps {
  transitDateTime: Date;
  setTransitDateTime: (date: Date) => void;
}

const TransitForm = ({ transitDateTime, setTransitDateTime }: TransitFormProps) => {
  const [date, setDate] = useState(transitDateTime.toISOString().split('T')[0]);
  const [time, setTime] = useState(transitDateTime.toTimeString().split(' ')[0]);
  const [period, setPeriod] = useState<string>("year");

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
  };

  const handleBlur = () => {
    const newDateTime = new Date(`${date}T${time}`);
    setTransitDateTime(newDateTime);
  };

  const handlePeriodChange = (direction: 'add' | 'subtract') => {
    const newDateTime = new Date(transitDateTime);
    const amount = direction === 'add' ? 1 : -1;

    switch (period) {
      case 'year':
        newDateTime.setFullYear(newDateTime.getFullYear() + amount);
        break;
      case 'month':
        newDateTime.setMonth(newDateTime.getMonth() + amount);
        break;
      case 'day':
        newDateTime.setDate(newDateTime.getDate() + amount);
        break;
      case 'hour':
        newDateTime.setHours(newDateTime.getHours() + amount);
        break;
      case 'minute':
        newDateTime.setMinutes(newDateTime.getMinutes() + amount);
        break;
      case 'second':
        newDateTime.setSeconds(newDateTime.getSeconds() + amount);
        break;
      default:
        break;
    }

    setTransitDateTime(newDateTime);
    setDate(newDateTime.toISOString().split('T')[0]);
    setTime(newDateTime.toTimeString().split(' ')[0]);
  };

  return (
    <div className="mb-2 flex justify-around gap-2">
      <input
        type="date"
        id="date"
        name="date"
        value={date}
        onChange={handleDateChange}
        onBlur={handleBlur}
        style={{ colorScheme: 'dark' }}
        className="bg-gray-700 rounded-md px-2 text-xs text-white w-30 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="time"
        id="time"
        name="time"
        value={time}
        onChange={handleTimeChange}
        onBlur={handleBlur}
        step="1"
        style={{ colorScheme: 'dark' }}
        className="bg-gray-700 rounded-md px-2 text-xs text-white w-30 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <div>
        <button
          onClick={() => handlePeriodChange('subtract')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md"
        >
          &#x23F7;
        </button>
        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="bg-gray-700 text-white px-1 pb-1 pt-2 mx-1 rounded text-xs"
        >
          <option value="year">{t('Year')}</option>
          <option value="month">{t('Month')}</option>
          <option value="day">{t('Day')}</option>
          <option value="hour">{t('Hour')}</option>
          <option value="minute">{t('Minute')}</option>
          <option value="second">{t('Second')}</option>
        </select>
        <button
          onClick={() => handlePeriodChange('add')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md"
        >
          &#x23F6;
        </button>
      </div>
    </div>
  );
};

export default TransitForm;