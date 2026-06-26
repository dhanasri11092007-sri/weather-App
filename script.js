function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        document.getElementById("result").innerHTML =
            "<p>Please enter a city name</p>";
        return;
    }

    let temperature;
    let humidity;
    let condition;

    if (city.toLowerCase() === "chennai") {
        temperature = "34°C";
        humidity = "75%";
        condition = "Sunny";
    }
    else if (city.toLowerCase() === "madurai") {
        temperature = "36°C";
        humidity = "65%";
        condition = "Hot";
    }
    else if (city.toLowerCase() === "coimbatore") {
        temperature = "28°C";
        humidity = "70%";
        condition = "Cloudy";
    }
    else {
        temperature = "30°C";
        humidity = "60%";
        condition = "Normal";
    }

    document.getElementById("result").innerHTML = `
        <h3>${city}</h3>
        <p>Temperature: ${temperature}</p>
        <p>Humidity: ${humidity}</p>
        <p>Condition: ${condition}</p>
    `;
}

