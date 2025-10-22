'use client';

import { useState, useEffect } from 'react';
import { Loader2, Navigation, AlertCircle } from 'lucide-react';
import { WeatherData, GeocodingResult } from '@/types/weather';
import { getWeatherData, getCurrentLocation } from '@/utils/weatherApi';
import { TemperatureUnit } from '@/utils/temperature';
import CurrentWeather from '@/components/CurrentWeather';
import ForecastCard from '@/components/ForecastCard';
import SearchBar from '@/components/SearchBar';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>('celsius');

  const fetchWeather = async (latitude: number, longitude: number, locationName: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getWeatherData(latitude, longitude, locationName);
      setWeatherData(data);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationSelect = (location: GeocodingResult) => {
    fetchWeather(location.latitude, location.longitude, location.name);
  };

  const handleUseCurrentLocation = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { latitude, longitude } = await getCurrentLocation();
      await fetchWeather(latitude, longitude, 'Your Location');
    } catch (err) {
      setError('Unable to get your location. Please search for a city instead.');
      console.error(err);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Default to New York on initial load
    fetchWeather(40.7128, -74.0060, 'New York');
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Weather Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Get current weather and 5-day forecast for any location
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onLocationSelect={handleLocationSelect} />
          <div className="flex justify-center items-center gap-4 mt-4">
            <button
              onClick={handleUseCurrentLocation}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors shadow-lg hover:shadow-xl"
            >
              <Navigation className="w-5 h-5" />
              Use Current Location
            </button>
            
            {/* Temperature Unit Toggle */}
            <div className="flex items-center bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-gray-200 dark:border-gray-700 overflow-hidden">
              <button
                onClick={() => setTemperatureUnit('celsius')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  temperatureUnit === 'celsius'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                °C
              </button>
              <button
                onClick={() => setTemperatureUnit('fahrenheit')}
                className={`px-6 py-3 font-semibold transition-colors ${
                  temperatureUnit === 'fahrenheit'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                °F
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 max-w-2xl mx-auto">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700 dark:text-red-300">{error}</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-4" />
            <p className="text-gray-600 dark:text-gray-300 text-lg">Loading weather data...</p>
          </div>
        )}

        {/* Weather Content */}
        {!isLoading && weatherData && (
          <div className="space-y-8">
            {/* Current Weather */}
            <CurrentWeather data={weatherData} unit={temperatureUnit} />

            {/* 5-Day Forecast */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                5-Day Forecast
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {weatherData.daily.time.slice(1, 6).map((date, index) => (
                  <ForecastCard
                    key={date}
                    date={date}
                    maxTemp={weatherData.daily.temperatureMax[index + 1]}
                    minTemp={weatherData.daily.temperatureMin[index + 1]}
                    weatherCode={weatherData.daily.weatherCode[index + 1]}
                    unit={temperatureUnit}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>Weather data provided by Open-Meteo API</p>
        </footer>
      </div>

      {/* Chatbot */}
      <Chatbot />
    </main>
  );
}
