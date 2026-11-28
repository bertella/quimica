import { ArrowRight, CheckCircle2, HelpCircle, Shuffle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { MODULES_META, TRAINING_BANK } from '../data/curriculum';
import { ModuleId, TrainingQuestion } from '../types/chemistry';

interface TrainingZoneProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
  onOpenModule: (id: ModuleId) => void;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeText(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function TrainingZone({ solvedIds, onSolveExercise, onOpenModule }: TrainingZoneProps) {
  const [topicFilter, setTopicFilter] = useState<'all' | ModuleId>('all');
  const [seed, setSeed] = useState(0);
  const [index, setIndex] = useState(0);

  // Per-question user input states
  const [selectedOption, setSelectedOption] = useState('');
  const [textInput, setTextInput] = useState('');
  const [matchingPicks, setMatchingPicks] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const deck = useMemo(() => {
    const filtered =
      topicFilter === 'all'
        ? TRAINING_BANK
        : TRAINING_BANK.filter((q) => q.topicId === topicFilter);
    return shuffleArray(filtered);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topicFilter, seed]);

  const current: TrainingQuestion | undefined = deck[index];

  const shuffledRightOptions = useMemo(() => {
    if (!current?.matchingPairs) return [];
    return shuffleArray(current.matchingPairs.map((p) => p.right));
  }, [current]);

  const resetCurrentInputs = () => {
    setSelectedOption('');
    setTextInput('');
    setMatchingPicks({});
    setStatus('idle');
  };

  const handleFilterChange = (nextFilter: 'all' | ModuleId) => {
    setTopicFilter(nextFilter);
    setIndex(0);
    resetCurrentInputs();
  };

  const handleReshuffle = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    resetCurrentInputs();
  };

  const handleCheck = () => {
    if (!current) return;

    let isCorrect = false;

    if (current.type === 'multiple-choice' || current.type === 'true-false') {
      if (!selectedOption) return;
      isCorrect = selectedOption === current.correctAnswer;
    } else if (current.type === 'fill-blank') {
      if (!textInput.trim()) return;
      isCorrect = normalizeText(textInput) === normalizeText(current.correctAnswer);
    } else if (current.type === 'numeric' && current.acceptedNumeric) {
      const val = Number(textInput.trim().replace(',', '.'));
      if (!textInput.trim() || !Number.isFinite(val)) return;
      isCorrect =
        Math.abs(val - current.acceptedNumeric.value) <= current.acceptedNumeric.tolerance;
    } else if (current.type === 'matching' && current.matchingPairs) {
      const allAnswered = current.matchingPairs.every((p) => Boolean(matchingPicks[p.left]));
      if (!allAnswered) return;
      isCorrect = current.matchingPairs.every((p) => matchingPicks[p.left] === p.right);
    }

    onSolveExercise(current.id, current.topicId, current.points, isCorrect);
    setStatus(isCorrect ? 'correct' : 'wrong');
  };

  const handleNext = () => {
    if (index < deck.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setSeed((s) => s + 1);
      setIndex(0);
    }
    resetCurrentInputs();
  };

  const handleRetry = () => {
    setStatus('idle');
  };

  const typeLabelMap: Record<TrainingQuestion['type'], string> = {
    'multiple-choice': 'Opción múltiple',
    'true-false': 'Verdadero o falso',
    'fill-blank': 'Completar palabra',
    matching: 'Asociar conceptos',
    numeric: 'Problema matemático',
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">Zona de entrenamiento libre</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            ¡PONÉ A PRUEBA TUS CONOCIMIENTOS!
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Ejercicios aleatorios de todos los temas. Recibís devolución inmediata y podés reintentar sin penalizaciones.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReshuffle}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Shuffle className="h-4 w-4 text-sky-600" />
          <span>Mezclar ejercicios</span>
        </button>
      </div>

      {/* Topic Filter Bar */}
      <div className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5">
        <button
          type="button"
          onClick={() => handleFilterChange('all')}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            topicFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Todos ({TRAINING_BANK.length})
        </button>
        {MODULES_META.map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => handleFilterChange(mod.id)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              topicFilter === mod.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {mod.shortTitle}
          </button>
        ))}
      </div>

      {/* Exercise Card */}
      {current ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sky-700">{current.topicLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{typeLabelMap[current.type]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">+{current.points} pts</span>
            </div>
            <div className="flex items-center gap-3">
              {solvedIds.includes(current.id) && (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Ya resuelto
                </span>
              )}
              <span className="font-mono tabular-nums">
                Ejercicio {index + 1} de {deck.length}
              </span>
            </div>
          </div>

          <h2 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
            {current.prompt}
          </h2>
          {current.context && <p className="mt-1.5 text-sm text-slate-500">{current.context}</p>}

          {/* Input by Question Type */}
          <div className="mt-6">
            {(current.type === 'multiple-choice' || current.type === 'true-false') &&
              current.options && (
                <div className="grid gap-2.5">
                  {current.options.map((opt) => {
                    const picked = selectedOption === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={status === 'correct'}
                        onClick={() => {
                          setSelectedOption(opt);
                          if (status === 'wrong') setStatus('idle');
                        }}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                          picked
                            ? 'border-sky-600 bg-sky-50 text-sky-950 font-semibold'
                            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

            {current.type === 'fill-blank' && (
              <div>
                <input
                  type="text"
                  value={textInput}
                  disabled={status === 'correct'}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    if (status === 'wrong') setStatus('idle');
                  }}
                  placeholder="Escribí tu respuesta acá..."
                  aria-label="Respuesta de texto"
                  className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
            )}

            {current.type === 'numeric' && current.acceptedNumeric && (
              <div className="flex items-center gap-2.5">
                <input
                  type="text"
                  inputMode="decimal"
                  value={textInput}
                  disabled={status === 'correct'}
                  onChange={(e) => {
                    setTextInput(e.target.value);
                    if (status === 'wrong') setStatus('idle');
                  }}
                  placeholder="Ingresá el resultado..."
                  aria-label="Respuesta numérica"
                  className="w-48 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                <span className="font-mono text-sm font-semibold text-slate-600">
                  {current.acceptedNumeric.unit}
                </span>
              </div>
            )}

            {current.type === 'matching' && current.matchingPairs && (
              <div className="space-y-3">
                {current.matchingPairs.map((pair) => (
                  <div
                    key={pair.left}
                    className="grid gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-2 sm:items-center"
                  >
                    <span className="text-sm font-semibold text-slate-900">{pair.left}</span>
                    <select
                      value={matchingPicks[pair.left] ?? ''}
                      disabled={status === 'correct'}
                      onChange={(e) => {
                        setMatchingPicks((prev) => ({ ...prev, [pair.left]: e.target.value }));
                        if (status === 'wrong') setStatus('idle');
                      }}
                      aria-label={`Asociación para ${pair.left}`}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
                    >
                      <option value="">Elegí la opción correspondiente...</option>
                      {shuffledRightOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => onOpenModule(current.topicId)}
              className="text-xs font-semibold text-slate-500 hover:text-sky-700"
            >
              Repasar teoría de {current.topicLabel} →
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {status !== 'correct' && (
                <button
                  type="button"
                  onClick={handleCheck}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  Comprobar respuesta
                </button>
              )}

              {status === 'wrong' && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Intentar de nuevo
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  status === 'correct'
                    ? 'bg-sky-600 text-white hover:bg-sky-700'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{status === 'correct' ? 'Siguiente desafío' : 'Saltar ejercicio'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Immediate Feedback (Never reveals answer when wrong) */}
          {status === 'correct' && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-bold">¡Respuesta correcta! (+{current.points} puntos)</p>
                <p className="mt-1 leading-relaxed">{current.explanationCorrect}</p>
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold">Casi, ¡no te desanimes! Probá una vez más:</p>
                <p className="mt-1 leading-relaxed">{current.explanationError}</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          No hay ejercicios disponibles en esta categoría.
        </div>
      )}
    </div>
  );
}
