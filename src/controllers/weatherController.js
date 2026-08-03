const Farm = require("../models/Farm");

const {
    getCurrentWeather,
    getForecast,
    getHistoricalWeather
} = require("../services/weatherService");

const {
    generateRecommendations
} = require("../services/recommendationService");

const {
    generateAIAdvice
} = require("../ai/aiEngine");

const {
    generateHistoryAnalytics
} = require("../services/historyAnalyticsService");

const {
    generateFarmHealth
} = require("../services/farmHealthService");

// ======================================
// Current Weather
// ======================================

exports.currentWeather = async (req, res) => {

    try {

        const farm = await Farm.findOne({
            _id: req.params.farmId,
            user: req.user.id
        });

        if (!farm) {

            return res.status(404).json({
                success: false,
                message: "Farm not found"
            });

        }

        const weather = await getCurrentWeather(
            farm.latitude,
            farm.longitude
        );

        res.status(200).json({

            success: true,

            farmInfo: {

                id: farm._id,

                farmName: farm.farmName,

                crop: farm.crop,

                farmArea: farm.farmArea,

                soilType: farm.soilType,

                village: farm.village,

                city: farm.city,

                district: farm.district,

                state: farm.state,

                latitude: farm.latitude,

                longitude: farm.longitude

            },

            weather

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================
// Forecast + AI
// ======================================

exports.forecastWeather = async (req, res) => {

    try {

        const farm = await Farm.findOne({

            _id: req.params.farmId,

            user: req.user.id

        });

        if (!farm) {

            return res.status(404).json({

                success: false,

                message: "Farm not found"

            });

        }

        const current = await getCurrentWeather(

            farm.latitude,

            farm.longitude

        );

        const forecast = await getForecast(

            farm.latitude,

            farm.longitude

        );

        const history = await getHistoricalWeather(

            farm.latitude,

            farm.longitude

        );

        const analytics = generateHistoryAnalytics(

            history,

            farm.crop

        );

        const recommendations = generateRecommendations(

            current,

            forecast,

            farm.crop

        );

        const aiAdvice = generateAIAdvice(

            farm,

            current,

            forecast

        );

        const farmHealth = generateFarmHealth(

            analytics,

            current,

            aiAdvice

        );

        res.status(200).json({

            success: true,

            farmInfo: {

                id: farm._id,

                farmName: farm.farmName,

                crop: farm.crop,

                farmArea: farm.farmArea,

                soilType: farm.soilType,

                village: farm.village,

                city: farm.city,

                district: farm.district,

                state: farm.state,

                latitude: farm.latitude,

                longitude: farm.longitude

            },

            currentWeather: current,

            forecast,

            analytics,

            recommendations,

            aiAdvice,

            farmHealth

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ======================================
// Historical Weather
// ======================================

exports.historicalWeather = async (req, res) => {

    try {

        const farm = await Farm.findOne({

            _id: req.params.farmId,

            user: req.user.id

        });

        if (!farm) {

            return res.status(404).json({

                success: false,

                message: "Farm not found"

            });

        }

        const history = await getHistoricalWeather(

            farm.latitude,

            farm.longitude

        );

        const analytics = generateHistoryAnalytics(

            history,

            farm.crop

        );

        const farmHealth = generateFarmHealth(

            analytics,

            {

                wind_speed_10m: 0

            },

            {

                irrigation: ""

            }

        );

        res.status(200).json({

            success: true,

            farmInfo: {

                id: farm._id,

                farmName: farm.farmName,

                crop: farm.crop,

                farmArea: farm.farmArea,

                soilType: farm.soilType,

                village: farm.village,

                city: farm.city,

                district: farm.district,

                state: farm.state,

                latitude: farm.latitude,

                longitude: farm.longitude

            },

            history,

            analytics,

            farmHealth

        });

    }

    catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};