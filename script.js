const apiKey = "05dd325f9428b832e05ea690da89fa58";

async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Enter a city name!");

  const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  const weatherData = await fetch(weatherURL).then(res => res.json());
  const forecastData = await fetch(forecastURL).then(res => res.json());

  displayWeather(weatherData);
  displayForecast(forecastData);
}

function displayWeather(data) {
  document.getElementById("weatherResult").innerHTML = `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp}°C</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind: ${data.wind.speed} km/h</p>
  `;
}

function displayForecast(data) {
  let forecastHTML = "";

  for (let i = 0; i < data.list.length; i += 8) {
    let day = data.list[i];
    forecastHTML += `
      <div class="forecast-card">
        <h4>${day.dt_txt.slice(0, 10)}</h4>
        <p>${day.main.temp}°C</p>
        <p>${day.weather[0].main}</p>
      </div>
    `;
  }

  document.getElementById("forecast").innerHTML = forecastHTML;
}
