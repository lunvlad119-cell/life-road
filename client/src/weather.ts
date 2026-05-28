import type { WeatherData } from './store';

const API_KEY = 'ad09675fceb85c37c197e8e7a41ba81a';

export async function fetchWeather(city: string): Promise<WeatherData | null> {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      description: data.weather[0]?.description || '',
      icon: data.weather[0]?.icon || '01d',
      windSpeed: data.wind?.speed || 0,
      humidity: data.main?.humidity || 0,
      clouds: data.clouds?.all || 0,
      main: data.weather[0]?.main || '',
      cityName: data.name,
      sunrise: data.sys?.sunrise || 0,
      sunset: data.sys?.sunset || 0,
    };
  } catch {
    return null;
  }
}

export function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' | 'sunset' {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 20) return 'sunset';
  if (h >= 20 && h < 23) return 'evening';
  return 'night';
}

export function getWeatherGradient(weather: WeatherData | null, timeOfDay: string): string {
  if (!weather) return 'from-slate-900 via-indigo-950 to-slate-900';
  
  const w = weather.main.toLowerCase();
  const isNight = timeOfDay === 'night' || timeOfDay === 'evening';

  if (w.includes('rain') || w.includes('drizzle')) {
    return isNight 
      ? 'from-slate-950 via-blue-950 to-gray-950'
      : 'from-slate-800 via-blue-900 to-gray-800';
  }
  if (w.includes('snow')) {
    return isNight
      ? 'from-slate-900 via-blue-950 to-indigo-950'
      : 'from-blue-100 via-slate-200 to-blue-200';
  }
  if (w.includes('cloud')) {
    return isNight
      ? 'from-gray-950 via-slate-900 to-gray-950'
      : 'from-slate-700 via-gray-700 to-slate-600';
  }
  if (w.includes('clear')) {
    if (timeOfDay === 'sunset') return 'from-orange-900 via-rose-900 to-purple-950';
    if (isNight) return 'from-indigo-950 via-slate-950 to-blue-950';
    return 'from-sky-700 via-blue-800 to-indigo-900';
  }
  
  return 'from-slate-900 via-indigo-950 to-slate-900';
}

export function getWeatherEmoji(main: string): string {
  const w = main.toLowerCase();
  if (w.includes('rain') || w.includes('drizzle')) return '🌧️';
  if (w.includes('snow')) return '❄️';
  if (w.includes('cloud')) return '☁️';
  if (w.includes('clear')) return '☀️';
  if (w.includes('thunder')) return '⛈️';
  if (w.includes('fog') || w.includes('mist') || w.includes('haze')) return '🌫️';
  return '🌤️';
}
