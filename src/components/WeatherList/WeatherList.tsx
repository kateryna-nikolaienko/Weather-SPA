'use client';

import { useAppSelector } from '@/lib/hooks';
import WeatherCard from '../WeatherCard/WeatherCard';
import styles from './WeatherList.module.scss';

/**
 * WeatherList component
 * -----------------------
 * This component is responsible for displaying a list of weather cards,
 * where each card represents the current weather information for a city.
 */

export default function WeatherList() {
  // Access the weather data from the Redux store.
  const { data: weatherList } = useAppSelector((s) => s.weather);

  // Show a placeholder message when no data is available.
  if (!weatherList || weatherList.length === 0) {
    return (
      <p className={styles.noWeatherData} data-testid="no-weather-data">
        No weather data
      </p>
    );
  }

  return (
    <div className={styles.list}>
      {weatherList.map((weather) => (
        <WeatherCard key={weather.id} weather={weather} />
      ))}
    </div>
  );
}
