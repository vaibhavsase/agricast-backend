exports.getCropAdvice = (current, forecast) => {

    const advice = [];

    if (current.relative_humidity_2m >= 80) {
        advice.push("सोयाबीनमध्ये पिवळा मोझॅक रोगावर लक्ष ठेवा.");
    }

    advice.push("शेतात पाणी साचू देऊ नका.");

    return advice.join(" ");
};