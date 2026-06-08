// Weather-based filtering logic
// Get current weather conditions and determine which sports should be available

const WEATHER_FILTERS = {
  // If raining, hide outdoor activities
  rain: {
    disabledSports: ['climbing', 'skateboard', 'parkour', 'kayaking', 'swimming', 'hiking', 'mtb'],
    disabledCategories: ['outdoor', 'water'],
    reason: 'Too wet/slippery conditions',
  },
  // If very windy, filter water sports
  highWind: {
    disabledSports: ['kayaking'],
    recommendedSports: ['skateboard', 'kitesurfing'],
    reason: 'High wind conditions',
  },
  // If very hot, filter intense outdoor activities
  extremeHeat: {
    disabledSports: ['hiking', 'running'],
    reason: 'Too hot for outdoor activities',
  },
  // If too cold, filter water sports
  extremeCold: {
    disabledSports: ['swimming', 'kayaking', 'water_sports'],
    reason: 'Water too cold',
  },
};

/**
 * Fetch weather data from OpenWeatherMap
 * Returns: { temp, feelsLike, weather, wind, humidity }
 */
export const fetchWeather = async (lat, lon, apiKey) => {
  if (!apiKey) {
    console.warn('Weather API key not provided - skipping weather filtering');
    return null;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
    );
    if (!response.ok) throw new Error('Weather API error');
    return await response.json();
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
};

/**
 * Filter sports based on current weather conditions
 */
export const filterSportsByWeather = (sports, weatherData) => {
  if (!weatherData) return sports;

  const temp = weatherData.main?.temp || 20;
  const windSpeed = weatherData.wind?.speed || 0;
  const humidity = weatherData.main?.humidity || 50;
  const weatherMain = weatherData.weather?.[0]?.main || '';
  const isRaining = weatherMain === 'Rain' || weatherMain === 'Drizzle' || weatherMain === 'Thunderstorm';
  const isSnowing = weatherMain === 'Snow';

  return sports
    .map((sport) => {
      let reasons = [];

      // Rain filter
      if (isRaining) {
        if (
          sport.category === 'outdoor' ||
          sport.category === 'water' ||
          ['climbing', 'skateboard', 'parkour'].some((s) => sport.name.toLowerCase().includes(s))
        ) {
          reasons.push(WEATHER_FILTERS.rain.reason);
        }
      }

      // Wind filter
      if (windSpeed > 25) {
        if (['kayaking', 'swimming'].some((s) => sport.name.toLowerCase().includes(s))) {
          reasons.push(WEATHER_FILTERS.highWind.reason);
        }
      }

      // Heat filter
      if (temp > 35) {
        if (['hiking', 'running', 'outdoor'].some((s) => sport.name.toLowerCase().includes(s) || sport.category === 'outdoor')) {
          reasons.push(WEATHER_FILTERS.extremeHeat.reason);
        }
      }

      // Cold filter
      if (temp < 10) {
        if (['swimming', 'kayaking', 'water'].some((s) => sport.name.toLowerCase().includes(s) || sport.category === 'water')) {
          reasons.push(WEATHER_FILTERS.extremeCold.reason);
        }
      }

      return {
        ...sport,
        weather_disabled: reasons.length > 0,
        weather_reasons: reasons,
      };
    })
    .filter((sport) => !sport.weather_disabled);
};

/**
 * Get weather condition badge info
 */
export const getWeatherInfo = (weatherData) => {
  if (!weatherData) return null;

  return {
    temp: Math.round(weatherData.main?.temp || 20),
    description: weatherData.weather?.[0]?.main || 'Unknown',
    windSpeed: Math.round(weatherData.wind?.speed || 0),
    humidity: weatherData.main?.humidity || 0,
  };
};
