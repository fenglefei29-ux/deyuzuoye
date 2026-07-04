import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useGameStore } from "@/lib/store";

export default function Hub() {
  const [, setLocation] = useLocation();
  const profile = useGameStore(state => state.profile);
  
  // Progress determines the backdrop
  const hasFinishedSchnell = profile.unlockedModules.includes("schnell");
  const bgImage = hasFinishedSchnell ? "/images/bg-berlin.png" : "/images/bg-munich.png";
  const cityLabel = hasFinishedSchnell ? "Berlin" : "München";

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-background">
      {/* City Backdrop */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 opacity-60"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />

      <div className="relative z-10 p-6 md:p-12 flex flex-col min-h-[100dvh]">
        {/* Passport Snippet */}
        <header className="flex items-center justify-between animate-pop-in bg-white/60 backdrop-blur-md p-4 rounded-2xl shadow-sm border border-white/40 max-w-sm mb-12">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm bg-white">
              <img src={`/images/avatar-${profile.avatarId}.png`} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="font-display text-xl text-amber-900">{profile.name}</h2>
              <p className="text-sm font-sans text-muted-foreground uppercase tracking-widest">
                Level {profile.level} • {cityLabel}
              </p>
            </div>
          </div>
        </header>

        {/* Letter Navigation */}
        <div className="flex-1 flex items-center justify-center">
          <div className="flex gap-8 md:gap-16">
            <NavLetter letter="S" label="Schnell" onClick={() => setLocation("/schnell")} delay="0ms" />
            <NavLetter letter="E" label="Ewig" onClick={() => setLocation("/ewig")} delay="100ms" />
            <NavLetter letter="F" label="Formen" onClick={() => setLocation("/formen")} delay="200ms" />
            <NavLetter letter="L" label="Lesen" onClick={() => setLocation("/lesen")} delay="300ms" />
          </div>
        </div>
      </div>
    </div>
  );
}

function NavLetter({ letter, label, onClick, delay }: { letter: string, label: string, onClick: () => void, delay: string }) {
  return (
    <button 
      onClick={onClick}
      className="group flex flex-col items-center gap-4 animate-pop-in"
      style={{ animationDelay: delay }}
    >
      <div className="w-24 h-32 md:w-32 md:h-40 bg-white/80 backdrop-blur-md rounded-2xl border-4 border-amber-900/10 shadow-xl flex items-center justify-center transition-all duration-300 group-hover:-translate-y-4 group-hover:scale-110 group-hover:border-primary group-hover:shadow-primary/20 relative overflow-hidden">
        <span className="text-6xl md:text-8xl font-display font-black text-amber-900 group-hover:text-primary transition-colors">
          {letter}
        </span>
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <span className="font-serif text-lg md:text-xl text-amber-900/80 group-hover:text-primary transition-colors italic">
        {label}
      </span>
    </button>
  );
}
