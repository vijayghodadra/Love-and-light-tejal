'use client';

import { useEffect, useState } from 'react';

export default function StarsBackground() {
  const [stars, setStars] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    // Generate random stars
    const starElements = Array.from({ length: 100 }, (_, i) => {
      const size = Math.random() * 3 + 1;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const duration = Math.random() * 3 + 2;
      const delay = Math.random() * 5;
      const opacity = Math.random() * 0.7 + 0.3;

      return (
        <div
          key={i}
          className="star"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            '--size': `${size}px`,
            '--duration': `${duration}s`,
            '--opacity': opacity,
            animationDelay: `${delay}s`,
          } as React.CSSProperties}
        />
      );
    });
    setStars(starElements);
  }, []);

  return (
    <>
      {/* Nebula effects */}
      <div className="nebula">
        <div className="nebula-1" />
        <div className="nebula-2" />
        <div className="nebula-3" />
      </div>
      
      {/* Stars container */}
      <div className="stars-container">
        {stars}
      </div>
      
      {/* Shooting stars */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div 
          className="shooting-star"
          style={{ top: '20%', left: '10%', animationDelay: '0s' }}
        />
        <div 
          className="shooting-star"
          style={{ top: '40%', left: '30%', animationDelay: '2s' }}
        />
        <div 
          className="shooting-star"
          style={{ top: '60%', left: '50%', animationDelay: '5s' }}
        />
      </div>
    </>
  );
}
