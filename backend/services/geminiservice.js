
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateAnswer(question, category) {
  const prompt = `
You are the AI Campus Assistant for Un-Mute Campus,
a platform designed to help college students.

A student has submitted this question:

Category: ${category}
Question: ${question}

Instructions:
1. Give a clear, friendly and helpful answer.
2. Use simple language that college students can understand.
3. Keep the answer relevant to the question.
4. Do not invent college-specific rules, deadlines,
   placement statistics or official information.
5. If the question requires verified college information
   that has not been provided, clearly say that the student
   should check with the college administration.
6. Use a supportive and non-judgmental tone.

Generate the answer:
`;

  const response = await ai.models.generateContent({
model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
}

module.exports = { generateAnswer };
