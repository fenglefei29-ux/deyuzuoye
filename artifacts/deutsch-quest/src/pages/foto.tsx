import { useState, useRef } from "react";
import { useLocation } from "wouter";
import { useGameStore } from "@/lib/store";
import { ArrowLeft, Camera, X } from "lucide-react";

export default function Foto() {
  const [, setLocation] = useLocation();
  const photos = useGameStore(state => state.photos);
  const addPhoto = useGameStore(state => state.addPhoto);
  
  const [isCapturing, setIsCapturing] = useState(false);
  const [flash, setFlash] = useState(false);
  const [caption, setCaption] = useState("");
  const [tempPhoto, setTempPhoto] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleShutterClick = () => {
    // Trigger file input
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simulate flash
    setFlash(true);
    setTimeout(() => setFlash(false), 200);

    const reader = new FileReader();
    reader.onload = (event) => {
      setTempPhoto(event.target?.result as string);
      setIsCapturing(true);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (tempPhoto && caption) {
      addPhoto({
        id: `photo-${Date.now()}`,
        dataUrl: tempPhoto,
        caption,
        timestamp: Date.now()
      });
      setIsCapturing(false);
      setTempPhoto(null);
      setCaption("");
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#fdf6e3] relative">
      {flash && <div className="fixed inset-0 bg-white z-50 pointer-events-none animate-pulse" />}
      
      <div className="max-w-4xl mx-auto p-6 pt-12">
        <header className="flex items-center justify-between mb-12">
          <button onClick={() => setLocation("/reise")} className="text-amber-900/60 hover:text-amber-900 flex items-center gap-2 font-sans font-bold">
            <ArrowLeft size={20} /> Back
          </button>
          <h1 className="text-4xl font-display text-amber-900">Foto <span className="font-serif italic text-amber-900/50">Gallery</span></h1>
          
          <button 
            onClick={handleShutterClick}
            className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 border-4 border-white ring-2 ring-red-600/20"
          >
            <div className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center">
              <Camera size={24} className="text-white" />
            </div>
          </button>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
          />
        </header>

        {isCapturing && tempPhoto && (
          <div className="fixed inset-0 bg-black/80 z-40 flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-[#fdf6e3] p-4 pb-8 rounded-sm shadow-2xl max-w-sm w-full animate-pop-in relative">
              <button 
                onClick={() => setIsCapturing(false)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-amber-900"
              >
                <X size={20} />
              </button>
              
              <div className="aspect-square bg-zinc-200 mb-6 overflow-hidden">
                <img src={tempPhoto} alt="Captured" className="w-full h-full object-cover" />
              </div>
              
              <input
                type="text"
                value={caption}
                onChange={e => setCaption(e.target.value)}
                placeholder="Write a caption (e.g., Leckeres Essen!)"
                className="w-full text-center font-serif text-xl bg-transparent border-b-2 border-amber-900/20 focus:outline-none focus:border-amber-900 pb-2 mb-6"
                autoFocus
              />
              
              <button 
                onClick={handleSave}
                disabled={!caption.trim()}
                className="w-full bg-amber-900 text-white py-3 rounded-sm font-sans font-bold hover:bg-amber-800 disabled:opacity-50"
              >
                Save to Album
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map(photo => (
            <div key={photo.id} className="bg-white p-3 pb-8 rounded-sm shadow-md hover:shadow-xl transition-shadow transform hover:-rotate-1 relative group">
              <div className="aspect-square bg-zinc-100 mb-4 overflow-hidden">
                <img src={photo.dataUrl} alt={photo.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="text-center font-serif text-lg text-amber-950">{photo.caption}</p>
            </div>
          ))}
          {photos.length === 0 && (
            <div className="col-span-full text-center py-20">
              <p className="text-2xl font-serif italic text-amber-900/40">Your photo album is empty.<br/>Take a picture of something German!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
