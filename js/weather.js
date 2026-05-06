const locationElement = document.querySelector('.location');
const tempElement = document.querySelector('.temp');
const descriptionElement = document.querySelector('.description');

const API_KEY = "a9d6033220adc97709bf39d9c7d892c7";

function success(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            console.log(data);
            descriptionElement.innerText = data.weather[0].description;
            tempElement.innerText = `${data.main.temp}°C`;
            locationElement.innerText = data.name;
        });
}
function error() {
    console.log("Error");
}

navigator.geolocation.getCurrentPosition(success, error);