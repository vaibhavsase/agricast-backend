exports.generateSoilHealth = (
    analytics,
    currentWeather,
    crop
) => {

    let soilMoisture;
    let soilPH;
    let nitrogen;
    let phosphorus;
    let potassium;
    let fertility;
    let recommendation;

    // Soil Moisture

    if (analytics.rainfallStatus === "Very High") {

        soilMoisture = "High";

    } else if (analytics.rainfallStatus === "Normal") {

        soilMoisture = "Medium";

    } else {

        soilMoisture = "Low";

    }

    // pH

    if (crop === "Sugarcane") {

        soilPH = "6.8";

    } else if (crop === "Cotton") {

        soilPH = "7.0";

    } else {

        soilPH = "6.5";

    }

    // Nutrients

    nitrogen = "Medium";

    phosphorus = "Good";

    potassium =
        soilMoisture === "High"
            ? "Low"
            : "Good";

    // Fertility

    fertility =
        potassium === "Low"
            ? "Good"
            : "Excellent";

    // Recommendation

    if (potassium === "Low") {

        recommendation =
            "पोटॅश खत देण्याची शिफारस.";

    } else {

        recommendation =
            "सध्याची मातीची स्थिती चांगली आहे.";

    }

    return {

        soilMoisture,

        soilPH,

        nitrogen,

        phosphorus,

        potassium,

        fertility,

        recommendation

    };

};