exports.getMarketPrice = (crop, yieldPrediction) => {

    let todayPrice;
    let weeklyTrend;
    let bestSellingDay;

    switch (crop) {

        case "Sugarcane":

            todayPrice = 3400;
            weeklyTrend = "Increasing";
            bestSellingDay = "Tuesday";
            break;

        case "Cotton":

            todayPrice = 7200;
            weeklyTrend = "Stable";
            bestSellingDay = "Friday";
            break;

        case "Soybean":

            todayPrice = 5200;
            weeklyTrend = "Increasing";
            bestSellingDay = "Wednesday";
            break;

        case "Wheat":

            todayPrice = 2400;
            weeklyTrend = "Decreasing";
            bestSellingDay = "Monday";
            break;

        default:

            todayPrice = 3000;
            weeklyTrend = "Stable";
            bestSellingDay = "Thursday";

    }

    const expectedProfit =
        yieldPrediction.expectedYield * todayPrice;

    let recommendation;

    if (weeklyTrend === "Increasing") {

        recommendation =
            "किंमत वाढत आहे. काही दिवस विक्री थांबवा.";

    } else if (weeklyTrend === "Decreasing") {

        recommendation =
            "लवकर विक्री केल्यास अधिक फायदा होईल.";

    } else {

        recommendation =
            "सध्याचा बाजारभाव स्थिर आहे.";

    }

    return {

        crop,

        todayPrice,

        weeklyTrend,

        bestSellingDay,

        expectedProfit,

        recommendation

    };

};