/**
 * formatTime
 * -----------
 *
 * Converts a UTC time to a city-specific time based on its timezone offset.
 *
 * @param timezone - Timezone offset in seconds from UTC (as provided by OpenWeather API)
 * @returns A string representing the local time in HH:MM format
 */

export const formatTime = (timezone: number): string => {
  const utcTime = new Date();
  const cityTime = new Date(utcTime.getTime() + timezone * 1000);

  const hours = cityTime.getUTCHours().toString().padStart(2, '0');
  const minutes = cityTime.getUTCMinutes().toString().padStart(2, '0');

  return `${hours}:${minutes}`;
};
