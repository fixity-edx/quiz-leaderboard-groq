/**
 * Groq AI: generate quiz questions in strict JSON for safe parsing.
 */
async function callGroq({ system, prompt, temperature=0.35, max_tokens=900 }){
  const apiKey = process.env.GROQ_API_KEY;
  if(!apiKey) throw new Error("GROQ_API_KEY missing in .env");
  const model = process.env.GROQ_MODEL || "llama-3.1-8b-instant";

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ],
      temperature,
      max_tokens
    })
  });

  const data = await response.json();
  if(!response.ok){
    const msg = data?.error?.message || "Groq API error";
    throw new Error(msg);
  }

  return data?.choices?.[0]?.message?.content?.trim() || "";
}

function safeJsonParse(text){
  // try to find JSON block
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if(start >= 0 && end > start){
    const slice = text.slice(start, end+1);
    return JSON.parse(slice);
  }
  return JSON.parse(text);
}

export async function generateQuizQuestions({ topic, count, difficulty }){
  const system = "You generate quiz questions. Output ONLY valid JSON.";
  const prompt = `Create ${count} MCQ questions for topic: ${topic}
Difficulty: ${difficulty}
Rules:
- Each question has exactly 4 options
- Provide correctIndex 0-3
- No explanation
Output JSON format:
{
  "questions":[
    { "q":"...", "options":["A","B","C","D"], "correctIndex": 0 }
  ]
}`;

  const text = await callGroq({ system, prompt, temperature: 0.35, max_tokens: 950 });
  const json = safeJsonParse(text);

  const questions = (json.questions || []).slice(0, count).map(q => ({
    q: String(q.q || "").trim(),
    options: (q.options || []).slice(0,4).map(x => String(x).trim()),
    correctIndex: Number(q.correctIndex ?? 0),
  })).filter(q => q.q && q.options.length===4 && q.correctIndex>=0 && q.correctIndex<=3);

  if(questions.length < Math.min(5, count)){
    throw new Error("Groq did not return enough valid questions. Try again.");
  }

  return questions;
}
