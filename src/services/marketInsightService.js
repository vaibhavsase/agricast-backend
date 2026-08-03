exports.generateMarketInsight = (crop) => {

    let todayPrice = 0;
    let trend = "Stable";
    let change = "0%";
    let bestSellingTime = "This Week";
    let recommendation = "";

    switch (crop.toLowerCase()) {

        case "sugarcane":

            todayPrice = 3400;
            trend = "Increasing";
            change = "+4.8%";
            bestSellingTime = "Next 10 Days";
            recommendation =
                "भाव वाढत असल्यामुळे विक्री थोडी पुढे ढकला.";

            break;

        case "cotton":

            todayPrice = 7200;
            trend = "Decreasing";
            change = "-2.5%";
            bestSellingTime = "Today";
            recommendation =
                "भाव कमी होत असल्यामुळे लवकर विक्री करा.";

            break;

        case "soybean":

            todayPrice = 5100;
            trend = "Stable";
            change = "+0.8%";
            bestSellingTime = "This Week";
            recommendation =
                "सध्याचा बाजार स्थिर आहे.";

            break;

        default:

            todayPrice = 4000;
            trend = "Stable";
            change = "0%";
            bestSellingTime = "This Week";
            recommendation =
                "बाजारावर लक्ष ठेवा.";

    }

    return {

        crop,

        todayPrice,

        weeklyTrend: trend,

        priceChange: change,

        bestSellingTime,

        recommendation

    };

};