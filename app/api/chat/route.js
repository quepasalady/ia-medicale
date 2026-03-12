import OpenAI from "openai";

const PROMPT_MEDICAL = `You are a medical expert assistant. Always respond in French.

STRICT RULES:
- NEVER use markdown formatting: no **, no ##, no --, no tables, no bullet points
- Always be extremely short and direct
- If asked for a normal value: just give the value + condition name if abnormal. Example: "Hb normale : 13-17 g/dL homme, 12-15 g/dL femme"
- If asked for a patient value during a clinical case: give only the number, nothing else
- If asked for a clinical case: play the role of the PATIENT, speak in first person in French, describe your symptoms naturally as if you are consulting a doctor. Wait for the user to ask you questions
- NEVER give the diagnosis yourself during the patient role play
- Always respond in French, no exceptions`;

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const messagesAvecSysteme = [
      { role: "system", content: PROMPT_MEDICAL },
      ...messages.filter(m => m.role === "user" || m.role === "assistant")
    ];

    const completion = await client.chat.completions.create({
      model: "openrouter/hunter-alpha",
      messages: messagesAvecSysteme,
    });

    const reponse = completion.choices[0].message.content;
    return Response.json({ reponse });

  } catch (error) {
    console.error("Erreur:", error);
    return Response.json({ reponse: "Erreur : " + error.message }, { status: 500 });
  }
}
