function getWeather() {
    const city = document.getElementById("city").value;

    if(city === ""){
        document.getElementById("result").innerHTML =
        "<p>Please enter a city name</p>";
        return;
    }

    document.getElementById("result").innerHTML =
    `<h3>${city}</h3>
     <p>Temperature: 30°C</p>
     <p>Weather: Sunny ☀️</p>
     <p>Humidity: 60%</p>`;
}
