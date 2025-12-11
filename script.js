const cityinput = document.querySelector('.city-input');
const searchbtn = document.querySelector('.search-btn');

const notFoundSection = document.querySelector('.not-found');
const searchCitySection = document.querySelector('.search-city');
const weatherInfoSection = document.querySelector('.weather-info');

const countryTxt = document.querySelector('.country-txt');
const tempTxt = document.querySelector('.temp-txt');
const conditionTxt = document.querySelector('.condition-txt');
const humidityValueTxt = document.querySelector('.humidity-value-txt');
const windValueTxt = document.querySelector('.wind-value-txt');
const weatherSummrayImg = document.querySelector('.weather-summray-img');
const currentDataTxt = document.querySelector('.current-data-txt');

const apikey = 'f003420bf991127e53306921e20dc05a';

searchbtn.addEventListener('click', () => {
    if (cityinput.value.trim() !== '') {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

cityinput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && cityinput.value.trim() !== '') {
        updateWeatherInfo(cityinput.value);
        cityinput.value = '';
        cityinput.blur();
    }
});

async function getFetchData(endPoint, city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apikey}&units=metric`;

    const response = await fetch(apiUrl);
    return response.json();
}

// function getWeatherIcon (id){

//     console.log(id)
// }
async function updateWeatherInfo(city) {
    const weatherData = await getFetchData('weather', city);

    if (weatherData.cod != 200) {
        showDisplaySection(notFoundSection);
        return;
    }

    console.log(weatherData);

    const {
        name: country,
        main: { temp, humidity },
        weather: [{ id, main }],
        wind: { speed }
    } = weatherData;

    countryTxt.textContent = country;
    tempTxt.textContent = `${Math.round(temp)} °c`;
    conditionTxt.textContent = main;
    humidityValueTxt.textContent = humidity + '%';
    windValueTxt.textContent = speed + ' M/s';

    currentDataTxt.textContent = new Date().toDateString();

    weatherSummrayImg.src = getWeatherIcon(id);

    showDisplaySection(weatherInfoSection);
}

function getWeatherIcon(id) {
    if (id >= 200 && id < 300) return "assets/weather/thunderstorm.svg";
    if (id >= 300 && id < 500) return "assets/weather/drizzle.svg";
    if (id >= 500 && id < 600) return "assets/weather/rain.svg";
    if (id >= 600 && id < 700) return "assets/weather/snow.svg";
    if (id >= 700 && id < 800) return "assets/weather/atmosphere.svg";
    if (id === 800) return "assets/weather/clear.svg";
    return "assets/weather/clouds.svg";
}

function showDisplaySection(section) {
    [weatherInfoSection, searchCitySection, notFoundSection]
        .forEach(sec => sec.style.display = 'none');

    section.style.display = 'flex';
}
