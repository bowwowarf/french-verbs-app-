export const TENSES = [
  { id: 'present', name: 'Le présent', shortName: 'Présent' },
  { id: 'passe-compose', name: 'Le passé composé', shortName: 'Passé composé' },
  { id: 'imparfait', name: "L'imparfait", shortName: 'Imparfait' },
  { id: 'futur-simple', name: 'Le futur simple', shortName: 'Futur simple' },
  { id: 'conditionnel', name: 'Le conditionnel', shortName: 'Conditionnel' },
  { id: 'subjonctif', name: 'Le subjonctif présent', shortName: 'Subjonctif' },
  { id: 'imperatif', name: "L'impératif", shortName: 'Impératif' },
];

export const PRONOUNS = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
export const IMPERATIF_PRONOUNS = ['tu', 'nous', 'vous'];

export const SECTIONS = [
  { id: 'dashboard', path: '/', label: 'Dashboard', icon: 'home' },
  { id: 'verb-meanings', path: '/verb-meanings', label: 'Verb Meanings', icon: 'book' },
  { id: 'conjugations', path: '/conjugations', label: 'Conjugations', icon: 'table' },
  { id: 'fill-in-blank', path: '/fill-in-blank', label: 'Fill in the Blank', icon: 'edit' },
  { id: 'translations', path: '/translations', label: 'Translations', icon: 'translate' },
  { id: 'custom-vocab', path: '/custom-vocab', label: 'Custom Vocab', icon: 'plus' },
];

export const STORAGE_KEYS = {
  VERB_MEANINGS: 'fv-verb-meanings',
  CONJUGATIONS: 'fv-conjugations',
  FILL_IN_BLANK: 'fv-fill-in-blank',
  TRANSLATIONS: 'fv-translations',
  CUSTOM_VOCAB_CARDS: 'fv-custom-vocab-cards',
  CUSTOM_VOCAB_PROGRESS: 'fv-custom-vocab-progress',
};
