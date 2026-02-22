"use client";

import { useState } from "react";

type Personality = "bold" | "sweet" | "social";

const questions = [
  {
    question: "It's Saturday morning. What's your ideal plan?",
    answers: [
      { text: "Solo hike to a new trail I've never tried", personality: "bold" as Personality },
      { text: "Bake something delicious and eat it in bed", personality: "sweet" as Personality },
      { text: "Brunch with the whole friend group", personality: "social" as Personality },
    ],
  },
  {
    question: "Pick your go-to movie genre:",
    answers: [
      { text: "Action / thriller — the more intense the better", personality: "bold" as Personality },
      { text: "Romantic comedy — cozy and feel-good", personality: "sweet" as Personality },
      { text: "Comedy — something everyone can enjoy together", personality: "social" as Personality },
    ],
  },
  {
    question: "How do you handle a stressful deadline?",
    answers: [
      { text: "Lock in and power through solo", personality: "bold" as Personality },
      { text: "Take a break, reset, then tackle it refreshed", personality: "sweet" as Personality },
      { text: "Rally the team and divide and conquer", personality: "social" as Personality },
    ],
  },
  {
    question: "What's your ideal vacation?",
    answers: [
      { text: "Backpacking somewhere off the beaten path", personality: "bold" as Personality },
      { text: "A cozy cabin in the mountains with zero plans", personality: "sweet" as Personality },
      { text: "A group trip to a city full of restaurants and bars", personality: "social" as Personality },
    ],
  },
  {
    question: "How do you take your coffee (or wish you did)?",
    answers: [
      { text: "Black, straight up — no fuss", personality: "bold" as Personality },
      { text: "With lots of milk and a little sweetness", personality: "sweet" as Personality },
      { text: "Whatever the barista recommends — I love chatting with them", personality: "social" as Personality },
    ],
  },
];

const results = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity. No sugar-coating, no shortcuts.",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter. You find joy in the little things.",
  },
  social: {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company. So is everything else.",
  },
};

function calculateResult(answers: Personality[]): Personality {
  const counts: Record<Personality, number> = { bold: 0, sweet: 0, social: 0 };
  for (const a of answers) counts[a]++;
  return (Object.entries(counts) as [Personality, number][]).reduce((best, curr) =>
    curr[1] > best[1] ? curr : best
  )[0];
}

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [showResult, setShowResult] = useState(false);

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    if (currentQuestion === questions.length - 1) {
      setAnswers(newAnswers);
      setShowResult(true);
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function handleRestart() {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const winner = calculateResult(answers);
    const result = results[winner];
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-sm border border-gray-100 px-10 py-12 text-center">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-6">
            Your coffee personality
          </p>
          <h1 className="text-4xl font-bold text-black mb-3">{result.name}</h1>
          <p className="text-gray-500 mb-8">{result.tagline}</p>
          <div className="bg-gray-50 rounded-xl px-6 py-5 mb-10">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Your drink</p>
            <p className="text-2xl font-semibold text-black">{result.coffee}</p>
          </div>
          <button
            onClick={handleRestart}
            className="w-full bg-black text-white py-3.5 rounded-xl font-medium hover:bg-gray-900 transition-colors"
          >
            Take it again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-sm border border-gray-100 px-10 py-10">
        {/* Progress */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-medium text-gray-400">
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>
        <div className="w-full h-0.5 bg-gray-100 mb-8 rounded-full">
          <div
            className="h-0.5 bg-black rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <h2 className="text-xl font-semibold text-black mb-6 leading-snug">{q.question}</h2>

        {/* Answers */}
        <div className="flex flex-col gap-3">
          {q.answers.map((answer) => (
            <button
              key={answer.text}
              onClick={() => handleAnswer(answer.personality)}
              className="w-full text-left px-5 py-4 border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-black hover:bg-gray-50 transition-colors"
            >
              {answer.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
