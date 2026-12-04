import { useState, useEffect } from "react";
import { getWeather } from "../services/weatherService";
import WeatherCard from "../components/WeatherCard";

function Home() {

  // List of available cities
  const cities = [
    "Kathmandu,NP",
    "London,GB",
    "New York,US",
    "Tokyo,JP",
    "Sydney,AU"
  ];

  // Store the selected city
  const [selectedCity, setSelectedCity] = useState("Kathmandu,NP");

  // Store the weather information
  const [weather, setWeather] = useState(null);

  // Track loading and error messages
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get the saved temperature unit from Local Storage
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("weather-unit") || "C";
  });

  // Save the temperature preference whenever it changes
  useEffect(() => {
    localStorage.setItem("weather-unit", unit);
  }, [unit]);

  // Fetch weather whenever the selected city changes
  useEffect(() => {

    let isActive = true;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(selectedCity);

        // Update weather only if this request is still active
        if (isActive) {
          setWeather(data);
        }

      } catch (err) {
        if (isActive) {
          setError(err.message);
          setWeather(null);
        }

      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    // Prevent an old request from updating the page
    return () => {
      isActive = false;
    };

  }, [selectedCity]);

  return (
    <div className="home-page">

      {/* Welcome section */}
      <section className="hero-section">
        <p className="small-heading">YOUR DAILY WEATHER GUIDE</p>

        <h1>Check the Weather Anywhere</h1>

        <p>
          Get the latest weather updates for cities around the world.
          Plan your day with SkyCast.
        </p>
      </section>

      {/* Weather dashboard */}
      <section className="dashboard">

        <div className="dashboard-heading">
          <div>
            <h2>Weather Dashboard</h2>
            <p>Check current weather conditions</p>
          </div>

          <span className="live-label">● Live Weather</span>
        </div>

        {/* City selection and temperature preference */}
        <div className="controls">

          <div className="control-group">
            <label htmlFor="city">Select a City</label>

            <select
              id="city"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city.split(",")[0]}
                </option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="unit">Temperature Unit</label>

            <select
              id="unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
            >
              <option value="C">Celsius (°C)</option>
              <option value="F">Fahrenheit (°F)</option>
            </select>
          </div>

        </div>

        {/* Display loading, error, or weather information */}
        <div className="weather-area" aria-live="polite">

          {loading && (
            <p className="message">Loading weather information...</p>
          )}

          {error && (
            <p className="error-message">{error}</p>
          )}

          {!loading && !error && weather && (
            <WeatherCard weather={weather} unit={unit} />
          )}

        </div>

      </section>

      {/* Short information section */}
      <section className="home-info">
        <h2>Weather Updates Made Simple</h2>

        <p>
          SkyCast helps you check temperature, humidity, and weather
          conditions in different cities using live weather data.
        </p>
      </section>

    </div>
  );
}

export default Home;
