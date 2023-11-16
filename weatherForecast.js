// weatherForecast.js

// Function to fetch weather data
function fetchWeather(latitude, longitude) {
    // Constructing the API URL
    const apiUrl = `https://api.weather.gov/points/${latitude},${longitude}`;

    // Fetching data from the API
    fetch(apiUrl, {
        method: 'GET',
        headers: {
            // Replace 'YourAppName' with the name of your application
            'User-Agent': 'YourAppName'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        // Accessing the forecast URL from the response
        return fetch(data.properties.forecast);
    })
    .then(response => response.json())
    .then(forecastData => {
        displayWeather(forecastData);
    })
    .catch(error => {
        console.error('There has been a problem with your fetch operation:', error);
    });
}

// Function to display weather data
function displayWeather(forecastData) {
    const weatherDiv = document.getElementById('weatherForecast');
    if (!weatherDiv) {
        console.error('Div with id "weatherForecast" not found');
        return;
    }

    // Clearing previous content
    weatherDiv.innerHTML = '';

    // Example: Displaying the first day's forecast
    const firstDayForecast = forecastData.properties.periods[0];
    weatherDiv.innerHTML = `<div class="card-body"><h5 class="card-title">${firstDayForecast.name}</h5>
                            <p>${firstDayForecast.detailedForecast}</p></div>`;
}

// Example usage
// Replace with the latitude and longitude of the location you want to fetch the weather for
fetchWeather(42.626865375432864, -82.86601301734724);
console.log('inserted weather div')