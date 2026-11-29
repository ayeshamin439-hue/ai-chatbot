import { SYSTEM_PROMPT } from "../../utils/promts";



const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`

export async function sendMessageToAI(messages) {
    
    const conversation = messages.map((msg) => {

        return `${msg.role}: ${msg.content}
                  `}).join("\n");


    const prompt = `${SYSTEM_PROMPT} Conversation:${conversation} Assistant:`

    const response = await fetch(URL,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }

                ]
            })
        }
    )

    // if (!response.ok) {
    //     throw new Error("Failed to get AI response");
    // }
    if (!response.ok) {
        const errorData = await response.json();
        console.error(errorData);

        throw new Error(errorData.error?.message || "Failed to get AI response");
    }


    const data = await response.json()

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text

    if (!reply) {
        throw new Error("No response from GEmini");

    }
    return reply
}