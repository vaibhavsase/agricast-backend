exports.getDiseaseAdvice = (current) => {

    const humidity = current.relative_humidity_2m;
    const temp = current.temperature_2m;

    if (humidity >= 80 && temp >= 22) {
        return "बुरशीजन्य रोगांचा धोका आहे. नियमित निरीक्षण करा.";
    }

    return "सध्या रोगाचा विशेष धोका नाही.";
};