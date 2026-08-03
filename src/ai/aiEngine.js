const { getIrrigationAdvice } = require("./irrigationRules");
const { getFertilizerAdvice } = require("./fertilizerRules");
const { getSprayingAdvice } = require("./sprayingRules");
const { getDiseaseAdvice } = require("./diseaseRules");
const { getSummary } = require("./summaryGenerator");

const sugarcane = require("./crops/sugarcane");
const onion = require("./crops/onion");
const cotton = require("./crops/cotton");
const soybean = require("./crops/soybean");
const wheat = require("./crops/wheat");
const defaultCrop = require("./crops/defaultCrop");

exports.generateAIAdvice = (farm, current, forecast) => {

    const irrigation = getIrrigationAdvice(current, forecast);

    const fertilizer = getFertilizerAdvice(forecast);

    const spraying = getSprayingAdvice(current, forecast);

    const disease = getDiseaseAdvice(current);

    let cropCare = "";

    switch (farm.crop.toLowerCase()) {

        case "sugarcane":
            cropCare = sugarcane.getCropAdvice(current, forecast);
            break;

        case "onion":
            cropCare = onion.getCropAdvice(current, forecast);
            break;

        case "cotton":
            cropCare = cotton.getCropAdvice(current, forecast);
            break;

        case "soybean":
            cropCare = soybean.getCropAdvice(current, forecast);
            break;

        case "wheat":
            cropCare = wheat.getCropAdvice(current, forecast);
            break;

        default:
            cropCare = defaultCrop.getCropAdvice();

    }

    const summary = getSummary(

        irrigation,

        fertilizer,

        spraying,

        disease

    );

    // Temporary Disease Prediction
    // पुढच्या sprint मध्ये हे dynamic AI logic ने replace करू.

    const diseasePrediction = {

        risk: "High",

        possibleDiseases: [

            "Leaf Spot",

            "Powdery Mildew"

        ],

        prevention: [

            "Regular field inspection",

            "Avoid excess irrigation",

            "Spray recommended fungicide"

        ],

        action: "Immediate monitoring recommended."

    };

    return {

        irrigation,

        fertilizer,

        spraying,

        disease,

        cropCare,

        summary,

        diseasePrediction

    };

};