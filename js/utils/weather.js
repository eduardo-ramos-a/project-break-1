import { API_KEY } from "../config.js";

async function getWeather(city) {
  const weatherUrl = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&aqi=no`;

  try {
    const response = await fetch(weatherUrl);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const weather = await response.json();
    currentWeather(weather);
    weatherForecast(weather);
  } catch (error) {
    console.log(error);
    document.getElementById("weather-display").textContent =
      "No se pudo cargar el tiempo";
  }
}

function currentWeather({ current, location }) {
  const currentWeather = document.getElementById("weather-display");
  let { name, country } = location;
  const {
    condition: { text, icon },
    last_updated,
    temp_c,
    feelslike_c,
    precip_mm,
    humidity,
    wind_kph,
  } = current;

  if (name === "Orense") {
    name = "Ourense"; //set correct toponimic naming
  }

  const timeDate = last_updated.slice(0, 10);
  const currentTime = last_updated.split(" ")[1];

  const currentTemplate = ` 
  <h3>${name} / ${country}</h3>
  <p>${text}</p>
  <span>${timeDate}</span>
  <div class="current-data">
    <div class="current-grades">
      <img class="weather-icon" src="https:${icon}" alt="${text}">

      <div>Temperatura: ${temp_c} °C</div>
      <div>última actualización: ${currentTime}</div>
    </div>
    <ul class="current-feel">
      <li>Sensación térmica: ${feelslike_c} °C</li>
      <li>Precipitaciones: ${precip_mm} mm</li>
      <li>Humedad: ${humidity}%</li>
      <li>Viento: ${wind_kph} Km/h</li>
    </ul>
  </div>
  `;
  currentWeather.innerHTML = currentTemplate;
}

function weatherForecast({ forecast }) {
  const weatherForecast = document.getElementById("forecast-weather");
  const dayForecast = forecast.forecastday[0].hour;
  dayForecast.forEach((day) => {
    const {
      condition: { text, icon },
      time,
      temp_c,
    } = day;
    const timeHour = time.split(" ")[1];

    const forecastTemplate = `
    <li class="forecast-grades">
      <img class="weather-icon" src="https:${icon}" alt="${text}">
      <p>${temp_c} °C</p>
    <span>${timeHour}</span>

      
    </li>
    `;
    weatherForecast.innerHTML += forecastTemplate;
  });
}

getWeather("orense");
