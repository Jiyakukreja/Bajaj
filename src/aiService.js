const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = process.env.GEMINI_API_KEY;

let modelInstance = null;

function getModel() {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment");
  }
  if (!modelInstance) {
    const genAI = new GoogleGenerativeAI(apiKey);
    modelInstance = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }
  return modelInstance;
}

async function getSingleWordAnswer(question) {
  const model = getModel();

  const prompt = `Answer the following question in one concise word only. If a multi-word answer is required, respond with the single most important word.\n\nQuestion: ${question}\n\nAnswer (one word):`;

  const result = await model.generateContent(prompt);
  const text = (result.response.text() || "").trim();

  if (!text) {
    throw new Error("Empty response from AI model");
  }

  const oneWord = text.split(/[\s,.;:!?\n]+/)[0];
  return oneWord || text;
}

module.exports = {
  getSingleWordAnswer,
};
