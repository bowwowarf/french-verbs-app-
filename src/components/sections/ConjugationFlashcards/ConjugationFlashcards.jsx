import { useState, useMemo } from 'react';
import verbs from '../../../data/verbs.json';
import presentData from '../../../data/conjugations/present.json';
import passeComposeData from '../../../data/conjugations/passe-compose.json';
import imparfaitData from '../../../data/conjugations/imparfait.json';
import futurSimpleData from '../../../data/conjugations/futur-simple.json';
import conditionnelData from '../../../data/conjugations/conditionnel.json';
import subjonctifData from '../../../data/conjugations/subjonctif.json';
import imperatifData from '../../../data/conjugations/imperatif.json';
import { useFlashcardDeck } from '../../../hooks/useFlashcardDeck';
import FlashcardDeck from '../../shared/FlashcardDeck';
import { STORAGE_KEYS, TENSES, PRONOUNS, IMPERATIF_PRONOUNS } from '../../../utils/constants';

const TENSE_DATA = {
  'present': presentData,
  'passe-compose': passeComposeData,
  'imparfait': imparfaitData,
  'futur-simple': futurSimpleData,
  'conditionnel': conditionnelData,
  'subjonctif': subjonctifData,
  'imperatif': imperatifData,
};

function buildCards(tenseFilter) {
  const tensesToUse = tenseFilter === 'all' ? TENSES : TENSES.filter((t) => t.id === tenseFilter);
  const cards = [];

  for (const tense of tensesToUse) {
    const data = TENSE_DATA[tense.id];
    if (!data) continue;
    for (const verb of verbs) {
      const conj = data.conjugations[verb.id];
      if (!conj) continue;
      cards.push({
        id: `${verb.id}-${tense.id}`,
        verbId: verb.id,
        infinitive: verb.infinitive,
        meaning: verb.meaning,
        tenseId: tense.id,
        tenseName: tense.name,
        conjugation: conj,
      });
    }
  }
  return cards;
}

export default function ConjugationFlashcards() {
  const [tenseFilter, setTenseFilter] = useState('all');
  const cards = useMemo(() => buildCards(tenseFilter), [tenseFilter]);
  const storageKey = `${STORAGE_KEYS.CONJUGATIONS}-${tenseFilter}`;
  const deck = useFlashcardDeck(cards, storageKey);

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-navy">Conjugation Flashcards</h1>
            <p className="text-text-secondary text-sm mt-1">
              Master conjugations across 7 tenses
            </p>
          </div>
          <select
            value={tenseFilter}
            onChange={(e) => setTenseFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border border-border bg-surface text-sm font-medium text-navy focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="all">All tenses ({verbs.length * TENSES.length})</option>
            {TENSES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({verbs.length})
              </option>
            ))}
          </select>
        </div>
      </div>
      <FlashcardDeck
        deck={deck}
        renderFront={(card) => (
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-navy">{card.infinitive}</p>
            <p className="text-sm text-text-secondary mt-1">{card.meaning}</p>
            <p className="text-sm font-medium text-gold mt-3">{card.tenseName}</p>
          </div>
        )}
        renderBack={(card) => (
          <div className="text-center">
            <p className="text-lg font-semibold text-navy mb-3">
              {card.infinitive} &mdash; {card.tenseName}
            </p>
            <ConjugationTable
              conjugation={card.conjugation}
              isImperatif={card.tenseId === 'imperatif'}
              isSubjonctif={card.tenseId === 'subjonctif'}
            />
          </div>
        )}
      />
    </div>
  );
}

function ConjugationTable({ conjugation, isImperatif, isSubjonctif }) {
  const pronouns = isImperatif ? IMPERATIF_PRONOUNS : PRONOUNS;
  const pronounKeys = isImperatif
    ? ['tu', 'nous', 'vous']
    : ['je', 'tu', 'il', 'nous', 'vous', 'ils'];

  return (
    <table className="mx-auto text-left">
      <tbody>
        {pronounKeys.map((key, i) => {
          const value = conjugation[key];
          if (!value && value !== '') return null;
          const displayPronoun = isSubjonctif
            ? `que ${pronouns[i]}`
            : pronouns[i];
          return (
            <tr key={key}>
              <td className="pr-4 py-0.5 text-text-secondary text-sm text-right">
                {displayPronoun}
              </td>
              <td className="py-0.5 font-semibold text-navy">{value || '—'}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
