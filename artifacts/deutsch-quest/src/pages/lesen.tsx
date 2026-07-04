import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Play, Pause, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

const TEXT = {
  de: "Es war einmal ein kleines süßes Mädchen, das hatte jedermann lieb, der sie nur ansah. Am allerliebsten aber ihre Großmutter, die wusste gar nicht, was sie dem Kinde alles geben sollte. Einmal schenkte sie ihm ein Käppchen von rotem Sammet, und weil ihm das so wohl stand und es nichts anderes mehr tragen wollte, hieß es nur noch das Rotkäppchen.",
  en: "Once upon a time there was a sweet little girl. Everyone who saw her liked her, but most of all her grandmother, who did not know what to give the child next. Once she gave her a little cap of red velvet, and because it suited her so well, and she wanted to wear it all the time, she came to be known as Little Red Riding Hood."
};

export default function Lesen() {
  const [, setLocation] = useLocation();
  const [revealedLength, setRevealedLength] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEnglish, setShowEnglish] = useState(false);
  const textContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let t: ReturnType<typeof setInterval>;
    if (isPlaying && revealedLength < TEXT.de.length) {
      t = setInterval(() => {
        setRevealedLength(l => l + 1);
      }, 50); // reading speed
    } else if (revealedLength >= TEXT.de.length) {
      setIsPlaying(false);
    }
    return () => clearInterval(t);
  }, [isPlaying, revealedLength]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const reset = () => {
    setIsPlaying(false);
    setRevealedLength(0);
  };

  const revealedText = TEXT.de.slice(0, revealedLength);
  const remainingText = TEXT.de.slice(revealedLength);

  return (
    <div className="min-h-[100dvh] bg-[#2a2a2a] text-zinc-300 p-6 md:p-12 flex flex-col font-mono selection:bg-zinc-700">
      <header className="flex items-center justify-between mb-16">
        <button onClick={() => setLocation("/reise")} className="text-zinc-500 hover:text-zinc-300 flex items-center gap-2 text-sm uppercase tracking-widest">
          <ArrowLeft size={16} /> Zurück
        </button>
        <div className="flex gap-4">
          <Button variant="outline" size="sm" onClick={() => setShowEnglish(!showEnglish)} className="bg-transparent border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500">
            {showEnglish ? 'Hide Gloss' : 'Show Gloss'}
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center max-w-3xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-display text-white mb-16 opacity-80 text-center tracking-wide">
          Rotkäppchen
        </h1>

        <div 
          ref={textContainerRef}
          className="text-2xl md:text-4xl leading-relaxed text-left w-full min-h-[40vh] relative break-words"
          style={{ wordSpacing: '0.2em' }}
        >
          <span className="text-zinc-100 transition-colors">{revealedText}</span>
          {/* Synchronized blinking cursor */}
          <span className="inline-block w-[1ch] h-[1em] bg-yellow-500 animate-pulse ml-[2px] align-text-bottom opacity-80" />
          {/* Invisible remaining text to maintain layout shape */}
          <span className="opacity-0">{remainingText}</span>
        </div>

        {showEnglish && (
          <div className="mt-12 p-6 border-t border-zinc-800 text-zinc-500 font-serif text-xl italic animate-pop-in">
            {TEXT.en}
          </div>
        )}

        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-zinc-900 p-4 rounded-full border border-zinc-800 shadow-2xl">
          <button 
            onClick={reset}
            className="p-3 text-zinc-400 hover:text-white transition-colors"
          >
            <RotateCcw size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {isPlaying ? <Pause size={24} className="fill-current" /> : <Play size={24} className="fill-current ml-1" />}
          </button>
        </div>
      </main>
    </div>
  );
}
