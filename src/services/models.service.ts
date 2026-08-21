import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatMistralAI } from "@langchain/mistralai";
import { ChatCohere } from "@langchain/cohere";
import config from "../config/config.js";

const geminiModel = new ChatGoogleGenerativeAI({
    model:"gemini-1.5-flash",
    apiKey:config.GOOGLE_API_KEY
});
const mistralModel = new ChatMistralAI({
    model:"mistral-medium-latest",
    apiKey:config.MISTRAL_API_KEY
});
const cohereModel = new ChatCohere({
    model:"command-a-plus-05-2026",
    apiKey:config.COHERE_API_KEY
});