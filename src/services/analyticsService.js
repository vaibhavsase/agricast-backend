exports.generateAnalytics = (history) => {

    const rainfall = history.precipitation_sum;
    const maxTemp = history.temperature_2m_max;
    const minTemp = history.temperature_2m_min;

    const totalRainfall = rainfall.reduce((a, b) => a + b, 0);

    const averageTemperature =
        maxTemp.reduce((a, b) => a + b, 0) / maxTemp.length;

    const rainyDays =
        rainfall.filter(day => day > 0).length;

    const dryDays =
        rainfall.filter(day => day === 0).length;

    const highestTemperature =
        Math.max(...maxTemp);

    const lowestTemperature =
        Math.min(...minTemp);

    let farmHealthScore = 100;

    if (totalRainfall < 20)
        farmHealthScore -= 20;

    if (highestTemperature > 38)
        farmHealthScore -= 15;

    if (dryDays > 15)
        farmHealthScore -= 20;

    if (farmHealthScore < 0)
        farmHealthScore = 0;

    return {

        totalRainfall: Number(totalRainfall.toFixed(1)),

        averageTemperature:
            Number(averageTemperature.toFixed(1)),

        rainyDays,

        dryDays,

        highestTemperature,

        lowestTemperature,

        farmHealthScore

    };

};