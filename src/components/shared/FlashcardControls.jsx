import { useEffect } from 'react';

export default function FlashcardControls({ onKnown, onUnknown, disabled }) {
  useEffect(() => {
    function handleKey(e) {
      if (disabled) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onKnown();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onUnknown();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onKnown, onUnknown, disabled]);

  return (
    <div className="flex justify-center gap-4 mt-6">
      <button
        onClick={onUnknown}
        disabled={disabled}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-unknown/10 text-unknown font-semibold hover:bg-unknown/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Review Again
      </button>
      <button
        onClick={onKnown}
        disabled={disabled}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-known/10 text-known font-semibold hover:bg-known/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Got It
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  );
}
