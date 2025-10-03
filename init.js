import "dotenv/config";
import { OpenAI } from "@langchain/openai";

const model = new OpenAI({
  model: "GPT-5 nano",
  apiKey: process.env.OPENAI_API_KEY, // Pass API key from .env
});

await model.invoke("The sky is");