 function getWeather() {
    let city = document.getElementById("city");
    showweather(city.value);
}

async function showweather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '477ee1b8e1msh485d60f1a5730f9p125a41jsn9cb2832e8eb7',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error("Weather data not supported or city not found");
        }

        const result = await response.json();
         
        getdata(result);
    } catch (error) {
        console.error(error);
        alert("Error: " + error.message);
    }
}

let temp = document.getElementById("temp");
let cityName = document.getElementById("name");

function getdata(result) {
    temp.textContent = `Temperature: ${result.main.temp} °C`;
    cityName.textContent = `City: ${result.name}`;
}
