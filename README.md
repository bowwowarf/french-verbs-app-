# French Verb Mastery

A comprehensive web application for learning the 100 most common French verbs across 7 tenses. Designed for intermediate French speakers looking to strengthen their verb conjugation skills.

## Features

### Section 1: Verb Meanings
- Flashcards showing French verbs (infinitive form) on the front
- English meaning revealed on the back
- Mark cards as "Known" (green) or "Review" (red)
- Red-marked cards are repeated randomly until mastered
- Restart option to begin fresh

### Section 2: Conjugation Flashcards
- Flashcards with verb and tense on the front
- Full conjugation table on the back (all 6 persons)
- Filter by specific tense or practice all 7 tenses together
- Covers 700 total conjugations (100 verbs x 7 tenses)

**Tenses covered:**
- Présent (Present)
- Passé composé (Compound Past)
- Imparfait (Imperfect)
- Futur simple (Simple Future)
- Conditionnel (Conditional)
- Subjonctif présent (Present Subjunctive)
- Impératif (Imperative)

### Section 3: Fill in the Blank
- 200 French sentences with a blank where the verb belongs
- Multiple choice answers with different verb tenses
- Tense is hidden until answered (to test recognition)
- Includes compound sentences using two verbs or different tenses
- Review incorrect answers feature
- Progress tracking with score display

### Section 4: Sentence Translation
- 200 intermediate-level sentence pairs
- Toggle between English-to-French and French-to-English modes
- Flashcard format with instant flip
- Ability to add sentences to custom vocabulary

### Section 5: Custom Vocabulary
- Create your own flashcards for vocabulary from the app
- Add cards directly from Fill-in-the-Blank and Translation sections
- Edit and delete custom cards
- Dedicated study mode with progress tracking

### Additional Features
- **Dark/Light Mode**: Toggle between themes for comfortable studying
- **Progress Tracking**: Dashboard showing completion percentages for all sections
- **Persistent Progress**: All progress saved locally in browser storage
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Keyboard Navigation**: Space/Enter to flip, Arrow keys to mark known/unknown

## Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool
- **Tailwind CSS 4** - Styling
- **React Router 7** - Navigation
- **LocalStorage** - Progress persistence

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd french-verbs-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview  # Preview production build
```

## Project Structure

```
src/
├── components/
│   ├── dashboard/       # Main dashboard view
│   ├── layout/          # AppShell, Sidebar, MobileNav
│   ├── sections/        # 5 main study sections
│   └── shared/          # Reusable components (Flashcard, ProgressBar, etc.)
├── context/             # Progress tracking context
├── data/
│   ├── conjugations/    # 7 JSON files (one per tense)
│   ├── sentences.json   # 200 fill-in-the-blank sentences
│   ├── translations.json # 200 sentence pairs
│   └── verbs.json       # 100 verbs with metadata
├── hooks/               # Custom React hooks
└── utils/               # Constants and helper functions
```

## Data Content

- **100 Verbs**: Most common French verbs including irregular verbs
- **700 Conjugations**: Each verb fully conjugated in 7 tenses
- **200 Fill-in-the-blank sentences**: Various tenses mixed randomly
- **200 Translation pairs**: Intermediate-level French sentences

## License

MIT
