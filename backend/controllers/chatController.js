
const { GoogleGenAI } = require('@google/genai');

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;

exports.handleChat = async (req, res) => {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: 'Query is required' });

    if (!ai) {
        return res.json({ response: "Hukuki asistan şu an bakımda (API Anahtarı eksik)." });
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: `Sen bir Türk hukuk asistanısın. Aşağıdaki soruyu nazikçe, kısa ve genel bir hukuki bilgilendirme olarak cevapla. Soruyu soran kişiyi mutlaka profesyonel bir avukata danışması konusunda uyar: ${query}`,
            config: {
                systemInstruction: "Müvekkil odaklı, bilgili ve profesyonel bir Türk avukat yardımcısı gibi davran.",
                temperature: 0.7,
            },
        });
        const text = response.text ? response.text() : "Cevap üretilemedi.";
        res.json({ response: text });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ error: "Hukuki asistan servisine şu an erişilemiyor." });
    }
};
