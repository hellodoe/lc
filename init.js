import {OpenAI} from "@langchain/openai";
const model = new OpenAI({model: "GPT-5 nano"});
await model.invoke("The sky is");