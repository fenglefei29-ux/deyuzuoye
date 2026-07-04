import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useGameStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";

const QUESTIONS = [
  {
    q: "How do you say 'Good morning' in German?",
    options: ["Guten Abend", "Guten Morgen", "Gute Nacht", "Hallo"],
    correct: 1
  },
  {
    q: "Which article goes with 'Mädchen' (girl)?",
    options: ["der", "die", "das", "den"],
    correct: 2
  },
  {
    q: "Translate: 'I am reading a book.'",
    options: ["Ich lese ein Buch.", "Ich lesen ein Buch.", "Ich gelesen ein Buch.", "Ich lies ein Buch."],
    correct: 0
  },
  {
    q: "What is the past participle of 'gehen' (to go)?",
    options: ["gegeht", "gegangen", "gegehen", "gingen"],
    correct: 1
  },
  {
    q: "Choose the correct relative pronoun: 'Das ist der Mann, ___ ich gestern gesehen habe.'",
    options: ["der", "den", "dem", "dessen"],
    correct: 1
  }
];

export default function Placement() {
  const [, setLocation] = useLocation();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  
  const setProfile = useGameStore(state => state.setProfile);
  const addMistake = useGameStore(state => state.addMistake);

  const handleAnswer = (idx: number) => {
    const q = QUESTIONS[currentIdx];
    const isCorrect = idx === q.correct;
    
    if (isCorrect) {
      setScore(s => s + 1);
    } else {
      addMistake({
        id: `pl-${Date.now()}-${currentIdx}`,
        question: q.q,
        correctAnswer: q.options[q.correct],
        userAnswer: q.options[idx]
      });
    }

    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(c => c + 1);
    } else {
      setIsRevealing(true);
      setTimeout(() => setShowResult(true), 1500); // Dramatic pause
    }
  };

  const finishTest = () => {
    const level = score >= 4 ? 'S' : 'A';
    setProfile({ level });
    setLocation("/character");
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background">
      {!isRevealing && !showResult && (
        <Card className="w-full max-w-lg shadow-xl border-2 border-border/50 bg-card">
          <CardContent className="p-8">
            <div className="mb-8 flex justify-between items-center text-sm font-serif text-muted-foreground">
              <span>Placement Test</span>
              <span>{currentIdx + 1} / {QUESTIONS.length}</span>
            </div>
            
            <h2 className="text-2xl font-display text-foreground mb-8">
              {QUESTIONS[currentIdx].q}
            </h2>

            <div className="space-y-4">
              {QUESTIONS[currentIdx].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  className="w-full text-left p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-lg font-sans"
                >
                  {opt}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {isRevealing && !showResult && (
        <div className="animate-pulse text-2xl font-serif italic text-muted-foreground">
          Evaluating your proficiency...
        </div>
      )}

      {showResult && (
        <div className="text-center animate-pop-in">
          <h2 className="text-4xl font-display mb-4">Your result is ready!</h2>
          <div className="mb-8">
            <span className="text-8xl font-black text-primary drop-shadow-lg">
              Level {score >= 4 ? 'S' : 'A'}
            </span>
          </div>
          <p className="text-xl font-serif text-muted-foreground mb-8">
            {score >= 4 ? "Excellent grasp of German grammar!" : "A perfect place to begin your journey."}
          </p>
          <Button 
            onClick={finishTest}
            size="lg"
            className="bg-primary text-primary-foreground text-xl px-10 py-6 rounded-full"
          >
            Create Character File
          </Button>
        </div>
      )}
    </div>
  );
}
