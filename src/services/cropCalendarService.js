exports.generateCropCalendar = (farm) => {

    const month = new Date().getMonth() + 1;

    let currentStage = "";
    let tasks = [];

    switch (farm.crop.toLowerCase()) {

        case "sugarcane":

            if (month >= 6 && month <= 8) {

                currentStage = "Vegetative Stage";

                tasks = [
                    "नत्र खत द्या",
                    "तण नियंत्रण करा",
                    "ड्रिप सिंचन तपासा",
                    "कीड निरीक्षण करा"
                ];

            }

            else if (month >= 9 && month <= 11) {

                currentStage = "Grand Growth Stage";

                tasks = [
                    "माती चढवा",
                    "सेंद्रिय खत द्या",
                    "पाण्याचा निचरा तपासा"
                ];

            }

            else {

                currentStage = "Maturity Stage";

                tasks = [
                    "काढणीची तयारी करा",
                    "साखर उतारा तपासा"
                ];

            }

            break;

        case "cotton":

            currentStage = "Growing Stage";

            tasks = [
                "बोंडअळी निरीक्षण",
                "फवारणी",
                "तण नियंत्रण"
            ];

            break;

        case "soybean":

            currentStage = "Vegetative Stage";

            tasks = [
                "तण नियंत्रण",
                "सूक्ष्म अन्नद्रव्य फवारणी"
            ];

            break;

        case "wheat":

            currentStage = "Growth Stage";

            tasks = [
                "सिंचन",
                "युरिया द्या"
            ];

            break;

        default:

            currentStage = "General Farming";

            tasks = [
                "शेत निरीक्षण करा"
            ];

    }

    return {

        currentMonth:
            new Date().toLocaleString("en-US", {
                month: "long"
            }),

        currentStage,

        tasks,

        nextTaskDate:
            new Date(
                Date.now() + 5 * 24 * 60 * 60 * 1000
            ).toISOString().split("T")[0]

    };

};