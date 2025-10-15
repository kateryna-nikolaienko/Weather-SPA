'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './WeatherCard.module.scss';
import { WeatherCardType } from '@/lib/types/WeatherCardType';
import { useAppDispatch } from '@/lib/hooks';
import { fetchWeather, removeCity } from '@/lib/features/weather/weatherSlice';
import { CloseButton } from './CloseButton';
import { UpdateButton } from './UpdateButton';
import { formatTime } from '@/lib/utils/formatTime';

interface WeatherCardProps {
  weather: WeatherCardType;
}

/**
 * WeatherCard component
 * -----------------------
 *
 * This component displays detailed weather information for a single city.
 * It supports interactive actions such as:
 * - Removing a city from the weather list.
 * - Updating the city’s weather data.
 * - Flipping the card to view additional weather details.
 *
 * The component uses Redux dispatchers to trigger state updates
 * (via `fetchWeather` and `removeCity`) and presents data visually
 * using a front and back card design.
 */

export default function WeatherCard({ weather }: WeatherCardProps) {
  const dispatch = useAppDispatch();
  const [flipped, setFlipped] = useState(false);

  /**
   * Removes a city from the weather list by dispatching the removeCity action.
   */
  const handleRemoveCity = (cityName: string) => {
    dispatch(removeCity(cityName));
  };

  /**
   * Updates the weather data for the specified city by dispatching fetchWeather.
   */
  const updateWeather = (cityName: string) => {
    dispatch(fetchWeather(cityName));
  };

  return (
    // Clicking the card toggles between the front and back sides.
    <div
      className={`${styles.card} ${flipped ? styles.card__flipped : ''}`}
      onClick={() => setFlipped(!flipped)}
      data-testid="weather-card"
    >
      <div className={styles.card__inner}>
        <div className={styles.card__frontSide}>
          <div className={styles.card__top}>
            <h3>
              {weather.name}, {weather.sys.country}
            </h3>
            <CloseButton
              onClick={() => handleRemoveCity(weather.name)}
              className={styles.card__closeButton}
            />
          </div>
          <div className={styles.card__info}>
            <p>Time: {formatTime(weather.timezone)}</p>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Weather conditions: {weather.weather[0].description}</p>
            <p>Wind: {weather.wind.speed} m/s</p>
          </div>
          <Image
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
            width={80}
            height={80}
          />
          <UpdateButton
            onClick={() => updateWeather(weather.name)}
            className={styles.card__updateButton}
          />
        </div>

        {/* Back side — shows additional weather metrics */}
        <div className={styles.card__backSide}>
          <div className={styles.card__info}>
            <p>Minimum temperature: {weather.main.temp_min}°C</p>
            <p>Maximum temperature: {weather.main.temp_max}°C</p>
            <p>Feels like: {weather.main.feels_like}°C</p>
            <p>Humidity: {weather.main.humidity} %</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
            <p>Sea level: {weather.main.sea_level} hPa</p>
            <p>Ground level: {weather.main.grnd_level} hPa</p>
            <p>Visibility: {weather.visibility / 1000} km</p>
            <p>Wind speed: {weather.wind.speed} m/s</p>
            <p>Wind direction: {weather.wind.deg}°</p>
          </div>
          <UpdateButton
            onClick={() => updateWeather(weather.name)}
            className={styles.card__updateButton}
          />
        </div>
      </div>
    </div>
  );
}
