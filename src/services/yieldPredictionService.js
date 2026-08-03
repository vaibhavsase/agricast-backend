exports.predictYield = (
    farm,
    analytics,
    soilHealth
) => {

    let expectedYield;
    let marketPrice;
    let expectedIncome;
    let riskLevel;
    let confidence;

    switch (farm.crop) {

        case "Sugarcane":

            expectedYield = 95;
            marketPrice = 3400;
            break;

        case "Cotton":

            expectedYield = 25;
            marketPrice = 7200;
            break;

        case "Soybean":

            expectedYield = 18;
            marketPrice = 5200;
            break;

        case "Wheat":

            expectedYield = 42;
            marketPrice = 2400;
            break;

        default:

            expectedYield = 30;
            marketPrice = 3000;

    }

    // Rainfall Adjustment

    if (analytics.rainfallStatus === "Very High") {

        expectedYield -= 8;

    } else if (analytics.rainfallStatus === "Low") {

        expectedYield -= 10;

    }

    // Disease Adjustment

    if (analytics.diseaseRisk === "High") {

        expectedYield -= 10;

    } else if (analytics.diseaseRisk === "Medium") {

        expectedYield -= 5;

    }

    // Soil Adjustment

    if (soilHealth.potassium === "Low") {

        expectedYield -= 4;

    }

    expectedIncome =
        expectedYield * marketPrice;

    // Risk

    if (expectedYield >= 80) {

        riskLevel = "Low";

    } else if (expectedYield >= 60) {

        riskLevel = "Medium";

    } else {

        riskLevel = "High";

    }

    confidence = "82%";

    return {

        expectedYield,

        marketPrice,

        expectedIncome,

        riskLevel,

        confidence

    };

};