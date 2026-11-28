import { CheckCircle2, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module6SubstancesProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

type MoleculeKey = 'O2' | 'Fe' | 'H2O' | 'CO2';

const MOLECULES: Record<
  MoleculeKey,
  {
    formula: string;
    name: string;
    category: 'Sustancia elemental' | 'Sustancia compuesta';
    atomsDesc: string;
    explanation: string;
  }
> = {
  O2: {
    formula: 'O₂',
    name: 'Oxígeno',
    category: 'Sustancia elemental',
    atomsDesc: '2 átomos iguales de Oxígeno (O)',
    explanation: 'Aunque tiene 2 átomos unidos, todos pertenecen al mismo elemento (Oxígeno). Por eso es una sustancia elemental.',
  },
  Fe: {
    formula: 'Fe',
    name: 'Hierro',
    category: 'Sustancia elemental',
    atomsDesc: 'Átomos de un solo elemento: Hierro (Fe)',
    explanation: 'Está formada únicamente por átomos de hierro, sin combinarse con ningún otro elemento.',
  },
  H2O: {
    formula: 'H₂O',
    name: 'Agua',
    category: 'Sustancia compuesta',
    atomsDesc: '2 átomos de Hidrógeno (H) + 1 átomo de Oxígeno (O)',
    explanation: 'Combina átomos de dos elementos químicos diferentes (Hidrógeno y Oxígeno) unidos entre sí.',
  },
  CO2: {
    formula: 'CO₂',
    name: 'Dióxido de carbono',
    category: 'Sustancia compuesta',
    atomsDesc: '1 átomo de Carbono (C) + 2 átomos de Oxígeno (O)',
    explanation: 'Une átomos de dos elementos químicos distintos (Carbono y Oxígeno).',
  },
};

const CLASSIFICATION_QUIZ = [
  { id: 'h2o', formula: 'H₂O', name: 'Agua', expected: 'Compuesta' },
  { id: 'o2', formula: 'O₂', name: 'Oxígeno', expected: 'Elemental' },
  { id: 'co2', formula: 'CO₂', name: 'Dióxido de carbono', expected: 'Compuesta' },
  { id: 'fe', formula: 'Fe', name: 'Hierro', expected: 'Elemental' },
];

export function Module6Substances({ solvedIds, onSolveExercise }: Module6SubstancesProps) {
  const [selectedMol, setSelectedMol] = useState<MoleculeKey>('O2');
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [quizFeedback, setQuizFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const [ruleChoice, setRuleChoice] = useState<string | null>(null);
  const [ruleFeedback, setRuleFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const active = MOLECULES[selectedMol];

  const checkQuiz = () => {
    const allSelected = CLASSIFICATION_QUIZ.every((item) => Boolean(picks[item.id]));
    if (!allSelected) {
      setQuizFeedback({
        ok: false,
        msg: 'Clasificá las 4 sustancias antes de comprobar.',
      });
      return;
    }

    const ok = CLASSIFICATION_QUIZ.every((item) => picks[item.id] === item.expected);
    onSolveExercise('m6-classify', 'sustancias', 20, ok);
    setQuizFeedback({
      ok,
      msg: ok
        ? '¡Impecable! Fe y O₂ son sustancias elementales; H₂O y CO₂ son sustancias compuestas.'
        : 'Revisá alguna opción: acordate que O₂ tiene dos átomos, pero ambos son de oxígeno (un solo elemento).',
    });
  };

  const checkRule = (opt: string) => {
    setRuleChoice(opt);
    const ok = opt === 'Sustancia elemental';
    onSolveExercise('m6-rule', 'sustancias', 15, ok);
    setRuleFeedback({
      ok,
      msg: ok
        ? '¡Exacto! Una sola letra mayúscula indica un único elemento químico en la fórmula.'
        : 'Mirá el truco de las mayúsculas: O₂ o Fe tienen solo una letra mayúscula (un solo elemento). H₂O tiene H y O (dos elementos distintos).',
    });
  };

  return (
    <div className="space-y-8">
      {/* Core Explanation & Analogy */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
          <h2 className="font-display text-base font-bold text-sky-950">Sustancia elemental</h2>
          <p className="mt-2 text-sm leading-relaxed text-sky-900">
            Formada por átomos de <strong>un solo elemento químico</strong>. Puede tener 1 átomo (Fe) o varios átomos iguales unidos (O₂).
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
          <h2 className="font-display text-base font-bold text-amber-950">Sustancia compuesta</h2>
          <p className="mt-2 text-sm leading-relaxed text-amber-900">
            Formada por átomos de <strong>elementos químicos diferentes</strong> unidos químicamente entre sí (como H₂O o CO₂).
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">Analogía de los ladrillos</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Si encastrás 1 o 2 ladrillos todos rojos, es una <strong>sustancia elemental</strong>. Si unís ladrillos rojos con azules, armás una <strong>sustancia compuesta</strong>.
          </p>
        </div>
      </section>

      {/* Interactive Molecular Visualizer */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Visor molecular: ¿Mismo elemento o elementos distintos?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Seleccioná una sustancia para observar cómo están unidos sus átomos.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
            {(['O2', 'Fe', 'H2O', 'CO2'] as MoleculeKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedMol(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedMol === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {MOLECULES[key].name} ({MOLECULES[key].formula})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
          {/* SVG Diagram */}
          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 md:col-span-6">
            <svg viewBox="0 0 280 180" className="h-44 w-full max-w-xs" role="img" aria-label={`Esquema molecular de ${active.name}`}>
              {selectedMol === 'O2' && (
                <g>
                  <line x1="95" y1="90" x2="185" y2="90" stroke="#64748b" strokeWidth="8" />
                  <line x1="95" y1="84" x2="185" y2="84" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="95" cy="90" r="32" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="185" cy="90" r="32" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                  <text x="95" y="96" textAnchor="middle" className="fill-white text-lg font-bold">O</text>
                  <text x="185" y="96" textAnchor="middle" className="fill-white text-lg font-bold">O</text>
                </g>
              )}

              {selectedMol === 'Fe' && (
                <g>
                  <circle cx="140" cy="90" r="42" fill="#475569" stroke="#ffffff" strokeWidth="3" />
                  <text x="140" y="97" textAnchor="middle" className="fill-white text-xl font-bold">Fe</text>
                </g>
              )}

              {selectedMol === 'H2O' && (
                <g>
                  <line x1="140" y1="68" x2="80" y2="118" stroke="#64748b" strokeWidth="6" />
                  <line x1="140" y1="68" x2="200" y2="118" stroke="#64748b" strokeWidth="6" />
                  <circle cx="140" cy="68" r="34" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="80" cy="118" r="22" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="200" cy="118" r="22" fill="#e11d48" stroke="#ffffff" strokeWidth="3" />
                  <text x="140" y="75" textAnchor="middle" className="fill-white text-lg font-bold">O</text>
                  <text x="80" y="124" textAnchor="middle" className="fill-white text-sm font-bold">H</text>
                  <text x="200" y="124" textAnchor="middle" className="fill-white text-sm font-bold">H</text>
                </g>
              )}

              {selectedMol === 'CO2' && (
                <g>
                  <line x1="72" y1="90" x2="140" y2="90" stroke="#64748b" strokeWidth="7" />
                  <line x1="140" y1="90" x2="208" y2="90" stroke="#64748b" strokeWidth="7" />
                  <circle cx="72" cy="90" r="27" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="140" cy="90" r="32" fill="#1e293b" stroke="#ffffff" strokeWidth="3" />
                  <circle cx="208" cy="90" r="27" fill="#0284c7" stroke="#ffffff" strokeWidth="3" />
                  <text x="72" y="96" textAnchor="middle" className="fill-white text-base font-bold">O</text>
                  <text x="140" y="97" textAnchor="middle" className="fill-white text-lg font-bold">C</text>
                  <text x="208" y="96" textAnchor="middle" className="fill-white text-base font-bold">O</text>
                </g>
              )}
            </svg>
          </div>

          {/* Molecule Info */}
          <div className="space-y-3 md:col-span-6">
            <p className="text-xs font-semibold text-sky-700">{active.category}</p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {active.name} ({active.formula})
            </h3>
            <p className="font-mono text-sm font-semibold text-slate-700">{active.atomsDesc}</p>
            <p className="text-sm leading-relaxed text-slate-600">{active.explanation}</p>
          </div>
        </div>
      </section>

      {/* Classification Exercises */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 1 · Clasificá las sustancias
            </h3>
            {solvedIds.includes('m6-classify') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>

          <div className="mt-4 space-y-2.5">
            {CLASSIFICATION_QUIZ.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm"
              >
                <span className="font-semibold text-slate-900">
                  {item.formula} ({item.name})
                </span>
                <div className="flex gap-1.5">
                  {['Elemental', 'Compuesta'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [item.id]: opt }))}
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${
                        picks[item.id] === opt
                          ? 'bg-sky-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={checkQuiz}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Comprobar clasificación
          </button>

          {quizFeedback && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${
                quizFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {quizFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p>{quizFeedback.msg}</p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 2 · Pista rápida de lectura
            </h3>
            {solvedIds.includes('m6-rule') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-700">
            Si una fórmula química tiene solo un tipo de letra mayúscula (por ejemplo, O₂ o Fe), ¿corresponde a una sustancia elemental o compuesta?
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {['Sustancia elemental', 'Sustancia compuesta'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => checkRule(opt)}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
                  ruleChoice === opt
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {ruleFeedback && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${
                ruleFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {ruleFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p>{ruleFeedback.msg}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
