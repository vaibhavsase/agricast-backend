exports.getIrrigationAdvice = (current, forecast) => {

    const rain = Math.max(...forecast.precipitation_probability_max);
    const temp = current.temperature_2m;

    if (rain >= 80) {
        return "पुढील काही दिवस पावसाची शक्यता जास्त आहे. सिंचन करू नका.";
    }

    if (temp >= 35) {
        return "उच्च तापमानामुळे सकाळी किंवा संध्याकाळी सिंचन करा.";
    }

    return "मातीतील ओलावा तपासून आवश्यकतेनुसार सिंचन करा.";
};