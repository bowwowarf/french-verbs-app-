import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { shuffle } from '../utils/shuffle';

export function useFlashcardDeck(items, storageKey) {
  const [savedProgress, setSavedProgress] = useLocalStorage(storageKey, {
    known: [],
    unknown: [],
  });

  const [queue, setQueue] = useState(() => {
    const knownSet = new Set(savedProgress.known);
    const unknownSet = new Set(savedProgress.unknown);
    const remaining = items.filter(
      (item) => !knownSet.has(item.id) && !unknownSet.has(item.id)
    );
    return shuffle(remaining);
  });

  const [flipped, setFlipped] = useState(false);

  const currentCard = queue[0] || null;

  const progress = useMemo(() => ({
    total: items.length,
    known: savedProgress.known.length,
    unknown: savedProgress.unknown.length,
    remaining: queue.length,
  }), [items.length, savedProgress.known.length, savedProgress.unknown.length, queue.length]);

  const isComplete = queue.length === 0;
  const hasUnknown = savedProgress.unknown.length > 0;

  const flip = useCallback(() => {
    setFlipped((f) => !f);
  }, []);

  const markKnown = useCallback(() => {
    if (!currentCard) return;
    const newKnown = [...savedProgress.known, currentCard.id];
    const newUnknown = savedProgress.unknown.filter((id) => id !== currentCard.id);
    setSavedProgress({ known: newKnown, unknown: newUnknown });
    setQueue((q) => q.slice(1));
    setFlipped(false);
  }, [currentCard, savedProgress, setSavedProgress]);

  const markUnknown = useCallback(() => {
    if (!currentCard) return;
    const newUnknown = savedProgress.unknown.includes(currentCard.id)
      ? savedProgress.unknown
      : [...savedProgress.unknown, currentCard.id];
    const newKnown = savedProgress.known.filter((id) => id !== currentCard.id);
    setSavedProgress({ known: newKnown, unknown: newUnknown });
    setQueue((q) => q.slice(1));
    setFlipped(false);
  }, [currentCard, savedProgress, setSavedProgress]);

  const startUnknownRound = useCallback(() => {
    const unknownCards = items.filter((item) =>
      savedProgress.unknown.includes(item.id)
    );
    setSavedProgress((prev) => ({ ...prev, unknown: [] }));
    setQueue(shuffle(unknownCards));
    setFlipped(false);
  }, [items, savedProgress.unknown, setSavedProgress]);

  const restart = useCallback(() => {
    setSavedProgress({ known: [], unknown: [] });
    setQueue(shuffle([...items]));
    setFlipped(false);
  }, [items, setSavedProgress]);

  return {
    currentCard,
    flipped,
    flip,
    markKnown,
    markUnknown,
    progress,
    isComplete,
    hasUnknown,
    startUnknownRound,
    restart,
  };
}
