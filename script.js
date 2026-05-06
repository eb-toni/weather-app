async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("result");

  if (city === "") {
    result.innerHTML = "<p>Shkruaj qytetin.</p>";
    return;
  }
  result.innerHTML = "<p>⏳ Duke ngarkuar...</p>";

  const url = `https://wttr.in/${city}?format=j1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const temp = data.current_condition[0].temp_C;
    const desc = data.current_condition[0].weatherDesc[0].value;
    const humidity = data.current_condition[0].humidity;
    const wind = data.current_condition[0].windspeedKmph;

    let icon = "☀️";
    if(desc.toLowerCase().includes("cloud")){
      icon = "☁️";
    }
    if(desc.toLowerCase().includes("rain")){
      icon = "🌧️";
    }
    if(desc.toLowerCase().includes("snow")){
      icon = "❄️";
    }

    result.innerHTML = `
    <div class="weather-info">
      <h2>${city}</h2>
      <div style="font-size:70px;">${icon}</div>
      <h1>${temp}°C</h1>
      <p>${desc}</p>
      <br>

      <p>💧 Lageshtia:${humidity}</p>
      <p>💨 Era: ${wind} km/h</p>
    </div>
    `;
  } catch (error) {
    result.innerHTML = "<p>❌ Qyteti nuk u gjet.</p>";
  }
  
}

document
.getElementById("cityInput").addEventListener("keypress", function(e){
  if(e.key === "Enter"){
    getWeather();
  }
});