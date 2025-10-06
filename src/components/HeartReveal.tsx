import { useState, useEffect } from "react";
import mialyImage from "@/assets/mialy.jpeg";
import lazaImage from "@/assets/laza.jpeg";
import { Heart } from "lucide-react";

export const HeartReveal = () => {
  const [showHeart, setShowHeart] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [cracks, setCracks] = useState<Array<{ x: number; y: number; rotation: number }>>([]);
  const [showBaby, setShowBaby] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowHeart(true), 500);
    setTimeout(() => setShowMessage(true), 1500);
  }, []);

  const handleHeartClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setClickCount(prev => prev + 1);
    setCracks(prev => [...prev, { x, y, rotation: Math.random() * 360 }]);

    if (clickCount + 1 === 10) {
      setShowBaby(true);
    }
  };

  return (
    <div className="notebook-paper paper-texture min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Doodles everywhere */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute font-marker text-primary"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 30 + 20}px`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            {['♥', '★', '✿', '♪'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
      </div>

      <div className="max-w-4xl w-full space-y-12 relative z-10">
        {/* Heart with photos - taped to page */}
        {showHeart && (
          <div className="relative mx-auto animate-slideUp" style={{ maxWidth: "600px" }}>
            {/* Tape pieces on top */}
            <div className="tape absolute -top-8 left-1/4 w-24 h-12 transform -rotate-12 z-20" />
            <div className="tape absolute -top-8 right-1/4 w-24 h-12 transform rotate-12 z-20" />

            {/* SVG Heart Shape Mask */}
            <svg width="0" height="0">
              <defs>
                <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
                  <path d="M0.5,0.9 C0.2,0.9,0,0.7,0,0.45 C0,0.25,0.1,0.15,0.2,0.1 C0.3,0.05,0.4,0.05,0.5,0.15 C0.6,0.05,0.7,0.05,0.8,0.1 C0.9,0.15,1,0.25,1,0.45 C1,0.7,0.8,0.9,0.5,0.9 Z" />
                </clipPath>
              </defs>
            </svg>

            <div className="relative transform hover:scale-105 transition-transform duration-300">
              {/* White background like a polaroid */}
              <div 
                className="bg-white p-4 shadow-2xl transform rotate-1 cursor-pointer relative"
                onClick={handleHeartClick}
              >
                {/* Heart container */}
                <div 
                  className="relative w-full aspect-square overflow-hidden"
                  style={{
                    clipPath: "url(#heartClip)",
                  }}
                >
                  {/* Left photo - Mialy */}
                  <div className="absolute left-0 top-0 w-1/2 h-full overflow-hidden">
                    <img
                      src={mialyImage}
                      alt="Mialy"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Right photo - Laza */}
                  <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden">
                    <img
                      src={lazaImage}
                      alt="Laza"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Center line with heart */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="bg-primary rounded-full p-3 shadow-xl animate-heartBeat">
                      <Heart className="w-10 h-10 text-primary-foreground fill-primary-foreground" />
                    </div>
                  </div>

                  {/* Crack effects */}
                  {cracks.map((crack, index) => (
                    <div
                      key={index}
                      className="absolute pointer-events-none"
                      style={{
                        left: `${crack.x}%`,
                        top: `${crack.y}%`,
                        transform: `rotate(${crack.rotation}deg)`,
                      }}
                    >
                      <svg width="60" height="60" viewBox="0 0 60 60" className="animate-fadeIn">
                        <path
                          d="M30 10 L35 25 L30 30 L25 45 L30 50"
                          stroke="rgba(0,0,0,0.3)"
                          strokeWidth="2"
                          fill="none"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  ))}

                  {/* Baby coming out */}
                  {showBaby && (
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-slideUp">
                      <div className="text-8xl animate-float">
                        👶
                      </div>
                    </div>
                  )}
                </div>

                {/* Decorative border drawn */}
                <div 
                  className="absolute inset-0 border-4 border-primary/40"
                  style={{
                    clipPath: "url(#heartClip)",
                  }}
                />
              </div>

              {/* Handwritten labels */}
              <div className="absolute -left-8 top-1/3 bg-secondary/20 px-3 py-1 transform -rotate-12 border-2 border-secondary/40">
                <p className="font-handwriting text-lg text-secondary font-bold">
                  Mialy
                </p>
              </div>
              <div className="absolute -right-8 top-1/3 bg-accent/20 px-3 py-1 transform rotate-12 border-2 border-accent/40">
                <p className="font-handwriting text-lg text-accent font-bold">
                  Laza
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Click counter messages */}
        {clickCount >= 5 && clickCount < 10 && (
          <div className="text-center animate-slideUp mb-8">
            <div className="relative bg-pink-100 rounded-lg shadow-xl p-6 border-4 border-pink-300 max-w-md mx-auto transform -rotate-2">
              <div className="tape absolute -top-4 -left-4 w-20 h-10 transform -rotate-45" />
              <p className="text-3xl md:text-4xl font-handwriting font-bold text-pink-600">
                Félicitation vous êtes enceinte! 🤰
              </p>
            </div>
          </div>
        )}

        {clickCount >= 10 && (
          <div className="text-center animate-slideUp mb-8">
            <div className="relative bg-blue-100 rounded-lg shadow-xl p-6 border-4 border-blue-300 max-w-md mx-auto transform rotate-2">
              <div className="tape absolute -top-4 -right-4 w-20 h-10 transform rotate-45" />
              <p className="text-3xl md:text-4xl font-handwriting font-bold text-blue-600">
                Félicitation vous êtes parents! 👨‍👩‍👶
              </p>
            </div>
          </div>
        )}

        {/* Message with handwriting */}
        {showMessage && (
          <div className="text-center space-y-8 animate-slideUp" style={{ animationDelay: "0.3s" }}>
            {/* Main message box */}
            <div className="relative bg-white/80 rounded-lg shadow-2xl p-8 md:p-12 border-4 border-primary/30 max-w-2xl mx-auto transform -rotate-1">
              {/* Tape on corners */}
              <div className="tape absolute -top-4 -left-4 w-20 h-10 transform -rotate-45 z-10" />
              <div className="tape absolute -top-4 -right-4 w-20 h-10 transform rotate-45 z-10" />
              
              <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-handwriting font-bold text-primary leading-tight">
                  Joyeux Anniversaire<br />Chérie ! 🎂
                </h1>
                
                <div className="space-y-3 text-2xl md:text-3xl font-indie text-foreground/90 leading-relaxed">
                  <p>
                    De la part de ton nounours
                  </p>
                  <p className="text-3xl md:text-5xl font-handwriting font-bold text-primary animate-heartBeat">
                    qui t'aime fort ♥
                  </p>
                </div>

                {/* Decorative doodles */}
                <div className="flex justify-center gap-6 text-5xl mt-6">
                  <span className="animate-float" style={{ animationDelay: "0s" }}>🎈</span>
                  <span className="animate-wiggle" style={{ animationDelay: "0.3s" }}>💝</span>
                  <span className="animate-float" style={{ animationDelay: "0.6s" }}>🎉</span>
                  <span className="animate-wiggle" style={{ animationDelay: "0.9s" }}>✨</span>
                </div>
              </div>

              {/* Drawn underlines */}
              <svg className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4" height="20" viewBox="0 0 300 20">
                <path
                  d="M 10 10 Q 75 5, 150 10 T 290 10"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.3"
                />
              </svg>
            </div>

            {/* Signature */}
            <div className="relative inline-block">
              <p className="text-2xl md:text-3xl font-handwriting text-foreground/70 italic transform rotate-2">
                Avec tout mon amour,
              </p>
              <p className="text-3xl md:text-4xl font-handwriting font-bold text-primary mt-2 transform -rotate-1">
                Laza 💕
              </p>
              {/* Signature underline */}
              <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 200 10">
                <path
                  d="M 10 5 Q 50 8, 100 5 T 190 5"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
