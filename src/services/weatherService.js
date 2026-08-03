const axios = require("axios");

// ======================================
// Current Weather
// ======================================

exports.getCurrentWeather = async (latitude, longitude) => {

    try {

        const url =
            `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${latitude}` +
            `&longitude=${longitude}` +
            `&current=` +
            `temperature_2m,` +
            `relative_humidity_2m,` +
            `apparent_temperature,` +
            `is_day,` +
            `precipitation,` +
            `rain,` +
            `showers,` +
            `snowfall,` +
            `weather_code,` +
            `cloud_cover,` +
            `pressure_msl,` +
            `surface_pressure,` +
            `wind_speed_10m,` +
            `wind_direction_10m`;

        const response = await axios.get(url);

        return response.data.current;

    } catch (error) {

        throw new Error("Unable to fetch current weather");

    }

};

// ======================================
// 7 Days Forecast
// ======================================

exports.getForecast = async (latitude, longitude) => {

    try {

        const url =
            `https://api.open-meteo.com/v1/forecast` +
            `?latitude=${latitude}` +
            `&longitude=${longitude}` +
            `&daily=` +
            `weather_code,` +
            `temperature_2m_max,` +
            `temperature_2m_min,` +
            `precipitation_sum,` +
            `precipitation_probability_max,` +
            `wind_speed_10m_max` +
            `&forecast_days=7` +
            `&timezone=auto`;

        const response = await axios.get(url);

        return response.data.daily;

    } catch (error) {

        throw new Error("Unable to fetch forecast");

    }

};

// ======================================
// Historical Weather (Last 30 Days)
// ======================================

exports.getHistoricalWeather = async (latitude, longitude) => {

    try {

        const endDate = new Date();

        const startDate = new Date();

        startDate.setDate(endDate.getDate() - 29);

        const format = (date) => {

            return date.toISOString().split("T")[0];

        };

        const url =
            `https://archive-api.open-meteo.com/v1/archive` +
            `?latitude=${latitude}` +
            `&longitude=${longitude}` +
            `&start_date=${format(startDate)}` +
            `&end_date=${format(endDate)}` +
            `&daily=` +
            `temperature_2m_max,` +
            `temperature_2m_min,` +
            `precipitation_sum,` +
            `relative_humidity_2m_mean` +
            `&timezone=auto`;

        const response = await axios.get(url);

        return response.data.daily;

    } catch (error) {

        throw new Error("Unable to fetch historical weather");

    }

};