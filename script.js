window.addEventListener("DOMContentLoaded", () => {

    const temperatureField = document.querySelector(".temperature p");
    const locationField = document.querySelector(".time_location p");
    const dateAndTimeField = document.querySelectorAll(".time_location p")[1];
    const conditionField = document.querySelectorAll(".condition p")[1];

    const searchField = document.querySelector(".search_area");
    const form = document.querySelector("form");

    let target = "Hyderabad";

    form.addEventListener("submit", searchForLocation);

    const fetchResults = async (targetLocation) => {

    const apiKey = "62cc476c60eae560be9fae0d1ab01ce0";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${targetLocation}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);

    const locationName = data.name;

    const temp = data.main.temp;

    const condition = data.weather[0].main;

    const time = new Date().toLocaleString();

    updateDetails(temp, locationName, time, condition);
    };

    function updateDetails(temp, locationName, time, condition) {

    temperatureField.innerText = `${temp}°C`;

    locationField.innerText = locationName;

    dateAndTimeField.innerText = time;

    conditionField.innerText = condition;
    }

    function searchForLocation(e) {
        e.preventDefault();

        target = searchField.value;

        fetchResults(target);
    }

    fetchResults(target);

});