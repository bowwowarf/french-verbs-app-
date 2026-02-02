import { useState } from 'react';
import translations from '../../../data/translations.json';
import { useFlashcardDeck } from '../../../hooks/useFlashcardDeck';
import FlashcardDeck from '../../shared/FlashcardDeck';
import { STORAGE_KEYS } from '../../../utils/constants';
import AddToVocabButton from '../CustomVocabulary/AddToVocabButton';

export default function SentenceTranslation() {
  const [direction, setDirection] = useState('en-fr'); // en-fr or fr-en
  const deck = useFlashcardDeck(translations, STORAGE_KEYS.TRANSLATIONS);

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-navy">Sentence Translation</h1>
            <p className="text-text-secondary text-sm mt-1">
              Practice translating between English and French
            </p>
          </div>
          <button
            onClick={() => setDirection((d) => (d === 'en-fr' ? 'fr-en' : 'en-fr'))}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-surface text-sm font-medium text-navy hover:border-gold transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
            {direction === 'en-fr' ? 'EN → FR' : 'FR → EN'}
          </button>
        </div>
      </div>
      <FlashcardDeck
        deck={deck}
        renderFront={(card) => (
          <div className="text-center px-4">
            <p className="text-xl md:text-2xl font-medium text-navy leading-relaxed">
              {direction === 'en-fr' ? card.english : card.french}
            </p>
            <p className="text-xs text-text-secondary mt-3">
              Translate to {direction === 'en-fr' ? 'French' : 'English'}
            </p>
          </div>
        )}
        renderBack={(card) => (
          <div className="text-center px-4">
            <p className="text-xl md:text-2xl font-semibold text-gold leading-relaxed">
              {direction === 'en-fr' ? card.french : card.english}
            </p>
            {card.notes && (
              <p className="text-sm text-text-secondary mt-3 italic">{card.notes}</p>
            )}
            <div className="mt-3 flex justify-center">
              <AddToVocabButton front={card.french} back={card.english} />
            </div>
          </div>
        )}
      />
    </div>
  );
}
