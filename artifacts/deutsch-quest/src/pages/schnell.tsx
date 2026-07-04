import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useGameStore } from "@/lib/store";

const VOCAB = [
  { q: "der Hund", a: "dog" },
  { q: "die Katze", a: "cat" },
  { q: "das Haus", a: "house" },
  { q: "der Baum", a: "tree" },
  { q: "schnell", a: "fast" },
  { q: "langsam", a: "slow" },
  { q: "essen", a: "eat" },
  { q: "trinken", a: "drink" },
  { q: "das Wasser", a: "water" },
  { q: "das Brot", a: "bread" }
];

export default function Schnell() {
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState<"intro" | "split" | "countdown" | "quiz" | "result">("intro");
  const [timeLeft, setTimeLeft] = useState(30);
  const [currentWord, setCurrentWord] = useState(VOCAB[0]);
  const [inputVal, setInputVal] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const unlockModule = useGameStore(state => state.unlockModule);
  const addMistake = useGameStore(state => state.addMistake);

  // Intro Animation Sequence
  useEffect(() => {
    if (phase === "intro") {
      const t = setTimeout(() => setPhase("split"), 1000);
      return () => clearTimeout(t);
    } else if (phase === "split") {
      const t = setTimeout(() => setPhase("countdown"), 1500);
      return () => clearTimeout(t);
    } else if (phase === "countdown") {
      let count = 3;
      const t = setInterval(() => {
        count--;
        if (count === 0) {
          clearInterval(t);
          setPhase("quiz");
        }
      }, 1000);
      return () => clearInterval(t);
    } else if (phase === "quiz") {
      inputRef.current?.focus();
      const t = setInterval(() => {
        setTimeLeft(l => {
          if (l <= 1) {
            clearInterval(t);
            setPhase("result");
            unlockModule("schnell"); // unlock milestone
            return 0;
          }
          return l - 1;
        });
      }, 1000);
      return () => clearInterval(t);
    }
    return undefined;
  }, [phase, unlockModule]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    
    const isCorrect = inputVal.toLowerCase().trim() === currentWord.a.toLowerCase();
    if (isCorrect) {
      setScore(s => s + 10 + streak * 5);
      setStreak(s => s + 1);
    } else {
      setStreak(0);
      addMistake({
        id: `schnell-${Date.now()}`,
        question: currentWord.q,
        correctAnswer: currentWord.a,
        userAnswer: inputVal
      });
    }
    
    setInputVal("");
    setCurrentWord(VOCAB[Math.floor(Math.random() * VOCAB.length)]);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-zinc-950 text-white flex items-center justify-center">
      
      {/* INTRO / SPLIT ANIMATION */}
      {(phase === "intro" || phase === "split") && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-[20rem] font-display font-black text-white relative">
            S
            {phase === "split" && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-4 h-[200vh] bg-yellow-400 origin-top animate-[scale-y-100_0.2s_ease-out_forwards] shadow-[0_0_50px_rgba(250,204,21,1)]" />
            )}
          </div>
        </div>
      )}
      
      {phase === "split" && (
        <>
          <div className="absolute top-0 left-0 w-1/2 h-full bg-white transition-transform duration-[1.5s] ease-in-out -translate-x-full animate-[slide-left_1.5s_forwards]" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white transition-transform duration-[1.5s] ease-in-out translate-x-full animate-[slide-right_1.5s_forwards]" />
        </>
      )}

      {/* COUNTDOWN */}
      {phase === "countdown" && (
        <div className="text-9xl font-display font-black text-yellow-400 animate-pulse drop-shadow-2xl">
          Bereit?
        </div>
      )}

      {/* QUIZ */}
      {phase === "quiz" && (
        <div className="w-full max-w-2xl px-6 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-12 font-mono text-xl">
            <div className="text-zinc-400">Time: <span className="text-white font-bold">{timeLeft}s</span></div>
            <div className="text-yellow-400 font-bold">Score: {score}</div>
          </div>
          
          <div className="text-2xl text-zinc-500 mb-2">Translate:</div>
          <div className="text-6xl md:text-8xl font-display font-bold mb-12 text-center break-words">
            {currentWord.q}
          </div>
          
          <form onSubmit={handleSubmit} className="w-full relative">
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              className="w-full bg-transparent border-b-4 border-zinc-700 text-center text-4xl py-4 focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-zinc-700"
              placeholder="English translation..."
              autoFocus
              autoComplete="off"
            />
            {streak >= 3 && (
              <div className="absolute -top-8 right-0 text-orange-500 font-bold text-xl animate-bounce">
                {streak}x Combo!
              </div>
            )}
          </form>
        </div>
      )}

      {/* RESULT */}
      {phase === "result" && (
        <div className="text-center animate-pop-in">
          <h2 className="text-4xl font-display mb-4 text-zinc-400">Zeit um!</h2>
          <div className="text-8xl font-black text-yellow-400 mb-8">{score}</div>
          <p className="text-xl mb-12">New words added to Ewig mistake bank.</p>
          <button 
            onClick={() => setLocation("/reise")}
            className="bg-white text-black px-8 py-4 rounded-full text-xl font-bold hover:scale-105 transition-transform"
          >
            Zurück zur Reise
          </button>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scale-y-100 { from { transform: translateX(-50%) scaleY(0); } to { transform: translateX(-50%) scaleY(1); } }
        @keyframes slide-left { from { transform: translateX(0); } to { transform: translateX(-100%); } }
        @keyframes slide-right { from { transform: translateX(0); } to { transform: translateX(100%); } }
      `}} />
    </div>
  );
}
