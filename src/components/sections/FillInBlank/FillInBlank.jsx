import sentences from '../../../data/sentences.json';
import { useQuiz } from '../../../hooks/useQuiz';
import { STORAGE_KEYS } from '../../../utils/constants';
import AddToVocabButton from '../CustomVocabulary/AddToVocabButton';

export default function FillInBlank() {
  const quiz = useQuiz(sentences, STORAGE_KEYS.FILL_IN_BLANK);
  const {
    currentSentence,
    selectedAnswer,
    showFeedback,
    submitAnswer,
    score,
    isComplete,
    hasIncorrect,
    reviewIncorrect,
    restart,
  } = quiz;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy">Fill in the Blank</h1>
        <p className="text-text-secondary text-sm mt-1">
          Choose the correct verb form to complete each sentence
        </p>
      </div>

      {/* Score bar */}
      <div className="flex justify-between text-sm mb-4">
        <span className="text-known font-medium">{score.correct} correct</span>
        <span className="text-text-secondary">
          {score.correct + score.incorrect + (isComplete ? 0 : 1)} / {score.total}
        </span>
        <span className="text-unknown font-medium">{score.incorrect} incorrect</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden flex mb-6">
        {score.correct > 0 && (
          <div
            className="bg-known transition-all duration-300"
            style={{ width: `${(score.correct / score.total) * 100}%` }}
          />
        )}
        {score.incorrect > 0 && (
          <div
            className="bg-unknown transition-all duration-300"
            style={{ width: `${(score.incorrect / score.total) * 100}%` }}
          />
        )}
      </div>

      {isComplete ? (
        <div className="text-center py-12">
          {score.incorrect === 0 && score.correct > 0 ? (
            <>
              <div className="text-4xl mb-3">&#127881;</div>
              <h2 className="text-xl font-bold text-navy mb-2">Perfect score!</h2>
              <p className="text-text-secondary mb-6">
                You got all {score.correct} sentences correct.
              </p>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold text-navy mb-2">Round complete!</h2>
              <p className="text-text-secondary mb-6">
                {score.correct} correct &middot; {score.incorrect} incorrect
              </p>
            </>
          )}
          <div className="flex justify-center gap-3">
            {hasIncorrect && (
              <button
                onClick={reviewIncorrect}
                className="px-5 py-2.5 rounded-xl bg-gold text-white font-semibold hover:bg-gold-light transition-colors"
              >
                Review ({score.incorrect}) incorrect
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
      ) : currentSentence ? (
        <div className="bg-surface rounded-2xl shadow-md border border-border-light p-6 max-w-xl mx-auto">
          <div className="flex items-start justify-between">
            <p className="text-lg md:text-xl font-medium text-navy leading-relaxed flex-1">
              {renderSentence(currentSentence.sentenceTemplate)}
            </p>
            <AddToVocabButton
              front={currentSentence.correctAnswer}
              back={currentSentence.sentenceTemplate.replace('___', currentSentence.correctAnswer)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            {currentSentence.choices.map((choice, i) => {
              const isSelected = selectedAnswer === choice;
              const isCorrect = choice === currentSentence.correctAnswer;
              let btnClass = 'border-border hover:border-gold hover:bg-gold/5';

              if (showFeedback) {
                if (isCorrect) {
                  btnClass = 'border-known bg-known/10 text-known';
                } else if (isSelected && !isCorrect) {
                  btnClass = 'border-unknown bg-unknown/10 text-unknown';
                } else {
                  btnClass = 'border-border opacity-50';
                }
              }

              return (
                <button
                  key={i}
                  onClick={() => submitAnswer(choice)}
                  disabled={showFeedback}
                  className={`px-4 py-3 rounded-xl border-2 font-medium transition-all text-left ${btnClass} disabled:cursor-not-allowed`}
                >
                  {choice}
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div className="mt-4 text-sm text-text-secondary">
              <span className="font-medium">Tense:</span>{' '}
              {Array.isArray(currentSentence.correctTense)
                ? currentSentence.correctTense.join(', ')
                : currentSentence.correctTense}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}

function renderSentence(template) {
  const parts = template.split('___');
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <span className="inline-block w-20 border-b-2 border-gold mx-1" />
      )}
    </span>
  ));
}
