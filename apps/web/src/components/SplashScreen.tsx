'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface SplashScreenProps {
  onComplete?: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start animation after mount
    const timer1 = setTimeout(() => setShowContent(true), 100);

    // Redirect after 5 seconds
    const timer2 = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          router.push('/');
        }
      }, 1000);
    }, 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [router, onComplete]);

  return (
    <div className="splash-screen">
      {/* Pink Nebula & Star Field */}
      <div className="stars"></div>
      <div className="nebula"></div>
      <div className="vignette"></div>

      {/* Background Flowers */}
      <div className="bg-butterflies">
        <div className="bg-fly f1">🌻</div>
        <div className="bg-fly f2">🌹</div>
        <div className="bg-fly f3">🌻</div>
        <div className="bg-fly f4">🌺</div>
        <div className="bg-fly f5">🌹</div>
        <div className="bg-fly f6">🌻</div>
        <div className="bg-fly f7">🌹</div>
        <div className="bg-fly f8">🌷</div>
        <div className="bg-fly f9">❤️</div>
        <div className="bg-fly f10">💖</div>
        <div className="bg-fly f11">💗</div>
        <div className="bg-fly f12">💕</div>
      </div>

      {/* Floating Sakura Petals */}
      <div className="falling-petals">
        <div className="petal p1">🌸</div>
        <div className="petal p2">🌸</div>
        <div className="petal p3">🌸</div>
        <div className="petal p4">🌸</div>
        <div className="petal p5">🌸</div>
      </div>

      {/* Main Content */}
      <div className={`splash-content ${showContent ? 'visible' : ''} ${fadeOut ? 'fade-out' : ''}`}>
        <h1 className="main-title">Magical Moments</h1>
        <p className="subtitle">Your soul is a garden, blooming with love and light.</p>
      </div>

      {/* Loading Animation */}
      <div className={`loading-container ${showContent ? 'visible' : ''} ${fadeOut ? 'fade-out' : ''}`}>
        <div className="loading-dots">
          <span>.</span><span>.</span><span>.</span>
        </div>
        <p className="loading-text">Opening the book of transformation...</p>
      </div>

      {/* Skip Button */}
      <button
        className={`splash-skip ${showContent ? 'visible' : ''}`}
        onClick={() => {
          setFadeOut(true);
          setTimeout(() => {
            if (onComplete) {
              onComplete();
            } else {
              router.push('/');
            }
          }, 500);
        }}
      >
        Skip &rarr;
      </button>

      <style jsx>{`
        .splash-screen {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: linear-gradient(135deg, #1c1033 0%, #2D1F4A 50%, #0f081b 100%);
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .stars, .nebula, .vignette {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .stars {
          background-image: 
            radial-gradient(2px 2px at 20px 30px, #fff, transparent),
            radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
            radial-gradient(1px 1px at 90px 40px, #fff, transparent),
            radial-gradient(2px 2px at 130px 80px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1px 1px at 160px 120px, #fff, transparent);
          background-size: 200px 200px;
          animation: twinkle 4s ease-in-out infinite;
        }

        .nebula {
          background: 
            radial-gradient(circle at 20% 80%, rgba(255, 182, 193, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(75, 63, 107, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.1) 0%, transparent 60%);
          animation: nebulaPulse 8s ease-in-out infinite;
        }

        .vignette {
          background: radial-gradient(circle, transparent 40%, rgba(0,0,0,0.6) 100%);
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        @keyframes nebulaPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }

        .bg-butterflies {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .bg-fly {
          position: absolute;
          font-size: 2rem;
          animation: float 6s ease-in-out infinite;
          opacity: 0.8;
        }

        .f1 { top: 10%; left: 10%; animation-delay: 0s; }
        .f2 { top: 20%; right: 15%; animation-delay: 1s; }
        .f3 { bottom: 30%; left: 8%; animation-delay: 2s; }
        .f4 { top: 40%; right: 10%; animation-delay: 0.5s; }
        .f5 { bottom: 15%; right: 20%; animation-delay: 1.5s; }
        .f6 { top: 60%; left: 15%; animation-delay: 0.8s; }
        .f7 { bottom: 40%; right: 25%; animation-delay: 1.2s; }
        .f8 { top: 30%; left: 25%; animation-delay: 2s; }
        .f9 { top: 70%; left: 5%; animation-delay: 0.3s; }
        .f10 { top: 15%; right: 30%; animation-delay: 1.8s; }
        .f11 { bottom: 20%; left: 30%; animation-delay: 0.7s; }
        .f12 { top: 50%; right: 5%; animation-delay: 2.2s; }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }

        .falling-petals {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .petal {
          position: absolute;
          font-size: 1.5rem;
          animation: fall 8s linear infinite;
          opacity: 0.7;
        }

        .p1 { top: -10%; left: 10%; animation-delay: 0s; }
        .p2 { top: -10%; left: 30%; animation-delay: 2s; }
        .p3 { top: -10%; left: 50%; animation-delay: 4s; }
        .p4 { top: -10%; left: 70%; animation-delay: 1s; }
        .p5 { top: -10%; left: 90%; animation-delay: 3s; }

        @keyframes fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }

        .splash-content {
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          transition: all 1s ease-out;
          z-index: 10;
        }

        .splash-content.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .splash-content.fade-out {
          opacity: 0;
          transform: translateY(-20px);
          transition: all 0.5s ease-in;
        }

        .main-title {
          font-family: 'Cinzel', serif;
          font-size: 4rem;
          color: #B8A9C9;
          margin: 0;
          text-shadow: 0 0 30px rgba(212, 175, 55, 0.5), 0 0 60px rgba(212, 175, 55, 0.3);
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from { text-shadow: 0 0 30px rgba(212, 175, 55, 0.5), 0 0 60px rgba(212, 175, 55, 0.3); }
          to { text-shadow: 0 0 40px rgba(212, 175, 55, 0.7), 0 0 80px rgba(212, 175, 55, 0.5); }
        }

        .subtitle {
          font-family: 'Great Vibes', cursive;
          font-size: 2rem;
          color: #FFB6C1;
          margin: 20px 0 0 0;
          text-shadow: 0 0 20px rgba(255, 182, 193, 0.5);
        }

        .loading-container {
          position: absolute;
          bottom: 100px;
          text-align: center;
          opacity: 0;
          transition: opacity 1s ease-out;
          z-index: 10;
        }

        .loading-container.visible {
          opacity: 1;
        }

        .loading-container.fade-out {
          opacity: 0;
          transition: opacity 0.5s ease-in;
        }

        .loading-dots span {
          animation: dots 1.5s infinite;
          color: #B8A9C9;
          font-size: 3rem;
        }

        .loading-dots span:nth-child(2) { animation-delay: 0.3s; }
        .loading-dots span:nth-child(3) { animation-delay: 0.6s; }

        @keyframes dots {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        .loading-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
          margin-top: 10px;
        }

        .splash-skip {
          position: absolute;
          bottom: 30px;
          right: 30px;
          background: rgba(212, 175, 55, 0.2);
          border: 1px solid #B8A9C9;
          color: #B8A9C9;
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          opacity: 0;
          z-index: 10;
        }

        .splash-skip.visible {
          opacity: 1;
        }

        .splash-skip:hover {
          background: #B8A9C9;
          color: #1c1033;
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 2.5rem;
          }
          .subtitle {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
