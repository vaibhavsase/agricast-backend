exports.getFertilizerAdvice = (forecast) => {

    const rain = Math.max(...forecast.precipitation_probability_max);

    if (rain >= 70) {
        return "पावसाची शक्यता असल्यामुळे खत देणे पुढे ढकला.";
    }

    return "माती परीक्षणानुसार संतुलित खतांचा वापर करा.";
};