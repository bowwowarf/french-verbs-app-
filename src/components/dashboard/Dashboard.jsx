import { Link } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import ProgressRing from '../shared/ProgressRing';
import { SECTIONS } from '../../utils/constants';

const SECTION_DESCRIPTIONS = {
  'verb-meanings': 'Learn the English meanings of 100 French verbs',
  'conjugations': 'Master conjugations across 7 tenses',
  'fill-in-blank': 'Test yourself with 200 fill-in-the-blank sentences',
  'translations': 'Practice translating between English and French',
  'custom-vocab': 'Create and study your own vocabulary cards',
};

const SECTION_COLORS = {
  'verb-meanings': {
    bg: 'bg-gradient-to-br from-ruby/10 to-ruby/5',
    border: 'border-ruby/30',
    hover: 'hover:border-ruby/50 hover:from-ruby/15 hover:to-ruby/10',
    accent: 'text-ruby',
    ring: '#9b1b30',
  },
  'conjugations': {
    bg: 'bg-gradient-to-br from-sapphire/10 to-sapphire/5',
    border: 'border-sapphire/30',
    hover: 'hover:border-sapphire/50 hover:from-sapphire/15 hover:to-sapphire/10',
    accent: 'text-sapphire',
    ring: '#0f52ba',
  },
  'fill-in-blank': {
    bg: 'bg-gradient-to-br from-emerald/10 to-emerald/5',
    border: 'border-emerald/30',
    hover: 'hover:border-emerald/50 hover:from-emerald/15 hover:to-emerald/10',
    accent: 'text-emerald',
    ring: '#046307',
  },
  'translations': {
    bg: 'bg-gradient-to-br from-amethyst/10 to-amethyst/5',
    border: 'border-amethyst/30',
    hover: 'hover:border-amethyst/50 hover:from-amethyst/15 hover:to-amethyst/10',
    accent: 'text-amethyst',
    ring: '#6b21a8',
  },
  'custom-vocab': {
    bg: 'bg-gradient-to-br from-topaz/10 to-topaz/5',
    border: 'border-topaz/30',
    hover: 'hover:border-topaz/50 hover:from-topaz/15 hover:to-topaz/10',
    accent: 'text-topaz',
    ring: '#c2660a',
  },
};

export default function Dashboard() {
  const progress = useProgress();
  const raw = progress.raw || {};

  const sections = SECTIONS.filter((s) => s.id !== 'dashboard');

  const totalKnown =
    (raw.verbMeanings?.known || 0) +
    (raw.conjugations?.known || 0) +
    (raw.fillInBlank?.correct || 0) +
    (raw.translations?.known || 0);
  const totalPossible =
    (raw.verbMeanings?.total || 0) +
    (raw.conjugations?.total || 0) +
    (raw.fillInBlank?.total || 0) +
    (raw.translations?.total || 0);
  const overallPercent = totalPossible > 0 ? (totalKnown / totalPossible) * 100 : 0;

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-navy mb-2">French Verb Mastery</h1>
        <p className="text-text-secondary">Track your progress across all sections</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="flex flex-col items-center">
          <ProgressRing percent={overallPercent} size={120} strokeWidth={10} />
          <p className="mt-3 text-sm font-medium text-text-secondary">
            {totalKnown} / {totalPossible} items mastered
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map((section) => {
          const pct = progress[section.id] || 0;
          const rawData = raw[sectionRawKey(section.id)];
          const colors = SECTION_COLORS[section.id];
          return (
            <Link
              key={section.id}
              to={section.path}
              className={`rounded-xl p-5 shadow-sm border-2 hover:shadow-md hover:-translate-y-0.5 transition-all ${colors.bg} ${colors.border} ${colors.hover}`}
            >
              <div className="flex items-start gap-4">
                <ProgressRing percent={pct} size={52} strokeWidth={5} color={colors.ring} />
                <div className="flex-1 min-w-0">
                  <h2 className={`font-semibold ${colors.accent}`}>{section.label}</h2>
                  <p className="text-sm text-text-secondary mt-0.5">
                    {SECTION_DESCRIPTIONS[section.id]}
                  </p>
                  {rawData && (
                    <p className="text-xs text-text-secondary mt-1.5">
                      {rawData.known || rawData.correct || 0} / {rawData.total} completed
                    </p>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function sectionRawKey(id) {
  const map = {
    'verb-meanings': 'verbMeanings',
    'conjugations': 'conjugations',
    'fill-in-blank': 'fillInBlank',
    'translations': 'translations',
    'custom-vocab': 'customVocab',
  };
  return map[id];
}
