'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './WeatherSearch.module.scss';
import { useAppDispatch, useAppSelector } from '@/lib/hooks';
import { fetchWeather } from '@/lib/features/weather/weatherSlice';

/**
 * WeatherSearch component
 * -----------------------
 * Provides a search form for users to look up weather data by city name.
 * Uses Redux to fetch data and handle loading/error states.
 */

export default function WeatherSearch() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((s) => s.weather);

  const [city, setCity] = useState('');
  const [showError, setShowError] = useState(false);

  /**
   * Handles form submission:
   * - Prevents default page reload
   * - Dispatches a Redux thunk to fetch weather data
   * - Clears the input field
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;
    dispatch(fetchWeather(city));
    setCity('');
  };

  /**
   * Watches the `status` in the Redux store:
   * If fetching fails, show error for 3 seconds.
   */
  useEffect(() => {
    if (status === 'failed') {
      setShowError(true);
      const timer = setTimeout(() => setShowError(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  return (
    <div className={styles.container}>
      <div className={styles.search}>
        <form onSubmit={handleSubmit} className={styles.search__form}>
          <input
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search a place"
            className={styles.search__input}
          />
          <button type="submit" className={styles.search__button}>
            <Image src="/icons/search.svg" alt="search" width={20} height={20} priority />
          </button>
        </form>
      </div>
      <span className={styles.errorMessage}>{showError && <p>{error}</p>}</span>
    </div>
  );
}
