import express from "express";
import QuizSession from "../models/QuizSession.js";
import { generateQuiz } from "../agent/quizAgent.js";

const router = express.Router();

// POST /api/quiz/generate  → Generate quiz for a topic
router.post("/generate", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic) return res.status(400).json({ error: "Topic is required" });

    const questions = await generateQuiz(topic);

    const session = await QuizSession.create({ topic, questions });

    res.json({
      sessionId: session._id,
      topic: session.topic,
      // Send questions WITHOUT correctAnswer so frontend can't cheat
      questions: session.questions.map((q) => ({
        _id: q._id,
        question: q.question,
        options: q.options,
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate quiz." });
  }
});

// POST /api/quiz/submit  → Submit all answers at once
router.post("/submit", async (req, res) => {
  try {
    const { sessionId, answers } = req.body;
    // answers = ["Option A", "Option C", ...] — array of 10 chosen option texts

    const session = await QuizSession.findById(sessionId);
    if (!session) return res.status(404).json({ error: "Session not found" });
    if (session.completed) return res.status(400).json({ error: "Already submitted" });

    let score = 0;
    const results = session.questions.map((q, i) => {
      const isCorrect = answers[i] === q.correctAnswer;
      if (isCorrect) score++;
      return {
        question: q.question,
        options: q.options,
        yourAnswer: answers[i] || "Not answered",
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
        isCorrect,
      };
    });

    session.userAnswers = answers;
    session.score = score;
    session.completed = true;
    await session.save();

    res.json({ score, total: 10, results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to submit quiz." });
  }
});

export default router;