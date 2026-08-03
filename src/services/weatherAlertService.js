exports.generateWeatherAlerts = (current, forecast, analytics) => {

    const alerts = [];

    // Heavy Rain Alert
    const maxRainProbability = Math.max(
        ...forecast.precipitation_probability_max
    );

    if (maxRainProbability >= 90) {

        alerts.push({
            type: "Heavy Rain",
            severity: "High",
            message: "पुढील काही दिवस जोरदार पावसाची शक्यता आहे."
        });

    }

    // Strong Wind Alert
    const maxWind = Math.max(
        ...forecast.wind_speed_10m_max
    );

    if (maxWind >= 30) {

        alerts.push({
            type: "Strong Wind",
            severity: "Medium",
            message: "जोरदार वाऱ्याची शक्यता आहे. फवारणी टाळा."
        });

    }

    // High Temperature
    const maxTemp = Math.max(
        ...forecast.temperature_2m_max
    );

    if (maxTemp >= 35) {

        alerts.push({
            type: "High Temperature",
            severity: "Medium",
            message: "उच्च तापमानामुळे पाण्याची गरज वाढू शकते."
        });

    }

    // Disease Alert
    if (
        analytics.averageHumidity >= 80 &&
        analytics.rainyDays >= 10
    ) {

        alerts.push({
            type: "Disease",
            severity: "High",
            message: "बुरशीजन्य रोगांचा धोका जास्त आहे."
        });

    }

    // Irrigation Alert
    if (
        analytics.irrigationNeed === "Required"
    ) {

        alerts.push({
            type: "Irrigation",
            severity: "Medium",
            message: "सिंचन करण्याची आवश्यकता आहे."
        });

    }

    return alerts;

};