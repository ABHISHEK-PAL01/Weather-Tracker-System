// 🚀 Auto load current location
window.onload = () => {
  getCurrentLocationWeather();
};

// 📍 Get current location
function getCurrentLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      fetchWeather(lat, lon, "Your Location");
    }, () => {
      alert("Location permission denied 😅");
    });
  }
}

// 🔍 Search city
async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Enter city name 😅");
    return;
  }

  // 🌍 Convert city → lat/lon
  const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${city}`;

  const geoRes = await fetch(geoUrl);
  const geoData = await geoRes.json();

  if (geoData.length === 0) {
    alert("City not found 😢");
    return;
  }

  const lat = geoData[0].lat;
  const lon = geoData[0].lon;

  fetchWeather(lat, lon, city);
}

// 🌦 Fetch weather
async function fetchWeather(lat, lon, locationName) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("cardsContainer").innerHTML = `
      <div class="card">
        <h2>📍 ${locationName}</h2>
      </div>

      <div class="card">
        <h2>🌡 Temperature</h2>
        <p>${data.current_weather.temperature} °C</p>
      </div>

      <div class="card">
        <h2>💨 Wind Speed</h2>
        <p>${data.current_weather.windspeed} km/h</p>
      </div>

      <div class="card">
        <h2>🧭 Wind Direction</h2>
        <p>${data.current_weather.winddirection}°</p>
      </div>

      <div class="card">
        <h2>⏰ Time</h2>
        <p>${data.current_weather.time}</p>
      </div>
    `;
  } catch (err) {
    alert("Error fetching weather 😢");
    console.error(err);
  }
}