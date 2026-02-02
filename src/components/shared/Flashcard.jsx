import { useEffect } from 'react';

export default function Flashcard({ front, back, flipped, onFlip }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onFlip();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onFlip]);

  return (
    <div
      className="perspective-1000 w-full max-w-xl mx-auto cursor-pointer select-none"
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={flipped ? 'Card back showing. Click to flip.' : 'Card front showing. Click to flip.'}
    >
      <div className={`flip-card-inner relative w-full min-h-[220px] md:min-h-[260px] ${flipped ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="backface-hidden absolute inset-0 bg-surface rounded-2xl shadow-md border border-border-light flex items-center justify-center p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all">
          {front}
        </div>
        {/* Back */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 bg-surface rounded-2xl shadow-md border border-border-light flex items-center justify-center p-6">
          {back}
        </div>
      </div>
    </div>
  );
}
