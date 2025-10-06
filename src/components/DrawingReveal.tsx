import { useState, useEffect } from "react";
import dessinImage from "@/assets/dessin.jpeg";
import lettreImage from "@/assets/lettre.jpeg";

interface DrawingRevealProps {
  onComplete: () => void;
}

export const DrawingReveal = ({ onComplete }: DrawingRevealProps) => {
  const [showDrawing, setShowDrawing] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowDrawing(true), 300);
    setTimeout(() => setShowLetter(true), 1500);
    setTimeout(() => setShowButton(true), 2500);
  }, []);

  return (
    <div className="notebook-paper paper-texture min-h-screen py-16 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Title with handwriting */}
        <div className="text-center animate-fadeIn">
          <h2 className="text-5xl md:text-7xl font-handwriting font-bold text-primary mb-4">
            Des souvenirs précieux ♥
          </h2>
          <p className="text-xl md:text-2xl font-indie text-foreground/70">
            Créés avec amour, pour toi
          </p>
          {/* Underline doodle */}
          <div className="flex justify-center mt-2">
            <svg width="200" height="10" viewBox="0 0 200 10" className="text-primary">
              <path
                d="M 10 5 Q 50 2, 100 5 T 190 5"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Drawing - taped to page */}
        {showDrawing && (
          <div 
            className="relative animate-slideUp transform hover:scale-105 transition-transform duration-300"
            style={{ animationDelay: "0.2s" }}
          >
            {/* Tape pieces */}
            <div className="tape absolute -top-4 left-8 w-20 h-10 transform -rotate-12 z-10" />
            <div className="tape absolute -top-4 right-8 w-20 h-10 transform rotate-12 z-10" />
            
            {/* Photo with shadow */}
            <div className="relative transform rotate-1 hover:rotate-0 transition-transform">
              <div className="bg-white p-3 md:p-4 shadow-xl border-2 border-border">
                <img
                  src={dessinImage}
                  alt="Notre dessin"
                  className="w-full h-auto"
                />
              </div>
              {/* Handwritten note */}
              <div className="absolute -bottom-6 -right-4 bg-accent/10 px-4 py-2 transform rotate-3 border-2 border-accent/30">
                <p className="font-handwriting text-lg text-primary">
                  Nous deux ! 💕
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Letter - taped to page */}
        {showLetter && (
          <div 
            className="relative animate-slideUp transform hover:scale-105 transition-transform duration-300"
            style={{ animationDelay: "0.4s" }}
          >
            {/* Tape pieces */}
            <div className="tape absolute -top-4 left-12 w-20 h-10 transform -rotate-6 z-10" />
            <div className="tape absolute -top-4 right-12 w-20 h-10 transform rotate-6 z-10" />
            
            {/* Photo with shadow */}
            <div className="relative transform -rotate-1 hover:rotate-0 transition-transform">
              <div className="bg-white p-3 md:p-4 shadow-xl border-2 border-border">
                <img
                  src={lettreImage}
                  alt="Ma lettre d'amour"
                  className="w-full h-auto"
                />
              </div>
              {/* Handwritten note */}
              <div className="absolute -bottom-6 -left-4 bg-secondary/10 px-4 py-2 transform -rotate-3 border-2 border-secondary/30">
                <p className="font-handwriting text-lg text-secondary">
                  Ton Laza ♥
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Continue button */}
        {showButton && (
          <div className="text-center animate-slideUp pt-8" style={{ animationDelay: "0.6s" }}>
            <button
              onClick={onComplete}
              className="relative group"
            >
              {/* Button that looks like a drawn shape */}
              <div className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-4 rounded-full text-2xl font-handwriting font-bold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border-4 border-primary/50">
                Continuer ✨
              </div>
              {/* Doodle arrow */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-3xl animate-bounce">
                →
              </div>
            </button>
          </div>
        )}

        {/* Decorative doodles */}
        <div className="absolute top-20 right-10 text-6xl text-accent/30 animate-wiggle pointer-events-none">
          ★
        </div>
        <div className="absolute bottom-32 left-10 text-5xl text-secondary/30 animate-float pointer-events-none">
          ♪
        </div>
      </div>
    </div>
  );
};
