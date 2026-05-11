import { useState } from "react";

export default function TopicInput({ onQuizReady }) {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onQuizReady(data);
    } catch (err) {
      setError(err.message || "Failed to generate quiz.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = ["React.js", "World History", "Python Basics", "DSA", "Cricket"];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        What topic do you want to be quizzed on?
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          placeholder="e.g. JavaScript, Indian History, Machine Learning..."
          className="flex-1 px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          {loading ? "Generating..." : "Start Quiz ✨"}
        </button>
      </div>

      {/* Suggestions */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="text-xs text-gray-400">Try:</span>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => setTopic(s)}
            className="text-xs px-3 py-1 bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 rounded-full transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      {loading && (
        <div className="mt-4 text-sm text-indigo-600 animate-pulse text-center">
          🤖 AI is crafting 10 questions on "{topic}"...
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
    </div>
  );
}