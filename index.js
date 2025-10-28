const form = document.querySelector(".form");
const input = document.querySelector(".input");
const country = document.querySelector(".country");
const city = document.querySelector(".city");
const num = document.querySelector(".num");
const description = document.querySelector(".description");
const feelsLike = document.querySelector(".feels-like");
const windSpeed = document.querySelector(".wind-speed");
const humidity = document.querySelector(".humidity");
const sunriseTime = document.querySelector(".sunrise");
const sunsetTime = document.querySelector(".sunset");

const apiKey = "f59e2fa0afd78ffade03fb2efb48dc45";

let defaultLocation = "Baku";
let url = `https://api.openweathermap.org/data/2.5/weather?q=${defaultLocation}&appid=${apiKey}&units=metric&lang=ru`;

function fetchData() {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            const firstLetter = data.weather[0].description.charAt(0).toUpperCase();
            function formatSunTime(unixTime) {
                const date = new Date(unixTime * 1000);
                const hours = date.getHours().toString().padStart(2, "0");
                const minutes = date.getMinutes().toString().padStart(2, "0");
                return `${hours}:${minutes}`;
            }
            const sunrise = data.sys.sunrise
            const sunset = data.sys.sunset

            console.dir(data);
            city.textContent = data.name;
            country.textContent = data.sys.country;
            num.textContent = Math.round(data.main.temp);
            description.textContent = firstLetter + data.weather[0].description.slice(1);
            feelsLike.textContent = "Ощущается как " + Math.round(data.main.feels_like);
            windSpeed.textContent = (data.wind.speed * 3.6).toFixed(1) + " км/ч";
            humidity.textContent = data.main.humidity + "%";
            sunriseTime.textContent = formatSunTime(sunrise);
            sunsetTime.textContent = formatSunTime(sunset);
        })
        .catch(err => console.error("Ошибка:", err));
}

fetchData();

form.addEventListener("submit", (e) => {
    url = `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${apiKey}&units=metric&lang=ru`;
    e.preventDefault();

    const value = input.value.trim();
    if (!value) return;

    fetchData();
    input.value = "";
})