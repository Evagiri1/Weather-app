function WeatherCard({ weather, unit }) {
  // Convert Celsius to Fahrenheit when needed
  const temperature =
    unit === "C"
      ? weather.temperature
      : (weather.temperature * 9) / 5 + 32;

  return (
    <div className="weather-card">

      {/* City information */}
      <div className="weather-location">
        <h2>{weather.city}, {weather.country}</h2>
        <p>Current Weather</p>
      </div>

      {/* Weather icon and temperature */}
      <div className="weather-main">
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.condition}
        />

        <div>
          <h1>
            {Math.round(temperature)}°{unit}
          </h1>
          <p className="condition">
            {weather.condition}
          </p>
        </div>
      </div>

      {/* Additional weather details */}
      <div className="weather-details">

        <div className="weather-detail">
          <span>💧</span>
          <div>
            <p>Humidity</p>
            <h3>{weather.humidity}%</h3>
          </div>
        </div>

        <div className="weather-detail">
          <span>🌡️</span>
          <div>
            <p>Temperature</p>
            <h3>{Math.round(temperature)}°{unit}</h3>
          </div>
        </div>

      </div>
    </div>
  );
}

export default WeatherCard;
