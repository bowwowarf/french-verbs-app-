import { useState } from 'react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';
import { useFlashcardDeck } from '../../../hooks/useFlashcardDeck';
import FlashcardDeck from '../../shared/FlashcardDeck';
import { STORAGE_KEYS } from '../../../utils/constants';

export default function CustomVocabulary() {
  const [cards, setCards] = useLocalStorage(STORAGE_KEYS.CUSTOM_VOCAB_CARDS, []);
  const [mode, setMode] = useState('manage'); // manage or study
  const [editingCard, setEditingCard] = useState(null);
  const [showForm, setShowForm] = useState(false);

  if (mode === 'study') {
    return (
      <StudyMode
        cards={cards}
        onBack={() => setMode('manage')}
      />
    );
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-navy">Custom Vocabulary</h1>
            <p className="text-text-secondary text-sm mt-1">
              Create and study your own flashcards
            </p>
          </div>
          <div className="flex gap-2">
            {cards.length > 0 && (
              <button
                onClick={() => setMode('study')}
                className="px-4 py-2 rounded-lg bg-gold text-white text-sm font-semibold hover:bg-gold-light transition-colors"
              >
                Study ({cards.length})
              </button>
            )}
            <button
              onClick={() => { setEditingCard(null); setShowForm(true); }}
              className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors"
            >
              + Add Card
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <CardForm
          card={editingCard}
          onSave={(card) => {
            if (editingCard) {
              setCards(cards.map((c) => (c.id === card.id ? card : c)));
            } else {
              setCards([...cards, card]);
            }
            setShowForm(false);
            setEditingCard(null);
          }}
          onCancel={() => { setShowForm(false); setEditingCard(null); }}
        />
      )}

      {cards.length === 0 && !showForm ? (
        <div className="text-center py-12 text-text-secondary">
          <div className="text-4xl mb-3">&#128218;</div>
          <p className="text-lg mb-2">No custom cards yet</p>
          <p className="text-sm">
            Add cards here or use the + button in Fill-in-the-Blank and Translation sections.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-surface rounded-xl border border-border-light p-4 flex items-center gap-4"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium text-navy truncate">{card.front}</p>
                <p className="text-sm text-text-secondary truncate">{card.back}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => { setEditingCard(card); setShowForm(true); }}
                  className="p-2 text-text-secondary hover:text-navy transition-colors"
                  title="Edit"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => setCards(cards.filter((c) => c.id !== card.id))}
                  className="p-2 text-text-secondary hover:text-unknown transition-colors"
                  title="Delete"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CardForm({ card, onSave, onCancel }) {
  const [front, setFront] = useState(card?.front || '');
  const [back, setBack] = useState(card?.back || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) return;
    onSave({
      id: card?.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      front: front.trim(),
      back: back.trim(),
      createdAt: card?.createdAt || Date.now(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl border border-border p-5 mb-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Front (question)</label>
          <input
            type="text"
            value={front}
            onChange={(e) => setFront(e.target.value)}
            placeholder="e.g., aller"
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-gold text-sm"
            autoFocus
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1">Back (answer)</label>
          <input
            type="text"
            value={back}
            onChange={(e) => setBack(e.target.value)}
            placeholder="e.g., to go"
            className="w-full px-3 py-2 rounded-lg border border-border bg-surface focus:outline-none focus:ring-2 focus:ring-gold text-sm"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-navy transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!front.trim() || !back.trim()}
          className="px-4 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors disabled:opacity-40"
        >
          {card ? 'Update' : 'Add Card'}
        </button>
      </div>
    </form>
  );
}

function StudyMode({ cards, onBack }) {
  const deck = useFlashcardDeck(cards, STORAGE_KEYS.CUSTOM_VOCAB_PROGRESS);

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-border-light transition-colors"
        >
          <svg className="w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div>
          <h1 className="text-2xl font-bold text-navy">Study Custom Cards</h1>
          <p className="text-text-secondary text-sm mt-0.5">{cards.length} cards</p>
        </div>
      </div>
      <FlashcardDeck
        deck={deck}
        renderFront={(card) => (
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold text-navy">{card.front}</p>
          </div>
        )}
        renderBack={(card) => (
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-semibold text-gold">{card.back}</p>
          </div>
        )}
        emptyMessage="No custom cards to study. Go back and add some!"
      />
    </div>
  );
}
