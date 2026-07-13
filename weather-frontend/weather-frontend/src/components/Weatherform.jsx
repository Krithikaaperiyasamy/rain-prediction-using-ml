import { useState } from "react";
import "../App.css";

function WeatherForm() {
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("Sydney");
  const [minTemp, setMinTemp] = useState("");
  const [maxTemp, setMaxTemp] = useState("");
  const [rainfall, setRainfall] = useState("");
  const [evaporation, setEvaporation] = useState("");
  const [sunshine, setSunshine] = useState("");
  const [windGustDir, setWindGustDir] = useState("N");
  const [windGustSpeed, setWindGustSpeed] = useState("");
  const [windDir9am, setWindDir9am] = useState("N");
  const [windDir3pm, setWindDir3pm] = useState("N");
  const [windSpeed9am, setWindSpeed9am] = useState("");
  const [windSpeed3pm, setWindSpeed3pm] = useState("");
  const [humidity9am, setHumidity9am] = useState("");
  const [humidity3pm, setHumidity3pm] = useState("");
  const [pressure9am, setPressure9am] = useState("");
  const [pressure3pm, setPressure3pm] = useState("");
  const [cloud9am, setCloud9am] = useState("");
  const [cloud3pm, setCloud3pm] = useState("");
  const [temp9am, setTemp9am] = useState("");
  const [temp3pm, setTemp3pm] = useState("");
  const [rainToday, setRainToday] = useState("No");

  const windDirections = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];

  const locations = [
    "Adelaide", "Albany", "Albury", "AliceSprings", "BadgerysCreek", "Ballarat",
    "Bendigo", "Brisbane", "Cairns", "Canberra", "Cobar", "CoffsHarbour",
    "Dartmoor", "Darwin", "GoldCoast", "Hobart", "Katherine", "Launceston",
    "Melbourne", "MelbourneAirport", "Mildura", "Moree", "MountGambier",
    "MountGinini", "Newcastle", "Nhil", "NorahHead", "NorfolkIsland",
    "Nuriootpa", "PearceRAAF", "Penrith", "Perth", "PerthAirport", "Portland",
    "Richmond", "Sale", "SalmonGums", "Sydney", "SydneyAirport", "Townsville",
    "Tuggeranong", "Uluru", "WaggaWagga", "Walpole", "Watsonia", "Williamtown",
    "Witchcliffe", "Wollongong", "Woomera"
  ];

  function validate() {
    const newErrors = {};

    if (!date) newErrors.date = "Date is required";

    if (minTemp === "") newErrors.minTemp = "Required";
    if (maxTemp === "") newErrors.maxTemp = "Required";
    if (minTemp !== "" && maxTemp !== "" && Number(minTemp) > Number(maxTemp)) {
      newErrors.minTemp = "Min temp can't be higher than max temp";
    }

    if (humidity9am !== "" && (Number(humidity9am) < 0 || Number(humidity9am) > 100)) {
      newErrors.humidity9am = "Must be between 0 and 100";
    }
    if (humidity3pm !== "" && (Number(humidity3pm) < 0 || Number(humidity3pm) > 100)) {
      newErrors.humidity3pm = "Must be between 0 and 100";
    }

    if (cloud9am !== "" && (Number(cloud9am) < 0 || Number(cloud9am) > 8)) {
      newErrors.cloud9am = "Must be between 0 and 8";
    }
    if (cloud3pm !== "" && (Number(cloud3pm) < 0 || Number(cloud3pm) > 8)) {
      newErrors.cloud3pm = "Must be between 0 and 8";
    }

    if (pressure9am !== "" && (Number(pressure9am) < 900 || Number(pressure9am) > 1100)) {
      newErrors.pressure9am = "Should be around 900\u20131100 hPa";
    }
    if (pressure3pm !== "" && (Number(pressure3pm) < 900 || Number(pressure3pm) > 1100)) {
      newErrors.pressure3pm = "Should be around 900\u20131100 hPa";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handlePredict() {
    if (!validate()) {
      return;
    }

    const payload = {
      Date: date,
      Location: location,
      MinTemp: Number(minTemp),
      MaxTemp: Number(maxTemp),
      Rainfall: Number(rainfall),
      Evaporation: Number(evaporation),
      Sunshine: Number(sunshine),
      WindGustDir: windGustDir,
      WindGustSpeed: Number(windGustSpeed),
      WindDir9am: windDir9am,
      WindDir3pm: windDir3pm,
      WindSpeed9am: Number(windSpeed9am),
      WindSpeed3pm: Number(windSpeed3pm),
      Humidity9am: Number(humidity9am),
      Humidity3pm: Number(humidity3pm),
      Pressure9am: Number(pressure9am),
      Pressure3pm: Number(pressure3pm),
      Cloud9am: Number(cloud9am),
      Cloud3pm: Number(cloud3pm),
      Temp9am: Number(temp9am),
      Temp3pm: Number(temp3pm),
      RainToday: rainToday,
    };
    console.log(payload);

    try {
      const response = await fetch("https://relay-backend-86139288264.us-central1.run.app/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      setResult(data.predictions[0]);
    } catch (error) {
      console.error("Prediction failed:", error);
    }
  }
  function handleReset() {
  setDate("");
  setLocation("Sydney");
  setMinTemp("");
  setMaxTemp("");
  setRainfall("");
  setEvaporation("");
  setSunshine("");
  setWindGustDir("N");
  setWindGustSpeed("");
  setWindDir9am("N");
  setWindDir3pm("N");
  setWindSpeed9am("");
  setWindSpeed3pm("");
  setHumidity9am("");
  setHumidity3pm("");
  setPressure9am("");
  setPressure3pm("");
  setCloud9am("");
  setCloud3pm("");
  setTemp9am("");
  setTemp3pm("");
  setRainToday("No");
  setErrors({});
  setResult(null);
}

  return (
    <form className="weather-form">
      <h1 className="weather-form-title">🌦️ Rain Tomorrow Prediction</h1>
      <p className="weather-form-subtitle">Enter today's readings to predict tomorrow's rain</p>

      <div className="form-section section-general">
        <h2>General Information</h2>
        <div className="field-row">
          <div className="field">
            <label>Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>
          <div className="field">
            <label>Location</label>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="form-section section-temp">
        <h2>Temperature</h2>
        <div className="field-row">
          <div className="field">
            <label>Min Temperature (°C)</label>
            <input type="number" value={minTemp} onChange={(e) => setMinTemp(e.target.value)} />
            {errors.minTemp && <span className="field-error">{errors.minTemp}</span>}
          </div>
          <div className="field">
            <label>Max Temperature (°C)</label>
            <input type="number" value={maxTemp} onChange={(e) => setMaxTemp(e.target.value)} />
            {errors.maxTemp && <span className="field-error">{errors.maxTemp}</span>}
          </div>
          <div className="field">
            <label>Temp at 9am (°C)</label>
            <input type="number" value={temp9am} onChange={(e) => setTemp9am(e.target.value)} />
          </div>
          <div className="field">
            <label>Temp at 3pm (°C)</label>
            <input type="number" value={temp3pm} onChange={(e) => setTemp3pm(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="form-section section-rain">
        <h2>Rain & Evaporation</h2>
        <div className="field-row">
          <div className="field">
            <label>Rainfall (mm)</label>
            <input type="number" value={rainfall} onChange={(e) => setRainfall(e.target.value)} />
          </div>
          <div className="field">
            <label>Evaporation</label>
            <input type="number" value={evaporation} onChange={(e) => setEvaporation(e.target.value)} />
          </div>
          <div className="field">
            <label>Sunshine (hours)</label>
            <input type="number" value={sunshine} onChange={(e) => setSunshine(e.target.value)} />
          </div>
          <div className="field">
            <label>Rain Today?</label>
            <select value={rainToday} onChange={(e) => setRainToday(e.target.value)}>
              <option>No</option>
              <option>Yes</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-section section-wind">
        <h2>Wind</h2>
        <div className="field-row">
          <div className="field">
            <label>Wind Gust Direction</label>
            <select value={windGustDir} onChange={(e) => setWindGustDir(e.target.value)}>
              {windDirections.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Wind Gust Speed</label>
            <input type="number" value={windGustSpeed} onChange={(e) => setWindGustSpeed(e.target.value)} />
          </div>
          <div className="field">
            <label>Wind Direction at 9am</label>
            <select value={windDir9am} onChange={(e) => setWindDir9am(e.target.value)}>
              {windDirections.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Wind Direction at 3pm</label>
            <select value={windDir3pm} onChange={(e) => setWindDir3pm(e.target.value)}>
              {windDirections.map((d) => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Wind Speed at 9am</label>
            <input type="number" value={windSpeed9am} onChange={(e) => setWindSpeed9am(e.target.value)} />
          </div>
          <div className="field">
            <label>Wind Speed at 3pm</label>
            <input type="number" value={windSpeed3pm} onChange={(e) => setWindSpeed3pm(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="form-section section-atmosphere">
        <h2>Humidity, Pressure & Cloud</h2>
        <div className="field-row">
          <div className="field">
            <label>Humidity at 9am (%)</label>
            <input type="number" value={humidity9am} onChange={(e) => setHumidity9am(e.target.value)} />
            {errors.humidity9am && <span className="field-error">{errors.humidity9am}</span>}
          </div>
          <div className="field">
            <label>Humidity at 3pm (%)</label>
            <input type="number" value={humidity3pm} onChange={(e) => setHumidity3pm(e.target.value)} />
            {errors.humidity3pm && <span className="field-error">{errors.humidity3pm}</span>}
          </div>
          <div className="field">
            <label>Pressure at 9am</label>
            <input type="number" value={pressure9am} onChange={(e) => setPressure9am(e.target.value)} />
            {errors.pressure9am && <span className="field-error">{errors.pressure9am}</span>}
          </div>
          <div className="field">
            <label>Pressure at 3pm</label>
            <input type="number" value={pressure3pm} onChange={(e) => setPressure3pm(e.target.value)} />
            {errors.pressure3pm && <span className="field-error">{errors.pressure3pm}</span>}
          </div>
          <div className="field">
            <label>Cloud Cover at 9am (0-8)</label>
            <input type="number" value={cloud9am} onChange={(e) => setCloud9am(e.target.value)} />
            {errors.cloud9am && <span className="field-error">{errors.cloud9am}</span>}
          </div>
          <div className="field">
            <label>Cloud Cover at 3pm (0-8)</label>
            <input type="number" value={cloud3pm} onChange={(e) => setCloud3pm(e.target.value)} />
            {errors.cloud3pm && <span className="field-error">{errors.cloud3pm}</span>}
          </div>
        </div>
      </div>

      <div className="button-row">
  <button type="button" className="predict-button" onClick={handlePredict}>
    Predict
  </button>
  <button type="button" className="reset-button" onClick={handleReset}>
    Reset
  </button>
</div>

      {result && (
        <div className={`result-card ${result.rain_tomorrow ? "result-rain" : "result-clear"}`}>
          <p className="result-label">
            {result.rain_tomorrow ? "🌧️ Rain expected tomorrow" : "☀️ No rain expected tomorrow"}
          </p>
          <p className="result-probability">
            {Math.round(result.probability * 100)}% probability
          </p>
        </div>
      )}
    </form>
  );
}

export default WeatherForm;