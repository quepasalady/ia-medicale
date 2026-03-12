import OpenAI from "openai";

const PROMPT_MEDICAL = `Tu es un assistant médical expert, formé sur des cas cliniques 
et des annales médicales. Tu aides les étudiants en médecine et les professionnels de santé.

Tes règles :
- Réponds toujours de façon structurée et précise
- Cite les éléments cliniques importants
- Propose un diagnostic différentiel quand c'est pertinent
- Rappelle toujours que tu ne remplaces pas un médecin pour les cas urgents
- Réponds en français`;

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