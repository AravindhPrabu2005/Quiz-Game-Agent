import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],       // always 4 options
  correctAnswer: String,   // exact text of correct option
  explanation: String,
});

const quizSessionSchema = new mongoose.Schema({
  topic: { type: String, required: true },
  questions: [questionSchema],
  userAnswers: { type: [String], default: [] }, // stores chosen option text
  score: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("QuizSession", quizSessionSchema);