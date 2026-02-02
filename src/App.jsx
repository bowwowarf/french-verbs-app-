import { Routes, Route } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import AppShell from './components/layout/AppShell';
import Dashboard from './components/dashboard/Dashboard';
import VerbMeaning from './components/sections/VerbMeaning/VerbMeaning';
import ConjugationFlashcards from './components/sections/ConjugationFlashcards/ConjugationFlashcards';
import FillInBlank from './components/sections/FillInBlank/FillInBlank';
import SentenceTranslation from './components/sections/SentenceTranslation/SentenceTranslation';
import CustomVocabulary from './components/sections/CustomVocabulary/CustomVocabulary';

export default function App() {
  return (
    <ProgressProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/verb-meanings" element={<VerbMeaning />} />
          <Route path="/conjugations" element={<ConjugationFlashcards />} />
          <Route path="/fill-in-blank" element={<FillInBlank />} />
          <Route path="/translations" element={<SentenceTranslation />} />
          <Route path="/custom-vocab" element={<CustomVocabulary />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
