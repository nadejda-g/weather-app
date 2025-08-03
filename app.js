const API_KEY = 'b89ba01fbece486c940135418252107'

async function changingCity () {
    const citySelector = document.getElementById('citySelector');
    if (!citySelector) {
        return;
    }

    const city = citySelector.value;
    console.log(`The selected city: ${city}`);

    const data = await fetchForecast(city)
    const astronomyData = await fetchAstronomy(city)

    // localStorage.setItem('city', JSON.stringify(astronomyData))
    localStorage.setItem('data', JSON.stringify(data))
    localStorage.setItem('astronomy-data', JSON.stringify(astronomyData))

    renderData(data, astronomyData);
    renderForecast(data);
}

async function fetchForecast (city) {
    const response = await fetch(`
https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`)

    return await response.json()
}

async function fetchAstronomy (city) {
    const response = await fetch(`https://api.weatherapi.com/v1/astronomy.json?key=${API_KEY}&q=${city}&dt=2025-07-22`)

    return await response.json()
}

function renderData (data, astronomyData) {
    const currentCity = document.getElementById('location-city');
    currentCity.innerText = data.location.name;

    const currentCountry = document.getElementById('location-country');
    currentCountry.innerText = data.location.country;

    const currentTemp = document.getElementById('current-temperature');
    currentTemp.innerText = data.current.temp_c;

    const currentIcon = document.getElementById('current-icon');
    currentIcon.src = data.current.condition.icon;

    const currentCondition = document.getElementById('current-condition');
    currentCondition.innerText = data.current.condition.text;

    const currentHumidity = document.getElementById('current-humidity');
    currentHumidity.innerText = data.current.humidity;

    const currentPrecipitation = document.getElementById('current-precipitation');
    currentPrecipitation.innerText = data.current.precip_mm;

    const currentSunrise = document.getElementById('current-sunrise');
    currentSunrise.innerText = astronomyData.astronomy.astro.sunrise;

    const currentSunset = document.getElementById('current-sunset');
    currentSunset.innerText = astronomyData.astronomy.astro.sunset;

    const currentMoon = document.getElementById('current-moon-phase');
    currentMoon.innerText = astronomyData.astronomy.astro.moon_phase;

}

function renderForecast (data) {
    const forecast = data.forecast.forecastday;
    const day1 = document.getElementById('day1');
    const day2 = document.getElementById('day2');
    const day3 = document.getElementById('day3');

    renderForecastDay(day1, forecast[0])
    renderForecastDay(day2, forecast[1])
    renderForecastDay(day3, forecast[2])

    // make forecast visible

    const extendedInfo = document.getElementsByClassName('extended-info')[0];
    extendedInfo.classList.remove('d-none');
}

function renderForecastDay (day, data) {
    const cardImg = day.getElementsByClassName('card-img-top')[0];
    cardImg.src = data.day.condition.icon;

    const condition = day.getElementsByClassName('card-title')[0];
    condition.innerText = data.day.condition.text;

    const calendarData = day.getElementsByClassName('card-subtitle')[0];
    calendarData.innerText = data.date;

    const averageTemperature = day.getElementsByClassName('average-temperature')[0];
    averageTemperature.innerText = data.day.avgtemp_c;

    const precipitation = day.getElementsByClassName('average-precipitation')[0];
    precipitation.innerText = data.day.daily_chance_of_rain;

    const humidity = day.getElementsByClassName('average-humidity')[0];
    humidity.innerText = data.day.avghumidity;
}

function checkStorage () {
    const dataJson = localStorage.getItem('data')
    const astronomyDataJson = localStorage.getItem('astronomy-data')

    if (dataJson && astronomyDataJson) {
        const data = JSON.parse(dataJson)
        const astronomyData = JSON.parse(astronomyDataJson)

        renderData(data, astronomyData);
        renderForecast(data);
    }
}

checkStorage();