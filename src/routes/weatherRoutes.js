const express = require("express");
const router = express.Router();

const { verifyToken } = require("../middleware/authMiddleware");

const {
    currentWeather,
    forecastWeather,
    historicalWeather
} = require("../controllers/weatherController");

// Current Weather
router.get(
    "/current/:farmId",
    verifyToken,
    currentWeather
);

// 7 Days Forecast
router.get(
    "/forecast/:farmId",
    verifyToken,
    forecastWeather
);

// 30 Days Historical Weather
router.get(
    "/history/:farmId",
    verifyToken,
    historicalWeather
);

module.exports = router;