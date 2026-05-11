import { useState } from "react";
import TopicInput from "./components/TopicInput";
import QuestionCard from "./components/QuestionCard";
import ResultScreen from "./components/ResultScreen";

export default function App() {
  const [phase, setPhase] = useState("input"); // "input" | "quiz" | "result"
  const [session, setSession] = useState(null);
  // { sessionId, topic, questions: [{question, options}] }
  const [answers, setAnswers] = useState(Array(10).fill(null));
  const [result, setResult] = useState(null);
  // { score, total, results: [...] }

  const handleAnswer = (questionIndex, selectedOption) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[questionIndex] = selectedOption;
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">🧠 Quiz Agent</h1>
          <p className="text-gray-500 mt-1">
            Enter a topic — the AI will challenge you with 10 questions!
          </p>
        </div>

        {phase === "input" && (
          <TopicInput
            onQuizReady={(data) => {
              setSession(data);
              setAnswers(Array(10).fill(null));
              setPhase("quiz");
            }}
          />
        )}

        {phase === "quiz" && session && (
          <QuestionCard
            session={session}
            answers={answers}
            onAnswer={handleAnswer}
            onSubmit={(resultData) => {
              setResult(resultData);
              setPhase("result");
            }}
          />
        )}

        {phase === "result" && result && (
          <ResultScreen
            result={result}
            topic={session.topic}
            onRestart={() => {
              setSession(null);
              setResult(null);
              setAnswers(Array(10).fill(null));
              setPhase("input");
            }}
          />
        )}
      </div>
    </div>
  );
}