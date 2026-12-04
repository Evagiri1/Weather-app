const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Get current weather information for a city
export async function getWeather(city) {

  // Check whether an API key is available
  if (!API_KEY) {
    throw new Error("API key is missing. Please add it to your .env file.");
  }

  // Create the weather API URL
  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  // Send a request to the API
  const response = await fetch(url);

  // Check whether the request was successful
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("City not found.");
    }

    if (response.status === 401) {
      throw new Error("Invalid API key or API key not activated yet.");
    }

    throw new Error("Unable to retrieve weather information.");
  }

  // Convert the response into JavaScript data
  const data = await response.json();

  // Return only the information our app needs
  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp,
    humidity: data.main.humidity,
    condition: data.weather[0].description,
    icon: data.weather[0].icon
  };
}
