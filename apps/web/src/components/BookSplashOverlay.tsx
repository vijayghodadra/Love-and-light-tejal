'use client';

import { useState, useEffect, useRef } from 'react';

interface BookSplashOverlayProps {
  onComplete: () => void;
}

export default function BookSplashOverlay({ onComplete }: BookSplashOverlayProps) {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const finishSplash = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('hasSeenSplash', 'true');
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  useEffect(() => {
    const openTimer = setTimeout(() => {
      setIsBookOpen(true);
    }, 600);

    const completeTimer = setTimeout(() => {
      finishSplash();
    }, 5200);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(completeTimer);
    };
  }, []);

  return (
    <div className={`splash-container ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="splash-nebula"></div>
      <div className="splash-vignette"></div>

      <div className="splash-floating-elements">
        <span className="floating-elem f1">🌸</span>
        <span className="floating-elem f2">🌹</span>
        <span className="floating-elem f3">🪷</span>
        <span className="floating-elem f4">💗</span>
        <span className="floating-elem f5">💖</span>
        <span className="floating-elem f6">🌺</span>
        <span className="floating-elem f7">🌷</span>
        <span className="floating-elem f8">🌸</span>
      </div>

      <div className="splash-petals">
        <span className="petal p1">🌸</span>
        <span className="petal p2">🌸</span>
        <span className="petal p3">🌸</span>
        <span className="petal p4">🌸</span>
        <span className="petal p5">🌸</span>
      </div>

      <div className="splash-scene">
        <div
          className={`splash-book ${isBookOpen ? 'open' : ''}`}
          ref={bookRef}
          onClick={finishSplash}
        >
          <div className="book-spine"></div>
          <div className="book-face front-cover">
            <div className="page-frame"></div>
            <div className="cover-content">
              <h1>Love &amp; Light</h1>
              <h2>TEJAL</h2>
            </div>
          </div>

          <div className="book-page page-1">
            <div className="page-front">
              <div className="page-frame"></div>
              <div className="watercolor-bg"></div>
              <div className="page-content-box">
                <div className="quote-text">
                  <p className="quote-line">Your soul</p>
                  <p className="quote-line">is a garden,</p>
                  <p className="quote-line">blooming with</p>
                  <p className="quote-line">love and light.</p>
                </div>
              </div>
            </div>
            <div className="page-back">
              <div className="page-frame"></div>
              <div className="watercolor-bg"></div>
              <div className="page-content-box">
                <div className="quote-text">
                  <p className="quote-line">Nurture it with</p>
                  <p className="quote-line">kindness, and watch</p>
                  <p className="quote-line">your spirit soar.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="book-face back-cover">
            <div className="page-frame"></div>
          </div>
        </div>
      </div>

      <div className="splash-loading">
        <div className="loading-spinner"></div>
        <p>Opening your journey...</p>
      </div>

      <button className="splash-skip" onClick={finishSplash}>
        Skip &rarr;
      </button>

      <style jsx>{`
        .splash-container {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          background: radial-gradient(circle at 50% 45%, #f6dce3 0%, #e6b4c3 38%, #c98ca0 72%, #6e3d56 100%);
          background-size: 200% 200%;
          animation: gradientBG 14s ease infinite;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          opacity: 1;
          transition: opacity 0.5s ease;
        }

        .splash-container.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .splash-stars {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(white, rgba(255, 255, 255, 0.35) 2px, transparent 3px),
            radial-gradient(white, rgba(255, 255, 255, 0.25) 1px, transparent 2px),
            radial-gradient(white, rgba(255, 255, 255, 0.18) 2px, transparent 3px);
          background-size: 550px 550px, 350px 350px, 250px 250px;
          background-position: 0 0, 40px 60px, 130px 270px;
          animation: twinkle 20s linear infinite;
          z-index: 0;
        }

        @keyframes twinkle {
          0% { transform: translateY(0); }
          100% { transform: translateY(-400px); }
        }

        .splash-nebula {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 30% 40%, rgba(255, 232, 238, 0.55), transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(230, 164, 180, 0.45), transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(183, 130, 158, 0.35), transparent 60%);
          filter: blur(55px);
          z-index: 0;
          animation: pulseNebula 12s ease-in-out infinite alternate;
        }

        @keyframes pulseNebula {
          0% { opacity: 0.75; transform: scale(1) rotate(0deg); }
          100% { opacity: 1; transform: scale(1.1) rotate(4deg); }
        }

        .splash-vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, transparent 48%, rgba(72, 34, 54, 0.28) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .splash-floating-elements {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          overflow: hidden;
        }

        .floating-elem {
          position: absolute;
          font-size: 2rem;
          opacity: 0.55;
          filter: blur(0.5px);
          animation: floatBg 18s linear infinite;
        }

        .f1 { top: 10%; left: -5%; animation-duration: 24s; }
        .f2 { top: 70%; left: -5%; animation-duration: 20s; animation-delay: 4s; font-size: 1.5rem; }
        .f3 { top: 40%; left: -5%; animation-duration: 22s; animation-delay: 2s; font-size: 2.3rem; }
        .f4 { top: 80%; right: -5%; animation-duration: 26s; animation-delay: 1s; animation-direction: reverse; }
        .f5 { top: 20%; right: -5%; animation-duration: 18s; animation-delay: 6s; animation-direction: reverse; font-size: 1.8rem; }
        .f6 { top: 50%; right: -5%; animation-duration: 23s; animation-delay: 3s; animation-direction: reverse; font-size: 2.1rem; }
        .f7 { top: 15%; left: 20%; animation-duration: 28s; animation-delay: 2s; font-size: 1.6rem; }
        .f8 { bottom: 10%; left: 40%; animation-duration: 30s; animation-delay: 4s; font-size: 1.8rem; }

        @keyframes floatBg {
          0% { transform: translateX(0) translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.65; }
          90% { opacity: 0.65; }
          100% { transform: translateX(110vw) translateY(-50px) rotate(20deg); opacity: 0; }
        }

        .splash-petals {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 5;
        }

        .petal {
          position: absolute;
          font-size: 1.4rem;
          opacity: 0;
          top: -10%;
          animation: fall linear infinite;
          filter: drop-shadow(0 0 6px rgba(230, 164, 180, 0.7));
        }

        .p1 { left: 10%; animation-duration: 8s; }
        .p2 { left: 30%; animation-duration: 11s; animation-delay: 1.5s; font-size: 1.1rem; }
        .p3 { left: 50%; animation-duration: 9s; animation-delay: 3s; font-size: 1.4rem; }
        .p4 { left: 70%; animation-duration: 12s; animation-delay: 1s; font-size: 1rem; }
        .p5 { left: 90%; animation-duration: 9.5s; animation-delay: 2.5s; font-size: 1.3rem; }

        @keyframes fall {
          0% { transform: translateY(-10vh) translateX(0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { transform: translateY(110vh) translateX(20px) rotate(360deg); opacity: 0; }
        }

        .splash-scene {
          width: 340px;
          height: 500px;
          position: relative;
          transform-style: preserve-3d;
          perspective: 2000px;
          z-index: 10;
          cursor: pointer;
        }

        .splash-book {
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          position: relative;
          transform: rotateX(8deg) rotateY(0deg);
          transition: transform 2.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .splash-book.open {
          transform: rotateX(8deg) translateX(65px);
        }

        .book-spine {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 30px;
          background: linear-gradient(180deg, #f3d5de, #d8899f);
          transform: rotateY(-90deg) translateX(-15px);
          transform-origin: left;
          border-radius: 5px 0 0 5px;
          border: 1px solid rgba(201, 136, 154, 0.6);
        }

        .book-face,
        .book-page {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transform-origin: left;
          transform-style: preserve-3d;
          border-radius: 4px 12px 12px 4px;
          box-shadow: inset 4px 0 10px rgba(0, 0, 0, 0.06), 6px 8px 26px rgba(68, 28, 48, 0.35);
          transition: transform 2.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .front-cover {
          z-index: 20;
          backface-visibility: hidden;
          background-color: #fff6f8;
          background-image: linear-gradient(rgba(255, 246, 248, 0.82), rgba(247, 224, 231, 0.88)), url('/images/IMG_6356.PNG');
          background-size: cover;
          background-position: center;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .cover-content {
          text-align: center;
          padding: 20px;
        }

        .cover-content h1 {
          font-family: 'Great Vibes', cursive;
          color: #8f475f;
          font-size: 3.5rem;
          margin: 0;
          text-shadow: 0 2px 10px rgba(230, 164, 180, 0.5);
        }

        .cover-content h2 {
          font-family: 'Cinzel', serif;
          color: #6d3b56;
          font-size: 1.9rem;
          margin-top: 6px;
          letter-spacing: 4px;
        }

        .splash-book.open .front-cover {
          transform: rotateY(-178deg);
        }

        .book-page {
          z-index: 15;
        }

        .splash-book.open .book-page {
          transform: rotateY(-25deg);
          transition-delay: 0.4s;
        }

        .page-front,
        .page-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          background: #fff9fa;
          border-radius: 4px 12px 12px 4px;
        }

        .page-back {
          transform: rotateY(180deg);
        }

        .watercolor-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 15% 25%, rgba(233, 166, 184, 0.35) 0%, transparent 45%),
            radial-gradient(ellipse at 85% 75%, rgba(216, 137, 159, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 10%, rgba(255, 240, 244, 0.6) 0%, transparent 60%);
          filter: blur(2px);
          opacity: 0.7;
        }

        .page-frame {
          position: absolute;
          inset: 18px;
          border: 2px solid #d8899f;
          pointer-events: none;
          z-index: 100;
          border-radius: 4px;
        }

        .page-frame::after {
          content: '';
          position: absolute;
          inset: 5px;
          border: 1px solid rgba(216, 137, 159, 0.4);
        }

        .page-content-box {
          position: relative;
          z-index: 5;
          width: 80%;
          height: 80%;
          margin: 10% auto;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          background: rgba(255, 249, 250, 0.94);
          border: 2px solid rgba(216, 137, 159, 0.65);
          padding: 20px;
          border-radius: 8px;
        }

        .quote-text {
          font-family: 'Great Vibes', cursive;
          font-size: 2rem;
          color: #5c3147;
          line-height: 1.6;
        }

        .quote-line {
          margin: 2px 0;
          animation: fadeInLine 0.8s ease-in-out forwards;
          opacity: 0;
        }

        .quote-line:nth-child(1) { animation-delay: 0.8s; }
        .quote-line:nth-child(2) { animation-delay: 1.1s; }
        .quote-line:nth-child(3) { animation-delay: 1.4s; }
        .quote-line:nth-child(4) { animation-delay: 1.7s; }

        @keyframes fadeInLine {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .back-cover {
          background-color: #fff6f8;
          transform: translateZ(-3px);
          box-shadow: 0 0 30px rgba(68, 28, 48, 0.45);
        }

        .splash-loading {
          position: absolute;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          z-index: 100;
        }

        .loading-spinner {
          width: 36px;
          height: 36px;
          border: 3px solid rgba(255, 255, 255, 0.35);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 8px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .splash-loading p {
          color: rgba(255, 255, 255, 0.92);
          font-size: 14px;
          margin: 0;
          font-weight: 500;
        }

        .splash-skip {
          position: absolute;
          top: 20px;
          right: 20px;
          padding: 10px 20px;
          background: rgba(109, 59, 86, 0.35);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 20px;
          color: white;
          cursor: pointer;
          z-index: 100;
          font-size: 14px;
          transition: all 0.3s;
        }

        .splash-skip:hover {
          background: rgba(109, 59, 86, 0.55);
        }

        @media (max-width: 640px) {
          .splash-scene {
            width: 210px;
            height: 310px;
          }

          .splash-book.open {
            transform: rotateX(6deg) translateX(72px) scale(0.86);
          }

          .splash-book.open .front-cover {
            transform: rotateY(-158deg);
          }

          .cover-content h1 {
            font-size: 2.2rem;
          }

          .cover-content h2 {
            font-size: 1.25rem;
          }

          .quote-text {
            font-size: 1.35rem;
          }

          .splash-loading {
            bottom: 24px;
          }
        }
      `}</style>
    </div>
  );
}
