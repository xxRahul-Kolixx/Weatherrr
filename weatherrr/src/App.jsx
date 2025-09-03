import { useState } from "react";
import axios from "axios";

function App() {
  // State variables
  const [city, setCity] = useState(""); // city entered by user
  const [weather, setWeather] = useState(null); // API response
  const [error, setError] = useState(null); // error messages

  // Fetch weather when user clicks "Get Weather"
  const getWeather = async () => {
    if (!city) return; // stop if no city entered
    try {
      setError(null); // reset errors
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      const response = await axios.get(url);
      setWeather(response.data); // save weather data
    } catch (err) {
      setError("City not found. Please try again.");
      setWeather(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🌤️ Weatherrr</h1>
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", fontSize: "16px" }}
      />
      <button
        onClick={getWeather}
        style={{ marginLeft: "10px", padding: "10px" }}
      >
        Get Weather
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "20px" }}>
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p>{weather.weather[0].description}</p>
          <p>🌡 {weather.main.temp} °C</p>
          <p>💨 {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
