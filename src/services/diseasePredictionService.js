exports.generateDiseasePrediction = (
    currentWeather,
    analytics,
    crop
) => {

    let risk = "Low";

    let probability = "20%";

    let possibleDiseases = [];

    let prevention = [];

    let reason = "हवामान सध्या सुरक्षित आहे.";

    // High Risk

    if (
        analytics.averageHumidity >= 85 &&
        analytics.totalRainfall >= 250
    ) {

        risk = "High";

        probability = "92%";

        reason =
            "जास्त आर्द्रता आणि सतत पाऊस.";

    }

    // Medium Risk

    else if (
        analytics.averageHumidity >= 70 &&
        analytics.totalRainfall >= 120
    ) {

        risk = "Medium";

        probability = "72%";

        reason =
            "आर्द्रता वाढत आहे.";

    }

    switch (crop.toLowerCase()) {

        case "sugarcane":

            possibleDiseases = [

                "Red Rot",

                "Smut"

            ];

            prevention = [

                "कार्बेन्डाझिम फवारणी करा.",

                "पाण्याचा निचरा व्यवस्थित ठेवा.",

                "संक्रमित ऊस काढून टाका."

            ];

            break;

        case "cotton":

            possibleDiseases = [

                "Leaf Curl",

                "Wilt"

            ];

            prevention = [

                "कीड नियंत्रण करा.",

                "बुरशीनाशक फवारणी करा."

            ];

            break;

        case "soybean":

            possibleDiseases = [

                "Rust",

                "Anthracnose"

            ];

            prevention = [

                "मॅन्कोझेब फवारणी करा.",

                "जास्त ओलावा टाळा."

            ];

            break;

        default:

            possibleDiseases = [

                "General Fungal Disease"

            ];

            prevention = [

                "शेताची नियमित तपासणी करा."

            ];

    }

    return {

        risk,

        probability,

        possibleDiseases,

        reason,

        prevention

    };

};