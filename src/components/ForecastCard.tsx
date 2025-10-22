import { getWeatherInfo } from '@/utils/weatherCodes';
import { convertTemperature, TemperatureUnit } from '@/utils/temperature';

interface ForecastCardProps {
  date: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  unit: TemperatureUnit;
}

export default function ForecastCard({ date, maxTemp, minTemp, weatherCode, unit }: ForecastCardProps) {
  const weatherInfo = getWeatherInfo(weatherCode);
  const dateObj = new Date(date);
  const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
  const monthDay = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const convertedMaxTemp = convertTemperature(maxTemp, unit);
  const convertedMinTemp = convertTemperature(minTemp, unit);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
      <div className="text-center">
        <div className="font-semibold text-lg text-gray-800 dark:text-gray-100 mb-1">
          {dayName}
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {monthDay}
        </div>
        
        <div className="text-6xl mb-4">
          {weatherInfo.icon}
        </div>
        
        <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          {weatherInfo.description}
        </div>
        
        <div className="flex justify-center items-center gap-3">
          <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {Math.round(convertedMaxTemp)}°
          </div>
          <div className="text-xl text-gray-400 dark:text-gray-500">
            {Math.round(convertedMinTemp)}°
          </div>
        </div>
      </div>
    </div>
  );
}
