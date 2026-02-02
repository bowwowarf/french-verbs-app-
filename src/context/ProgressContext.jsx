import { useMemo } from 'react';
import { STORAGE_KEYS } from '../utils/constants';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ProgressContext } from './progressContextValue';

export function ProgressProvider({ children }) {
  const [verbMeanings] = useLocalStorage(STORAGE_KEYS.VERB_MEANINGS, { known: [], unknown: [] });
  const [conjugations] = useLocalStorage(STORAGE_KEYS.CONJUGATIONS, { known: [], unknown: [] });
  const [fillInBlank] = useLocalStorage(STORAGE_KEYS.FILL_IN_BLANK, { correct: [], incorrect: [], total: 0 });
  const [translations] = useLocalStorage(STORAGE_KEYS.TRANSLATIONS, { known: [], unknown: [] });
  const [customCards] = useLocalStorage(STORAGE_KEYS.CUSTOM_VOCAB_CARDS, []);
  const [customProgress] = useLocalStorage(STORAGE_KEYS.CUSTOM_VOCAB_PROGRESS, { known: [], unknown: [] });

  const progress = useMemo(() => {
    const vmTotal = 100;
    const vmKnown = verbMeanings.known?.length || 0;

    const conjTotal = 700;
    const conjKnown = conjugations.known?.length || 0;

    const fibTotal = 200;
    const fibCorrect = fillInBlank.correct?.length || 0;

    const transTotal = 200;
    const transKnown = translations.known?.length || 0;

    const cvTotal = customCards.length || 0;
    const cvKnown = customProgress.known?.length || 0;

    return {
      'dashboard': undefined,
      'verb-meanings': vmTotal > 0 ? (vmKnown / vmTotal) * 100 : 0,
      'conjugations': conjTotal > 0 ? (conjKnown / conjTotal) * 100 : 0,
      'fill-in-blank': fibTotal > 0 ? (fibCorrect / fibTotal) * 100 : 0,
      'translations': transTotal > 0 ? (transKnown / transTotal) * 100 : 0,
      'custom-vocab': cvTotal > 0 ? (cvKnown / cvTotal) * 100 : 0,
      raw: {
        verbMeanings: { known: vmKnown, total: vmTotal },
        conjugations: { known: conjKnown, total: conjTotal },
        fillInBlank: { correct: fibCorrect, total: fibTotal },
        translations: { known: transKnown, total: transTotal },
        customVocab: { known: cvKnown, total: cvTotal },
      },
    };
  }, [verbMeanings, conjugations, fillInBlank, translations, customCards, customProgress]);

  return (
    <ProgressContext.Provider value={progress}>
      {children}
    </ProgressContext.Provider>
  );
}
