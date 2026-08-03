exports.getCropAdvice = (current, forecast) => {

    const advice = [];

    const humidity = current.relative_humidity_2m;

    if (humidity >= 80) {
        advice.push("कांद्यामध्ये जांभळा डाग रोगाची शक्यता आहे.");
    }

    advice.push("पाणी साचू देऊ नका.");

    advice.push("काढणीपूर्वी सिंचन कमी करा.");

    return advice.join(" ");
};