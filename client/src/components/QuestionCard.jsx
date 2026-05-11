import { useState } from "react";

export default function QuestionCard({ session, answers, onAnswer, onSubmit }) {
  const [current, setCurrent] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const { questions, sessionId, topic } = session;
  const q = questions[current];
  const totalAnswered = answers.filter(Boolean).length;

  const handleSubmit = async () => {
    if (totalAnswered < 10) {
      alert("Please answer all 10 questions before submitting!");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:5000/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, answers }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onSubmit(data);
    } catch {
      alert("Failed to submit. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Topic: <strong>{topic}</strong></span>
          <span>{totalAnswered}/10 answered</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all"
            style={{ width: `${(totalAnswered / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Question navigation tabs */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-8 h-8 text-xs font-semibold rounded-lg transition-colors ${
              i === current
                ? "bg-indigo-600 text-white"
                : answers[i]
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wide mb-2">
          Question {current + 1} of 10
        </p>
        <p className="text-gray-800 font-medium text-base mb-5 leading-relaxed">
          {q.question}
        </p>

        <div className="space-y-2.5">
          {q.options.map((option, i) => (
            <button
              key={i}
              onClick={() => onAnswer(current, option)}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                answers[current] === option
                  ? "bg-indigo-600 border-indigo-600 text-white font-semibold"
                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-300"
              }`}
            >
              <span className="font-semibold mr-2">
                {["A", "B", "C", "D"][i]}.
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation + Submit */}
      <div className="flex justify-between items-center">
        <button
          onClick={() => setCurrent((p) => Math.max(0, p - 1))}
          disabled={current === 0}
          className="px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
        >
          ← Previous
        </button>

        {current < 9 ? (
          <button
            onClick={() => setCurrent((p) => p + 1)}
            className="px-4 py-2 text-sm text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting || totalAnswered < 10}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            {submitting ? "Submitting..." : "Submit Quiz 🎯"}
          </button>
        )}
      </div>
    </div>
  );
}