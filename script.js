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

        let url = `https://api.weatherapi.com/v1/current.json?key=fc61c93413ef483b850152457261304&q=${targetLocation}&aqi=no`;

        let response = await fetch(url);
        let data = await response.json();

        console.log(data);

        let locationName = data.location.name;
        let time = data.location.localtime;
        let temp = data.current.temp_c;
        let condition = data.current.condition.text;

        updateDetails(temp, locationName, time, condition);
    };

    function updateDetails(temp, locationName, time, condition) {

        let splitDate = time.split(" ")[0];
        let splitTime = time.split(" ")[1];

        let currentDay = getDayName(new Date(splitDate).getDay());

        temperatureField.innerText = `${temp}°C`;
        locationField.innerText = locationName;
        dateAndTimeField.innerText = `${splitTime} - ${currentDay} ${splitDate}`;
        conditionField.innerText = condition;
    }

    function searchForLocation(e) {
        e.preventDefault();

        target = searchField.value;

        fetchResults(target);
    }

    function getDayName(number) {

        switch(number) {

            case 0:
                return "Sunday";

            case 1:
                return "Monday";

            case 2:
                return "Tuesday";

            case 3:
                return "Wednesday";

            case 4:
                return "Thursday";

            case 5:
                return "Friday";

            case 6:
                return "Saturday";
        }
    }

    fetchResults(target);

});