import { useState } from "react";
import axios from "axios";
import "./App.css";

const API_KEY = "YOUR_API_KEY_HERE";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (city.trim() === "") {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setError("");
    setWeather(null);

    axios
      .get(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      )
      .then((response) => {
        if (response.data.length === 0) {
          throw new Error("City not found.");
        }

        return response.data[0];
      })
      .then((cityData) => {
        return axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${cityData.lat}&lon=${cityData.lon}&appid=${API_KEY}&units=metric`
        );
      })
      .then((response) => {
        setWeather(response.data);
      })
      .catch(() => {
        setError("Could not find weather for this city.");
      });
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Weather App 🌤️</h1>

        <p>Enter a city name to check the current weather.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Example: Manama"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {error && <p className="error">{error}</p>}

        {weather && (
          <div className="weather">
            <h2>{weather.name}</h2>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Condition: {weather.weather[0].description}</p>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;