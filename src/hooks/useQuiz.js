import { useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { shuffle } from '../utils/shuffle';

export function useQuiz(sentences, storageKey) {
  const [savedProgress, setSavedProgress] = useLocalStorage(storageKey, {
    correct: [],
    incorrect: [],
  });

  const [queue, setQueue] = useState(() => {
    const doneSet = new Set([...savedProgress.correct, ...savedProgress.incorrect]);
    const remaining = sentences.filter((s) => !doneSet.has(s.id));
    return shuffle(remaining);
  });

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentSentence = queue[0] || null;

  const score = useMemo(() => ({
    correct: savedProgress.correct.length,
    incorrect: savedProgress.incorrect.length,
    total: sentences.length,
    remaining: queue.length,
  }), [savedProgress.correct.length, savedProgress.incorrect.length, sentences.length, queue.length]);

  const isComplete = queue.length === 0;
  const hasIncorrect = savedProgress.incorrect.length > 0;

  const submitAnswer = useCallback((answer) => {
    if (!currentSentence || showFeedback) return;
    setSelectedAnswer(answer);
    setShowFeedback(true);

    const isCorrect = Array.isArray(currentSentence.correctAnswer)
      ? JSON.stringify(answer) === JSON.stringify(currentSentence.correctAnswer)
      : answer === currentSentence.correctAnswer;

    setTimeout(() => {
      if (isCorrect) {
        setSavedProgress((prev) => ({
          ...prev,
          correct: [...prev.correct, currentSentence.id],
        }));
      } else {
        setSavedProgress((prev) => ({
          ...prev,
          incorrect: [...prev.incorrect, currentSentence.id],
        }));
      }
      setQueue((q) => q.slice(1));
      setSelectedAnswer(null);
      setShowFeedback(false);
    }, 1500);
  }, [currentSentence, showFeedback, setSavedProgress]);

  const reviewIncorrect = useCallback(() => {
    const incorrectSentences = sentences.filter((s) =>
      savedProgress.incorrect.includes(s.id)
    );
    setSavedProgress((prev) => ({ ...prev, incorrect: [] }));
    setQueue(shuffle(incorrectSentences));
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, [sentences, savedProgress.incorrect, setSavedProgress]);

  const restart = useCallback(() => {
    setSavedProgress({ correct: [], incorrect: [] });
    setQueue(shuffle([...sentences]));
    setSelectedAnswer(null);
    setShowFeedback(false);
  }, [sentences, setSavedProgress]);

  return {
    currentSentence,
    selectedAnswer,
    showFeedback,
    submitAnswer,
    score,
    isComplete,
    hasIncorrect,
    reviewIncorrect,
    restart,
  };
}
