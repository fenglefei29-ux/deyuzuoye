import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGameStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const AVATARS = [
  { id: "1", src: "/images/avatar-1.png", label: "Traveler" },
  { id: "2", src: "/images/avatar-2.png", label: "Explorer" }
];

export default function Character() {
  const [, setLocation] = useLocation();
  const profile = useGameStore(state => state.profile);
  const setProfile = useGameStore(state => state.setProfile);
  
  const [name, setName] = useState(profile.name || "");
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatarId || "1");

  const handleComplete = () => {
    if (!name.trim()) return;
    setProfile({ name, avatarId: selectedAvatar });
    setLocation("/reise");
  };

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #d32f2f 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="z-10 w-full max-w-2xl animate-pop-in">
        <h1 className="text-4xl md:text-5xl font-display text-center mb-8 text-amber-900">
          Reisepass
        </h1>
        
        <Card className="border-4 border-amber-900/10 shadow-2xl bg-[#fffbf0]">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Left col: Avatar */}
              <div className="flex flex-col items-center space-y-6">
                <div className="w-48 h-48 rounded-xl overflow-hidden border-4 border-white shadow-md bg-white p-2 transform -rotate-2">
                  <img 
                    src={AVATARS.find(a => a.id === selectedAvatar)?.src} 
                    alt="Avatar" 
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                
                <div className="flex gap-4">
                  {AVATARS.map(avatar => (
                    <button
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all hover:scale-110 ${selectedAvatar === avatar.id ? 'border-primary ring-4 ring-primary/20 scale-110' : 'border-transparent opacity-60'}`}
                    >
                      <img src={avatar.src} alt={avatar.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right col: Details */}
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-sans uppercase tracking-widest text-muted-foreground">Name of Bearer</Label>
                  <Input 
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name..."
                    className="text-2xl font-serif border-b-2 border-t-0 border-l-0 border-r-0 border-amber-900/20 bg-transparent rounded-none focus-visible:ring-0 focus-visible:border-primary px-0 pb-2"
                  />
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-sans uppercase tracking-widest text-muted-foreground">Language Level</div>
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-black font-display text-primary">{profile.level || 'A'}</span>
                    <div className="text-sm text-amber-900/60 font-serif leading-tight">
                      Official Assessment <br/>
                      <span className="opacity-50">Geprüft und bestätigt</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8">
                  <Button 
                    onClick={handleComplete}
                    disabled={!name.trim()}
                    className="w-full bg-secondary hover:bg-secondary/90 text-white text-lg py-6 shadow-lg rounded-xl transition-transform hover:scale-105 active:scale-95"
                  >
                    Stamp Passport & Begin
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
