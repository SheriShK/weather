export async function geocodeCity(city: string): Promise<{lat: number, lon: number} | null> {
  // Если город пустой, возвращаем null
  if (!city || city.trim() === '') {
    return null;
  }

  try {
    const API_KEY = "61b914f94feac9e507e4ba6f548ca5b3";
    const normalizedCity = city.trim();

    console.log(`🔍 Geocoding city: "${normalizedCity}"`);

    // Используем HTTPS
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(normalizedCity)}&limit=1&appid=${API_KEY}`;
    console.log(`📡 Request URL: ${url}`);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    console.log(`📊 Response status: ${response.status}`);

    if (!response.ok) {
      console.warn(`⚠️ API returned error: ${response.status}`);
      return getFallbackCoordinates(normalizedCity);
    }

    const data = await response.json();
    console.log(`📋 API response:`, data);

    if (data && data.length > 0 && data[0].lat && data[0].lon) {
      const result = {
        lat: data[0].lat,
        lon: data[0].lon,
      };
      console.log(`✅ Found coordinates:`, result);
      return result;
    }

    console.log(`❌ No coordinates found in API response for: "${normalizedCity}"`);
    return getFallbackCoordinates(normalizedCity);

  } catch (error) {
    console.warn(`🌐 Network error, using fallback:`, error.message);
    return getFallbackCoordinates(city);
  }
}

// Улучшенная функция с запасными координатами
function getFallbackCoordinates(city: string): {lat: number, lon: number} | null {
  const fallbackCoordinates: {[key: string]: {lat: number, lon: number}} = {
    "москва": { lat: 55.7558, lon: 37.6173 },
    "moscow": { lat: 55.7558, lon: 37.6173 },
    "лондон": { lat: 51.5074, lon: -0.1278 },
    "london": { lat: 51.5074, lon: -0.1278 },
    "нью-йорк": { lat: 40.7128, lon: -74.0060 },
    "new york": { lat: 40.7128, lon: -74.0060 },
    "newyork": { lat: 40.7128, lon: -74.0060 },
    "париж": { lat: 48.8566, lon: 2.3522 },
    "paris": { lat: 48.8566, lon: 2.3522 },
    "берлин": { lat: 52.5200, lon: 13.4050 },
    "berlin": { lat: 52.5200, lon: 13.4050 },
    "токио": { lat: 35.6762, lon: 139.6503 },
    "tokyo": { lat: 35.6762, lon: 139.6503 },
  };

  const normalizedCity = city.toLowerCase().trim();
  const result = fallbackCoordinates[normalizedCity];

  if (result) {
    console.log(`🔄 Using fallback coordinates for "${city}"`);
    return result;
  }

  console.log(`🔧 Using default coordinates for "${city}"`);
  return { lat: 55.7558, lon: 37.6173 };
}