import { useState } from 'react';
import { loadFromStorage, saveToStorage } from '../../../utils/storage';
import { STORAGE_KEYS } from '../../../utils/constants';

export default function AddToVocabButton({ front, back }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    const cards = loadFromStorage(STORAGE_KEYS.CUSTOM_VOCAB_CARDS, []);
    const newCard = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      front: String(front),
      back: String(back),
      createdAt: Date.now(),
    };
    saveToStorage(STORAGE_KEYS.CUSTOM_VOCAB_CARDS, [...cards, newCard]);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (added) {
    return (
      <span className="text-known text-xs font-medium flex items-center gap-1">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
        Added!
      </span>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className="text-text-secondary hover:text-gold transition-colors"
      title="Add to custom vocabulary"
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    </button>
  );
}
