module.exports = {

    Sugarcane: {

        totalDuration: 365,

        stages: [

            {
                day: 0,
                stage: "Land Preparation",
                task: "शेत तयार करा"
            },

            {
                day: 15,
                stage: "Planting",
                task: "ऊस लागवड करा"
            },

            {
                day: 45,
                stage: "Germination",
                task: "पहिले सिंचन करा"
            },

            {
                day: 90,
                stage: "Vegetative Growth",
                task: "नायट्रोजन खत द्या"
            },

            {
                day: 150,
                stage: "Grand Growth",
                task: "तण नियंत्रण करा"
            },

            {
                day: 240,
                stage: "Maturity",
                task: "किड नियंत्रण तपासा"
            },

            {
                day: 365,
                stage: "Harvest",
                task: "पीक काढणी करा"
            }

        ]

    },

    Cotton: {

        totalDuration: 180,

        stages: [

            {
                day: 0,
                stage: "Sowing",
                task: "पेरणी करा"
            },

            {
                day: 30,
                stage: "Vegetative",
                task: "पहिले खत द्या"
            },

            {
                day: 70,
                stage: "Flowering",
                task: "फवारणी करा"
            },

            {
                day: 120,
                stage: "Boll Formation",
                task: "किड नियंत्रण"
            },

            {
                day: 180,
                stage: "Harvest",
                task: "कापूस वेचणी"
            }

        ]

    }

};