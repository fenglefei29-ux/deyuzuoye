import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useGameStore, Mistake } from "@/lib/store";
import { ArrowLeft } from "lucide-react";

export default function Ewig() {
  const [, setLocation] = useLocation();
  const [phase, setPhase] = useState<"intro" | "review">("intro");
  const mistakes = useGameStore(state => state.mistakes);
  const removeMistake = useGameStore(state => state.removeMistake);
  const addMistake = useGameStore(state => state.addMistake);
  
  const [activeMistake, setActiveMistake] = useState<Mistake | null>(null);
  const [inputVal, setInputVal] = useState("");
  const [feedback, setFeedback] = useState<"none" | "correct" | "wrong">("none");

  useEffect(() => {
    if (phase === "intro") {
      setTimeout(() => setPhase("review"), 2500);
    } else {
      if (mistakes.length > 0 && !activeMistake) {
        setActiveMistake(mistakes[0]);
      }
    }
  }, [phase, mistakes, activeMistake]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMistake || !inputVal.trim()) return;

    if (inputVal.toLowerCase().trim() === activeMistake.correctAnswer.toLowerCase()) {
      setFeedback("correct");
      setTimeout(() => {
        removeMistake(activeMistake.id);
        setActiveMistake(null);
        setInputVal("");
        setFeedback("none");
      }, 1000);
    } else {
      setFeedback("wrong");
      setTimeout(() => {
        // move to back of queue
        removeMistake(activeMistake.id);
        addMistake({ ...activeMistake, id: `ewig-${Date.now()}` });
        setActiveMistake(null);
        setInputVal("");
        setFeedback("none");
      }, 1000);
    }
  };

  if (phase === "intro") {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-indigo-950 text-white overflow-hidden">
        <div className="relative w-64 h-32 flex items-center justify-center">
          <div className="absolute text-8xl font-display font-black text-indigo-300 animate-[slide-e-left_2s_forwards]">e</div>
          <div className="absolute text-8xl font-display font-black text-indigo-300 animate-[slide-e-right_2s_forwards] rotate-180">e</div>
          {/* Merging into infinity visual trick */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 animate-[fade-in-infinity_2s_forwards_1s]">
            <svg width="200" height="100" viewBox="0 0 200 100" className="stroke-indigo-400 fill-transparent stroke-[10] drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]">
              <path d="M 50 50 C 0 0, 0 100, 50 50 C 100 0, 100 100, 150 50 C 200 0, 200 100, 150 50 C 100 0, 100 100, 50 50 Z" />
            </svg>
          </div>
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slide-e-left { 0% { transform: translateX(-100px); opacity: 0; } 50% { transform: translateX(-20px); opacity: 1; } 100% { transform: translateX(0) scale(0); opacity: 0; } }
          @keyframes slide-e-right { 0% { transform: translateX(100px) rotate(180deg); opacity: 0; } 50% { transform: translateX(20px) rotate(180deg); opacity: 1; } 100% { transform: translateX(0) rotate(180deg) scale(0); opacity: 0; } }
          @keyframes fade-in-infinity { 0% { opacity: 0; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
        `}} />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-indigo-50 flex flex-col items-center p-6 pt-12">
      <button onClick={() => setLocation("/reise")} className="absolute top-6 left-6 text-indigo-900/60 hover:text-indigo-900 flex items-center gap-2 font-sans font-bold">
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="text-4xl font-display text-indigo-950 mb-12">Ewig <span className="font-serif italic text-indigo-900/50">The Eternal Loop</span></h1>

      {mistakes.length === 0 ? (
        <div className="text-center mt-20 animate-pop-in">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-6">
            <svg width="40" height="20" viewBox="0 0 200 100" className="stroke-indigo-300 fill-transparent stroke-[15]">
              <path d="M 50 50 C 0 0, 0 100, 50 50 C 100 0, 100 100, 150 50 C 200 0, 200 100, 150 50 C 100 0, 100 100, 50 50 Z" />
            </svg>
          </div>
          <p className="text-xl text-indigo-900/60 font-serif italic">Your mind is clear. No mistakes to review.</p>
        </div>
      ) : (
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-100">
            <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(1 - mistakes.length / (mistakes.length + 1)) * 100}%` }} />
          </div>
          
          <div className="text-sm font-sans uppercase tracking-widest text-indigo-400 mb-6 font-bold text-center">
            {mistakes.length} remaining in the loop
          </div>
          
          {activeMistake && (
            <div key={activeMistake.id} className="animate-pop-in">
              <div className="text-3xl md:text-4xl font-display text-indigo-950 text-center mb-8">
                {activeMistake.question}
              </div>
              
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="Correct the mistake..."
                  className={`w-full text-center text-2xl py-4 border-b-2 bg-transparent focus:outline-none transition-colors
                    ${feedback === 'correct' ? 'border-green-500 text-green-600' : 
                      feedback === 'wrong' ? 'border-red-500 text-red-600' : 
                      'border-indigo-200 focus:border-indigo-500 text-indigo-900'}`}
                  autoFocus
                  readOnly={feedback !== 'none'}
                />
              </form>

              {feedback === 'correct' && <div className="text-center text-green-500 font-bold mt-4 animate-pop-in">Richtig! Correct!</div>}
              {feedback === 'wrong' && <div className="text-center text-red-500 font-bold mt-4 animate-pop-in">Not quite... The answer is {activeMistake.correctAnswer}</div>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
