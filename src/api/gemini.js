const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = import.meta.env.VITE_GEMINI_URL;

export const callGemini = async (text) => {
    const systemPrompt = `You are a legal document NLP engine. Extract named entities from the contract text provided. 
Return ONLY a valid JSON object with exactly these keys:
party_names (array of strings), effective_date (string), termination_date (string), 
contract_value (string), jurisdiction (string), governing_law (string), 
payment_terms (string), confidentiality_clause (boolean), arbitration_clause (boolean), 
signatory_names (array of strings).
If a field is not found, return null for that field. No explanation, no markdown, just raw JSON.`;

    try {
        const response = await fetch(`${API_URL}?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: `${systemPrompt}\n\nContract Text:\n${text}` }]
                }]
            })
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();
        const rawOutput = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const jsonStr = rawOutput.replace(/```json|```/g, "").trim();
        return JSON.parse(jsonStr);
    } catch (err) {
        console.error("Gemini API Error:", err);
        throw new Error("Failed to extract entities. Please ensure the document contains valid contract language.");
    }
};
