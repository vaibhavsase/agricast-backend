exports.generateFarmHealth = (
    analytics,
    currentWeather,
    aiAdvice
) => {

    let score = 100;

    const reasons = [];

    // Rainfall

    if (analytics.rainfallStatus === "Very High") {

        score -= 15;

        reasons.push("अतिरिक्त पाऊस");

    }
    else if (analytics.rainfallStatus === "Low") {

        score -= 20;

        reasons.push("पावसाची कमतरता");

    }
    else {

        reasons.push("पुरेसा पाऊस");

    }

    // Temperature

    if (analytics.temperatureTrend === "Hot") {

        score -= 10;

        reasons.push("उच्च तापमान");

    }
    else if (analytics.temperatureTrend === "Cold") {

        score -= 10;

        reasons.push("कमी तापमान");

    }
    else {

        reasons.push("तापमान योग्य");

    }

    // Disease

    if (analytics.diseaseRisk === "High") {

        score -= 25;

        reasons.push("रोगाचा धोका जास्त");

    }
    else if (analytics.diseaseRisk === "Medium") {

        score -= 10;

        reasons.push("रोगाचा मध्यम धोका");

    }
    else {

        reasons.push("रोगाचा धोका कमी");

    }

    // Wind

    if (currentWeather.wind_speed_10m > 30) {

        score -= 10;

        reasons.push("जोरदार वारा");

    }

    // AI Irrigation

    if (
        aiAdvice.irrigation &&
        aiAdvice.irrigation.includes("करू नका")
    ) {

        reasons.push("सिंचनाची गरज नाही");

    }

    score = Math.max(0, score);

    let status = "";
    let color = "";

    if (score >= 85) {

        status = "Excellent";
        color = "green";

    }
    else if (score >= 70) {

        status = "Healthy";
        color = "lightgreen";

    }
    else if (score >= 50) {

        status = "Average";
        color = "orange";

    }
    else {

        status = "Critical";
        color = "red";

    }

    return {

        score,

        status,

        color,

        reasons

    };

};