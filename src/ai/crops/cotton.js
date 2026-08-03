exports.getCropAdvice = (current, forecast) => {

    const advice = [];

    if (current.relative_humidity_2m >= 75) {
        advice.push("बोंडअळीवर नियमित निरीक्षण ठेवा.");
    }

    advice.push("फुलोऱ्याच्या अवस्थेत सूक्ष्म अन्नद्रव्यांची फवारणी करा.");

    return advice.join(" ");
};