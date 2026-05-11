export default function ResultScreen({ result, topic, onRestart }) {
  const { score, total, results } = result;
  const percentage = Math.round((score / total) * 100);

  const getGrade = () => {
    if (percentage >= 90) return { label: "Excellent! 🏆", color: "text-yellow-500" };
    if (percentage >= 70) return { label: "Great Job! 🎉", color: "text-green-600" };
    if (percentage >= 50) return { label: "Not Bad! 👍", color: "text-blue-600" };
    return { label: "Keep Practicing! 💪", color: "text-red-500" };
  };

  const grade = getGrade();

  return (
    <div className="space-y-4">
      {/* Score banner */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <p className={`text-2xl font-bold mb-1 ${grade.color}`}>{grade.label}</p>
        <p className="text-gray-500 text-sm mb-4">Topic: <strong>{topic}</strong></p>
        <div className="text-6xl font-black text-gray-800 mb-1">
          {score}<span className="text-3xl text-gray-400">/{total}</span>
        </div>
        <p className="text-gray-500 text-sm">{percentage}% correct</p>

        {/* Progress ring via bar */}
        <div className="mt-4 w-full bg-gray-200 rounded-full h-3">
          <div
            className="h-3 rounded-full transition-all bg-indigo-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <button
          onClick={onRestart}
          className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors"
        >
          Try Another Topic 🔄
        </button>
      </div>

      {/* Detailed breakdown */}
      <div className="space-y-3">
        <h2 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
          Question Breakdown
        </h2>
        {results.map((r, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl border p-4 ${
              r.isCorrect ? "border-green-200" : "border-red-200"
            }`}
          >
            <div className="flex items-start gap-2 mb-2">
              <span className={`text-lg ${r.isCorrect ? "text-green-500" : "text-red-500"}`}>
                {r.isCorrect ? "✅" : "❌"}
              </span>
              <p className="text-sm font-medium text-gray-800 leading-snug">
                {i + 1}. {r.question}
              </p>
            </div>

            <div className="ml-7 space-y-1 text-xs">
              <p className={r.isCorrect ? "text-green-700" : "text-red-600"}>
                Your answer: <strong>{r.yourAnswer}</strong>
              </p>
              {!r.isCorrect && (
                <p className="text-green-700">
                  Correct answer: <strong>{r.correctAnswer}</strong>
                </p>
              )}
              <p className="text-gray-500 mt-1 italic">{r.explanation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}