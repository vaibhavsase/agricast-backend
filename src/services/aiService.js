const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"
});

exports.generateAIAdvice = async (farm, current, forecast) => {

    try {

        const prompt = `
तू महाराष्ट्रातील अनुभवी कृषी तज्ञ आहेस.

खालील माहितीच्या आधारे शेतकऱ्याला सल्ला दे.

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

वारा:
${current.wind_speed_10m} km/h

पुढील ७ दिवस पावसाची शक्यता:
${forecast.precipitation_probability_max.join(", ")}

पुढील ७ दिवस कमाल तापमान:
${forecast.temperature_2m_max.join(", ")}

पुढील ७ दिवस किमान तापमान:
${forecast.temperature_2m_min.join(", ")}

खालील नियम काटेकोरपणे पाळ.

१. फक्त JSON परत कर.

२. कोणताही markdown वापरू नको.

३. \`\`\`json वापरू नको.

४. \`\`\` वापरू नको.

५. कोणतेही explanation देऊ नको.

६. JSON valid असला पाहिजे.

उत्तराचा Format खालीलप्रमाणे असावा.

{
  "irrigation": "",
  "fertilizer": "",
  "spraying": "",
  "disease": "",
  "summary": ""
}
`;

        const completion = await client.chat.completions.create({

            model: "google/gemma-3-27b-it:free",

            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],

            temperature: 0.4

        });

        const rawText = completion.choices[0].message.content;

        console.log("\n========== AI RAW RESPONSE ==========");
        console.log(rawText);
        console.log("=====================================\n");

        let cleanedText = rawText.trim();

        cleanedText = cleanedText
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        try {

            return JSON.parse(cleanedText);

        } catch (parseError) {

            console.log("JSON Parse Failed");

            return {
                irrigation: "AI उत्तर योग्य स्वरूपात मिळाले नाही.",
                fertilizer: "",
                spraying: "",
                disease: "",
                summary: cleanedText
            };

        }

    } catch (error) {

        console.log("\n=========== AI ERROR ===========");
        console.log(error.message);

        if (error.status)
            console.log("Status :", error.status);

        if (error.error)
            console.log(error.error);

        console.log("================================\n");

        return {
            irrigation: "AI सल्ला उपलब्ध नाही.",
            fertilizer: "",
            spraying: "",
            disease: "",
            summary: "सध्या AI सेवा उपलब्ध नाही."
        };

    }

};