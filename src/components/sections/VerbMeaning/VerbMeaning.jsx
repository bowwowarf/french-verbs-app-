import verbs from '../../../data/verbs.json';
import { useFlashcardDeck } from '../../../hooks/useFlashcardDeck';
import FlashcardDeck from '../../shared/FlashcardDeck';
import { STORAGE_KEYS } from '../../../utils/constants';

export default function VerbMeaning() {
  const deck = useFlashcardDeck(verbs, STORAGE_KEYS.VERB_MEANINGS);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy">Verb Meanings</h1>
        <p className="text-text-secondary text-sm mt-1">
          Learn the English meanings of 100 common French verbs
        </p>
      </div>
      <FlashcardDeck
        deck={deck}
        renderFront={(card) => (
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-navy">{card.infinitive}</p>
            <p className="text-sm text-text-secondary mt-2">What does this mean?</p>
          </div>
        )}
        renderBack={(card) => (
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-semibold text-gold">{card.meaning}</p>
            <p className="text-sm text-text-secondary mt-2">
              Group {card.group} &middot; Auxiliary: {card.auxiliary}
            </p>
          </div>
        )}
      />
    </div>
  );
}
