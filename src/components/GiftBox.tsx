import { useState } from "react";
import { Gift } from "lucide-react";

interface GiftBoxProps {
  onUnwrap: () => void;
}

export const GiftBox = ({ onUnwrap }: GiftBoxProps) => {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = () => {
    if (isUnwrapping) return;
    
    setIsUnwrapping(true);
    
    // Generate sparkles
    const newSparkles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setSparkles(newSparkles);
    
    setTimeout(() => {
      onUnwrap();
    }, 1000);
  };

  return (
    <div className="notebook-paper paper-texture relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Doodles in background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-primary font-marker"
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              fontSize: `${Math.random() * 20 + 15}px`,
              transform: `rotate(${Math.random() * 40 - 20}deg)`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <div className="text-center z-10 px-4 max-w-2xl mx-auto">
        {/* Title with handwriting */}
        <h1 className="text-6xl md:text-8xl font-handwriting font-bold mb-4 text-primary animate-wiggle">
          Pour Mialy ♥
        </h1>
        
        <p className="text-2xl md:text-3xl text-foreground/80 mb-12 font-indie">
          Un cadeau spécial t'attend...
        </p>

        <button
          onClick={handleClick}
          disabled={isUnwrapping}
          className={`relative group transition-all duration-500 ${
            isUnwrapping ? "animate-unwrap" : "hover:scale-110 animate-float"
          }`}
        >
          <div className="relative">
            {/* Gift box with wrapping paper look */}
            <div className="relative">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-lg shadow-2xl relative overflow-hidden transform rotate-2 group-hover:rotate-0 transition-transform">
                {/* Paper pattern - hearts */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute text-5xl text-white font-handwriting"
                      style={{
                        left: `${(i % 3) * 33}%`,
                        top: `${Math.floor(i / 3) * 33}%`,
                      }}
                    >
                      ♥
                    </div>
                  ))}
                </div>
                
                {/* Ribbon vertical */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-full bg-accent/90 shadow-lg" />
                {/* Ribbon horizontal */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-10 bg-accent/90 shadow-lg" />
                
                {/* Bow */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                  <Gift className="w-20 h-20 text-accent drop-shadow-2xl" />
                </div>
              </div>

              {/* Tape on corners */}
              <div className="tape absolute -top-2 -left-2 w-16 h-8 transform -rotate-45" />
              <div className="tape absolute -top-2 -right-2 w-16 h-8 transform rotate-45" />
            </div>

            {/* Sparkles */}
            {sparkles.map((sparkle) => (
              <div
                key={sparkle.id}
                className="absolute w-3 h-3 bg-accent rounded-full animate-sparkle"
                style={{
                  left: `${sparkle.x}%`,
                  top: `${sparkle.y}%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                }}
              />
            ))}
          </div>

          <p className="mt-10 text-2xl md:text-3xl text-foreground/80 font-indie font-bold">
            {isUnwrapping ? "Ouverture... ✨" : "Clique pour ouvrir ! 🎁"}
          </p>
        </button>

        {/* Decorative doodle arrow */}
        {!isUnwrapping && (
          <div className="mt-6 animate-bounce">
            <p className="text-6xl opacity-60">↓</p>
          </div>
        )}
      </div>
    </div>
  );
};
