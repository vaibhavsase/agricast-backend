exports.generateRecommendations = (current, forecast, crop) => {

    const recommendations = [];

    // Rain Prediction
    const maxRainChance = Math.max(...forecast.precipitation_probability_max);

    if (maxRainChance >= 80) {
        recommendations.push({
            type: "Rain",
            icon: "🌧️",
            advice: "पुढील काही दिवस जोरदार पावसाची शक्यता आहे. सिंचन टाळा."
        });
    }

    // Wind Speed
    if (current.wind_speed_10m >= 25) {
        recommendations.push({
            type: "Wind",
            icon: "💨",
            advice: "वाऱ्याचा वेग जास्त आहे. आज फवारणी करू नका."
        });
    }

    // Temperature
    if (current.temperature_2m >= 35) {
        recommendations.push({
            type: "Heat",
            icon: "🌡️",
            advice: "तापमान जास्त आहे. सकाळी किंवा संध्याकाळी सिंचन करा."
        });
    }

    // Humidity
    if (current.relative_humidity_2m >= 85) {
        recommendations.push({
            type: "Humidity",
            icon: "💧",
            advice: "आर्द्रता जास्त आहे. बुरशीजन्य रोगांवर लक्ष ठेवा."
        });
    }

    // Sugarcane
    if (crop.toLowerCase() === "sugarcane") {
        recommendations.push({
            type: "Crop",
            icon: "🌾",
            advice: "ऊस पिकासाठी मातीतील ओलावा नियमित तपासा."
        });
    }

    // Soybean
    if (crop.toLowerCase() === "soybean") {
        recommendations.push({
            type: "Crop",
            icon: "🌱",
            advice: "सोयाबीनमध्ये पानांवर डाग दिसल्यास त्वरित तपासणी करा."
        });
    }

    if (recommendations.length === 0) {

        recommendations.push({
            type: "General",
            icon: "✅",
            advice: "आज हवामान सामान्य आहे. नियमित शेतीची कामे करू शकता."
        });

    }

    return recommendations;

};