exports.getCropAdvice = (current, forecast) => {

    const advice = [];

    const rain = Math.max(...forecast.precipitation_probability_max);

    if (rain >= 80) {
        advice.push("ऊसाच्या शेतात पाण्याचा निचरा व्यवस्थित ठेवा.");
    }

    if (current.temperature_2m >= 34) {
        advice.push("ऊसासाठी मातीतील ओलावा कायम ठेवा.");
    }

    advice.push("ऊसामध्ये खोडकिडीची नियमित तपासणी करा.");

    return advice.join(" ");
};