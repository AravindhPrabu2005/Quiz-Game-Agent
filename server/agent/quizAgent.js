import { ChatGroq } from "@langchain/groq";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { z } from "zod";

// ✅ Zod schema for a single question
const QuestionSchema = z.object({
  question: z.string().describe("The quiz question text"),
  options: z
    .array(z.string())
    .length(4)
    .describe("Exactly 4 answer options, only one is correct"),
  correctAnswer: z
    .string()
    .describe("The exact text of the correct option from the options array"),
  explanation: z
    .string()
    .describe("A brief explanation of why the answer is correct"),
});

// ✅ Zod schema for the full quiz (10 questions)
const QuizSchema = z.object({
  questions: z
    .array(QuestionSchema)
    .length(10)
    .describe("Exactly 10 multiple choice questions"),
});

export async function generateQuiz(topic) {
  const llm = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0.7,
    apiKey: process.env.GROQ_API_KEY,
  });

  // ✅ Bind the Zod schema to the model — LangChain handles the rest
  const structuredLlm = llm.withStructuredOutput(QuizSchema);

  const prompt = ChatPromptTemplate.fromMessages([
    [
      "system",
      `You are a quiz generator. Generate exactly 10 multiple choice questions on the given topic.
Each question must have exactly 4 options and one correct answer.
Make questions progressively slightly harder. Keep options concise.`,
    ],
    ["human", "Generate a quiz on the topic: {topic}"],
  ]);

  // ✅ Build the chain: prompt → structuredLlm
  const chain = prompt.pipe(structuredLlm);

  const result = await chain.invoke({ topic });

  // result is already a validated JS object matching QuizSchema — no JSON.parse needed!
  return result.questions;
}