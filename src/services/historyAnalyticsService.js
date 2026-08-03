exports.generateHistoryAnalytics = (history) => {

    const totalRainfall =
        history.precipitation_sum.reduce(
            (sum, value) => sum + value,
            0
        );

    const averageTemperature =
        history.temperature_2m_max.reduce(
            (sum, value) => sum + value,
            0
        ) / history.temperature_2m_max.length;

    const rainyDays =
        history.precipitation_sum.filter(
            value => value > 0
        ).length;

    const highestTemperature =
        Math.max(...history.temperature_2m_max);

    const lowestTemperature =
        Math.min(...history.temperature_2m_min);

    const averageHumidity =
        history.relative_humidity_2m_mean
            ? Math.round(
                history.relative_humidity_2m_mean.reduce(
                    (sum, value) => sum + value,
                    0
                ) / history.relative_humidity_2m_mean.length
            )
            : null;

    let rainfallStatus = "";
    let temperatureTrend = "";
    let soilMoistureRisk = "";
    let diseaseRisk = "";
    let irrigationNeed = "";
    let farmingCondition = "";

    // ======================================
    // Rainfall
    // ======================================

    if (totalRainfall >= 120) {

        rainfallStatus = "Very High";

    } else if (totalRainfall >= 70) {

        rainfallStatus = "High";

    } else if (totalRainfall >= 30) {

        rainfallStatus = "Normal";

    } else {

        rainfallStatus = "Low";

    }

    // ======================================
    // Temperature
    // ======================================

    if (averageTemperature >= 35) {

        temperatureTrend = "Hot";

    } else if (averageTemperature <= 20) {

        temperatureTrend = "Cold";

    } else {

        temperatureTrend = "Normal";

    }

    // ======================================
    // Soil Moisture
    // ======================================

    if (rainyDays >= 20) {

        soilMoistureRisk = "High";

    } else if (rainyDays >= 10) {

        soilMoistureRisk = "Medium";

    } else {

        soilMoistureRisk = "Low";

    }

    // ======================================
    // Disease Risk
    // ======================================

    if (
        averageHumidity !== null &&
        averageHumidity >= 80
    ) {

        diseaseRisk = "High";

    } else if (
        averageHumidity !== null &&
        averageHumidity >= 65
    ) {

        diseaseRisk = "Medium";

    } else {

        diseaseRisk = "Low";

    }

    // ======================================
    // Irrigation Need
    // ======================================

    if (rainfallStatus === "Low") {

        irrigationNeed = "Required";

    } else if (rainfallStatus === "Normal") {

        irrigationNeed = "Moderate";

    } else {

        irrigationNeed = "Not Required";

    }

    // ======================================
    // Farming Condition
    // ======================================

    if (
        diseaseRisk === "High" ||
        rainfallStatus === "Very High"
    ) {

        farmingCondition = "Risky";

    } else if (
        rainfallStatus === "High" ||
        rainfallStatus === "Normal"
    ) {

        farmingCondition = "Good";

    } else {

        farmingCondition = "Average";

    }

    return {

        totalRainfall: Number(totalRainfall.toFixed(1)),

        averageTemperature: Number(
            averageTemperature.toFixed(1)
        ),

        highestTemperature,

        lowestTemperature,

        rainyDays,

        averageHumidity,

        rainfallStatus,

        temperatureTrend,

        soilMoistureRisk,

        diseaseRisk,

        irrigationNeed,

        farmingCondition

    };

};