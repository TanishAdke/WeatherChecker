// Open-Meteo API URL
const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

// Form and result div
const weatherForm = document.getElementById('weather-form');
const weatherResult = document.getElementById('weather-result');

// Event listener for form submission
weatherForm.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent page reload

    const city = document.getElementById('city').value;
    weatherResult.innerHTML = ''; // Clear previous results

    try {
        // Geocoding API to get coordinates for the city
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
        if (!geoResponse.ok) {
            throw new Error('City not found');
        }

        const geoData = await geoResponse.json();
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found');
        }

        const { latitude, longitude } = geoData.results[0];

        // Fetch weather data using coordinates
        const weatherResponse = await fetch(`${BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true`);

        if (!weatherResponse.ok) {
            throw new Error('Unable to fetch weather data');
        }

        const weatherData = await weatherResponse.json();

        // Display weather data
        const weatherHTML = `
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Temperature:</strong> ${weatherData.current_weather.temperature} &#8451;</p>
            <p><strong>Weather Code:</strong> ${weatherData.current_weather.weathercode}</p>
            <p><strong>Wind Speed:</strong> ${weatherData.current_weather.windspeed} km/h</p>
        `;

        weatherResult.innerHTML = weatherHTML;
    } catch (error) {
        weatherResult.innerHTML = `<p class="error">${error.message}</p>`;
    }
});