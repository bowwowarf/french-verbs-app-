import Flashcard from './Flashcard';
import FlashcardControls from './FlashcardControls';
import ProgressBar from './ProgressBar';

export default function FlashcardDeck({
  deck,
  renderFront,
  renderBack,
  emptyMessage = 'No cards to study.',
}) {
  const {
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
  } = deck;

  if (progress.total === 0) {
    return (
      <div className="text-center py-12 text-text-secondary">
        <p className="text-lg">{emptyMessage}</p>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="text-center py-12">
        <ProgressBar known={progress.known} unknown={progress.unknown} total={progress.total} />
        <div className="mt-8">
          {progress.unknown === 0 ? (
            <>
              <div className="text-4xl mb-3">&#127881;</div>
              <h2 className="text-xl font-bold text-navy mb-2">All cards mastered!</h2>
              <p className="text-text-secondary mb-6">
                You got all {progress.total} cards right.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-navy mb-2">Round complete!</h2>
              <p className="text-text-secondary mb-6">
                {progress.known} known &middot; {progress.unknown} to review
              </p>
            </>
          )}
          <div className="flex justify-center gap-3">
            {hasUnknown && (
              <button
                onClick={startUnknownRound}
                className="px-5 py-2.5 rounded-xl bg-gold text-white font-semibold hover:bg-gold-light transition-colors"
              >
                Review ({progress.unknown}) cards
              </button>
            )}
            <button
              onClick={restart}
              className="px-5 py-2.5 rounded-xl bg-navy text-white font-semibold hover:bg-navy-light transition-colors"
            >
              Restart All
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ProgressBar known={progress.known} unknown={progress.unknown} total={progress.total} />
      <div className="mt-2 mb-5 text-center text-sm text-text-secondary">
        Card {progress.known + progress.unknown + 1} of {progress.total}
      </div>
      <Flashcard
        front={renderFront(currentCard)}
        back={renderBack(currentCard)}
        flipped={flipped}
        onFlip={flip}
      />
      <FlashcardControls
        onKnown={markKnown}
        onUnknown={markUnknown}
        disabled={!flipped}
      />
      <p className="text-center text-xs text-text-secondary mt-4">
        Space/Enter to flip &middot; &larr; Review &middot; &rarr; Got it
      </p>
    </div>
  );
}
