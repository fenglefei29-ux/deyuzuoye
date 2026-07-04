import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Bird } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Simulate loading to let the chick walk across
    const timer = setTimeout(() => {
      setLoadingComplete(true);
      setTimeout(() => setShowButton(true), 400); // slight delay before button appears
    }, 2000); // 2s matches the animation duration
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-hidden bg-sky-200">
      {/* Dynamic grass and sky backdrop */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 w-full h-1/3 bg-green-500 rounded-t-[100%] scale-150 transform origin-bottom" />
        <div className="absolute bottom-10 left-10 w-20 h-32 bg-green-600 rounded-t-full opacity-80" />
        <div className="absolute bottom-12 right-20 w-16 h-24 bg-green-600 rounded-t-full opacity-80" />
        {/* Clouds */}
        <div className="absolute top-20 left-1/4 w-32 h-12 bg-white rounded-full opacity-60 mix-blend-overlay" />
        <div className="absolute top-32 right-1/4 w-40 h-16 bg-white rounded-full opacity-60 mix-blend-overlay" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[100dvh] px-4">
        {/* Title pops in and settles */}
        <div className="animate-pop-in text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-display font-black text-amber-900 drop-shadow-md">
            Deutsch
            <br />
            <span className="text-red-600">Quest</span>
          </h1>
          <p className="mt-4 text-xl font-serif text-amber-800 italic">A journey through language</p>
        </div>

        {/* Loading Progress */}
        <div className={`w-full max-w-md transition-opacity duration-500 ${loadingComplete ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
          <div className="relative w-full h-2 bg-amber-900/20 rounded-full mb-8">
            <div className="absolute top-[-24px] left-0 animate-chick-walk w-full">
              <Bird className="w-6 h-6 text-amber-600 fill-amber-400 -ml-3" />
            </div>
            <div className="h-full bg-amber-600 rounded-full w-full origin-left scale-x-0 animate-[chick-walk_2s_linear_forwards]" />
          </div>
        </div>

        {/* Begin Button */}
        <div className={`transition-all duration-700 transform ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Button 
            onClick={() => setLocation("/placement")}
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white text-xl px-12 py-8 rounded-full font-display shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
          >
            Begin Journey
          </Button>
        </div>
      </div>
    </div>
  );
}
