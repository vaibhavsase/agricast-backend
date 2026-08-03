exports.getSprayingAdvice = (current, forecast) => {

    const wind = current.wind_speed_10m;
    const rain = Math.max(...forecast.precipitation_probability_max);

    if (wind > 20) {
        return "वाऱ्याचा वेग जास्त असल्यामुळे फवारणी करू नका.";
    }

    if (rain >= 70) {
        return "पावसामुळे फवारणी पुढे ढकला.";
    }

    return "सकाळी किंवा संध्याकाळी फवारणी करा.";
};