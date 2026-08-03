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
    generateWeatherAlerts
} = require("../services/weatherAlertService");

const {
    generateCropCalendar
} = require("../services/cropCalendarService");

const {
    generateSoilHealth
} = require("../services/soilHealthService");

const {
    predictYield
} = require("../services/yieldPredictionService");

const {
    generateDiseasePrediction
} = require("../services/diseasePredictionService");

const {
    generateMarketInsight
} = require("../services/marketInsightService");

// ======================================
// Dashboard
// ======================================

exports.getDashboard = async (req, res) => {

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

        // Current Weather

        const currentWeather = await getCurrentWeather(
            farm.latitude,
            farm.longitude
        );

        // Forecast

        const forecast = await getForecast(
            farm.latitude,
            farm.longitude
        );

        // Historical Weather

        const history = await getHistoricalWeather(
            farm.latitude,
            farm.longitude
        );

        // Historical Analytics

        const analytics =
            generateHistoryAnalytics(history);

        // Soil Health

        const soilHealth =
            generateSoilHealth(
                analytics,
                currentWeather,
                farm.crop
            );

        // Yield Prediction

        const yieldPrediction =
            predictYield(
                farm,
                analytics,
                soilHealth
            );

        // Disease Prediction

        const diseasePrediction =
            generateDiseasePrediction(
                currentWeather,
                analytics,
                farm.crop
            );

        // Market Insight

        const marketInsight =
            generateMarketInsight(
                farm.crop
            );

        // Rule Based Recommendation

        const recommendations =
            generateRecommendations(
                currentWeather,
                forecast,
                farm.crop
            );

        // AI Advice

        const aiAdvice =
            await generateAIAdvice(
                farm,
                currentWeather,
                forecast
            );

        // Weather Alerts

        const alerts =
            generateWeatherAlerts(
                currentWeather,
                forecast,
                analytics
            );

        // Crop Calendar

        const cropCalendar =
            generateCropCalendar(farm);

        // Dashboard Summary

        const dashboard = {

            overallRisk:
                analytics.farmingCondition,

            cropHealth:
                analytics.diseaseRisk === "High"
                    ? "Poor"
                    : analytics.diseaseRisk === "Medium"
                        ? "Average"
                        : "Good",

            irrigationStatus:
                analytics.irrigationNeed,

            weatherStatus:
                analytics.rainfallStatus,

            todaySummary:
                aiAdvice.summary

        };

        res.status(200).json({

            success: true,

            farm: {

                id: farm._id,

                farmName: farm.farmName,

                crop: farm.crop,

                location: `${farm.city}, ${farm.state}`

            },

            currentWeather,

            forecast,

            history,

            analytics,

            soilHealth,

            yieldPrediction,

            diseasePrediction,

            marketInsight,

            alerts,

            recommendations,

            aiAdvice,

            cropCalendar,

            dashboard

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};