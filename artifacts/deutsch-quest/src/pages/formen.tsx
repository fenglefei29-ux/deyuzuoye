import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useGameStore } from "@/lib/store";
import { ArrowLeft, Check, X } from "lucide-react";

interface VerbDrill {
  infinitive: string;
  meaning: string;
  pronoun: string;
  answer: string;
}

const DRILLS: VerbDrill[] = [
  { infinitive: "sein", meaning: "to be", pronoun: "ich", answer: "bin" },
  { infinitive: "sein", meaning: "to be", pronoun: "du", answer: "bist" },
  { infinitive: "sein", meaning: "to be", pronoun: "er/sie/es", answer: "ist" },
  { infinitive: "haben", meaning: "to have", pronoun: "ich", answer: "habe" },
  { infinitive: "haben", meaning: "to have", pronoun: "du", answer: "hast" },
  { infinitive: "haben", meaning: "to have", pronoun: "wir", answer: "haben" },
  { infinitive: "gehen", meaning: "to go", pronoun: "ich", answer: "gehe" },
  { infinitive: "gehen", meaning: "to go", pronoun: "er/sie/es", answer: "geht" },
  { infinitive: "sprechen", meaning: "to speak", pronoun: "du", answer: "sprichst" },
  { infinitive: "sprechen", meaning: "to speak", pronoun: "er/sie/es", answer: "spricht" },
  { infinitive: "essen", meaning: "to eat", pronoun: "ich", answer: "esse" },
  { infinitive: "essen", meaning: "to eat", pronoun: "du", answer: "isst" },
  { infinitive: "fahren", meaning: "to drive/go", pronoun: "er/sie/es", answer: "fährt" },
  { infinitive: "können", meaning: "can/to be able to", pronoun: "ich", answer: "kann" },
  { infinitive: "können", meaning: "can/to be able to", pronoun: "wir", answer: "können" },
  { infinitive: "möchten", meaning: "would like", pronoun: "ich", answer: "möchte" },
  { infinitive: "arbeiten", meaning: "to work", pronoun: "du", answer: "arbeitest" },
  { infinitive: "lesen", meaning: "to read", pronoun: "er/sie/es", answer: "liest" },
  { infinitive: "wissen", meaning: "to know", pronoun: "ich", answer: "weiß" },
  { infinitive: "werden", meaning: "to become", pronoun: "du", answer: "wirst" },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Formen() {
  const [, setLocation] = useLocation();
  const unlockModule = useGameStore((state) => state.unlockModule);
  const addMistake = useGameStore((state) => state.addMistake);

  const drills = useMemo(() => shuffle(DRILLS).slice(0, 10), []);
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = drills[index];

  const normalize = (s: string) =>
    s.trim().toLowerCase().replace(/ß/g, "ss");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback) return;

    const isCorrect = normalize(input) === normalize(current.answer);
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) {
      setScore((s) => s + 1);
    } else {
      addMistake({
        id: `formen-${Date.now()}`,
        question: `${current.infinitive} — ${current.pronoun}`,
        correctAnswer: current.answer,
        userAnswer: input || "(leer)",
      });
    }

    setTimeout(() => {
      if (index + 1 < drills.length) {
        setIndex((i) => i + 1);
        setInput("");
        setFeedback(null);
      } else {
        unlockModule("formen");
        setFinished(true);
      }
    }, 900);
  };

  if (finished) {
    return (
      <div className="min-h-[100dvh] bg-[#fdf6e3] flex items-center justify-center p-6">
        <div className="text-center animate-pop-in max-w-md">
          <div className="text-7xl font-display font-black text-amber-900 mb-4">
            {score}/{drills.length}
          </div>
          <p className="text-xl font-serif italic text-amber-900/70 mb-8">
            Verb forms conjugated correctly
          </p>
          <button
            onClick={() => setLocation("/reise")}
            className="bg-amber-900 text-white px-8 py-3 rounded-full font-sans font-bold hover:bg-amber-800 transition-colors"
          >
            Back to the Journey
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#fdf6e3] relative flex flex-col">
      <header className="flex items-center justify-between p-6 max-w-2xl w-full mx-auto">
        <button
          onClick={() => setLocation("/reise")}
          className="text-amber-900/60 hover:text-amber-900 flex items-center gap-2 font-sans font-bold"
        >
          <ArrowLeft size={20} /> Back
        </button>
        <h1 className="text-3xl font-display text-amber-900">
          Formen <span className="font-serif italic text-amber-900/50">Trainer</span>
        </h1>
        <span className="font-sans text-sm text-amber-900/50">
          {index + 1} / {drills.length}
        </span>
      </header>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-amber-900/10">
            <p className="text-sm uppercase tracking-widest text-amber-900/40 font-sans mb-2">
              Conjugate
            </p>
            <h2 className="text-4xl font-display text-amber-900 mb-1">
              {current.infinitive}
            </h2>
            <p className="text-sm font-serif italic text-amber-900/50 mb-6">
              ({current.meaning})
            </p>
            <div className="text-2xl font-serif text-amber-900 mb-6">
              {current.pronoun} ___
            </div>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={feedback !== null}
                autoFocus
                className={`w-full text-center text-2xl font-serif border-b-2 bg-transparent focus:outline-none pb-3 transition-colors ${
                  feedback === "correct"
                    ? "border-green-500 text-green-700"
                    : feedback === "incorrect"
                      ? "border-red-500 text-red-700"
                      : "border-amber-900/20 focus:border-amber-900"
                }`}
                placeholder="type the form..."
              />
              {feedback === "incorrect" && (
                <p className="mt-3 text-red-600 font-sans text-sm">
                  Correct: <span className="font-bold">{current.answer}</span>
                </p>
              )}
              {feedback === null && (
                <button
                  type="submit"
                  className="mt-6 w-full bg-amber-900 text-white py-3 rounded-full font-sans font-bold hover:bg-amber-800 transition-colors"
                >
                  Check
                </button>
              )}
              {feedback && (
                <div
                  className={`mt-6 flex items-center justify-center gap-2 font-sans font-bold ${
                    feedback === "correct" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {feedback === "correct" ? <Check size={20} /> : <X size={20} />}
                  {feedback === "correct" ? "Richtig!" : "Nicht ganz."}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
