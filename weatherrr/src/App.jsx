import { useState } from "react";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const getWeather = async () => {
    if (!city) return;
    try {
      setError(null);
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await axios.get(url);
      setWeather(response.data);
    } catch (err) {
      setError("City not found. Please try again.");
      setWeather(null);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // centers horizontally
        alignItems: "center", // centers vertically
        height: "100vh", // full screen height
        background: "#f0f4f8", // light background (optional)
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          borderRadius: "10px",
          background: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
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
    </div>
  );
}

export default App;
