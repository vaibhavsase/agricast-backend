exports.getCropAdvice = (current, forecast) => {

    const advice = [];

    if (current.temperature_2m >= 32) {
        advice.push("उच्च तापमानामुळे वेळेवर सिंचन करा.");
    }

    advice.push("तांबेरा रोगाची तपासणी करा.");

    return advice.join(" ");
};