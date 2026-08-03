const axios = require("axios");

exports.generateAIAdvice = async (farm, current, forecast) => {
    try {

        const prompt = `
तू महाराष्ट्रातील अनुभवी कृषी तज्ञ आहेस.

खालील माहितीच्या आधारे शेतकऱ्याला फक्त मराठीत सल्ला दे.

शेत:
${farm.farmName}

पीक:
${farm.crop}

माती:
${farm.soilType}

क्षेत्र:
${farm.farmArea} गुंठे

सध्याचे हवामान

तापमान:
${current.temperature_2m}°C

आर्द्रता:
${current.relative_humidity_2m}%

वाऱ्याचा वेग:
${current.wind_speed_10m} km/h

पुढील ७ दिवस पावसाची शक्यता:
${forecast.precipitation_probability_max.join(", ")}

पुढील ७ दिवस कमाल तापमान:
${forecast.temperature_2m_max.join(", ")}

पुढील ७ दिवस किमान तापमान:
${forecast.temperature_2m_min.join(", ")}

नियम:

१. फक्त मराठीत उत्तर दे.

२. जास्तीत जास्त ५ मुद्दे.

३. सिंचन

४. खत

५. रोग

६. फवारणी

७. हवामान

यावर सल्ला दे.

Emoji वापरू नको.
`;

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            {
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.candidates[0].content.parts[0].text;

    } catch (error) {

        console.log("=========== GEMINI ERROR ===========");

        if (error.response) {
            console.log(error.response.data);
        } else {
            console.log(error.message);
        }

        console.log("====================================");

        return "सध्या AI सल्ला उपलब्ध नाही.";
    }
};