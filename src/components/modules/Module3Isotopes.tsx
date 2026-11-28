import { CheckCircle2, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module3IsotopesProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

const COMPARE_QUESTIONS = [
  {
    id: 'm3-q1',
    item: 'Cantidad de protones (6)',
    expected: 'Permanece igual',
  },
  {
    id: 'm3-q2',
    item: 'Cantidad de neutrones (6 vs 8)',
    expected: 'Cambia',
  },
  {
    id: 'm3-q3',
    item: 'Elemento químico (Carbono)',
    expected: 'Permanece igual',
  },
  {
    id: 'm3-q4',
    item: 'Masa total (protones + neutrones)',
    expected: 'Cambia',
  },
  {
    id: 'm3-q5',
    item: 'Carga eléctrica neta (0)',
    expected: 'Permanece igual',
  },
];

export function Module3Isotopes({ solvedIds, onSolveExercise }: Module3IsotopesProps) {
  const [neutronsRight, setNeutronsRight] = useState<6 | 7 | 8>(8);
  const [comparePicks, setComparePicks] = useState<Record<string, string>>({});
  const [compareFeedback, setCompareFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const [tfAnswers, setTfAnswers] = useState<Record<string, string>>({});
  const [tfFeedback, setTfFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const checkComparison = () => {
    const allCorrect = COMPARE_QUESTIONS.every((q) => comparePicks[q.id] === q.expected);
    onSolveExercise('m3-compare', 'isotopos', 20, allCorrect);
    setCompareFeedback({
      ok: allCorrect,
      msg: allCorrect
        ? '¡Perfecto! Distinguiste exactamente qué cambia (neutrones y masa) y qué permanece igual (protones, elemento y carga).'
        : 'Revisá alguna fila: recordá que al cambiar solo neutrones (que no tienen carga), ni el elemento ni la carga cambian, pero sí la masa.',
    });
  };

  const checkTf = () => {
    const ok =
      tfAnswers['tf1'] === 'V' &&
      tfAnswers['tf2'] === 'F' &&
      tfAnswers['tf3'] === 'F';
    onSolveExercise('m3-tf', 'isotopos', 15, ok);
    setTfFeedback({
      ok,
      msg: ok
        ? '¡Excelente! 1) Verdadero, 2) Falso (ambos son Carbono), 3) Falso (los neutrones no tienen carga).'
        : 'Algunas respuestas no coinciden. Pista: C-12 y C-14 son el MISMO elemento y los neutrones NO tienen carga positiva.',
    });
  };

  return (
    <div className="space-y-8">
      {/* Explanation & Analogy */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">¿Qué son los isótopos?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Son átomos del <strong>mismo elemento químico</strong> (tienen la misma cantidad de protones), pero tienen <strong>diferente cantidad de neutrones</strong> en su núcleo. Eso hace que uno sea un poquito más pesado que el otro, sin cambiar de elemento ni de carga.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">Analogía de las botellas</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Imaginá dos botellas iguales de la misma agua mineral (ese es el elemento químico). A una le ponés un poco más de agua y a la otra menos (los neutrones). Siguen siendo del mismo tipo, pero una pesa más que la otra.
          </p>
        </div>
      </section>

      {/* Visual Carbon-12 vs Carbon-14 Lab */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Comparador visual: Carbono-12 vs. Carbono-{6 + neutronsRight}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Cambiá la cantidad de neutrones en el átomo de la derecha y observá qué cambia y qué sigue igual.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-slate-100 p-1">
            {([6, 7, 8] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setNeutronsRight(n)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  neutronsRight === n
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {n} neutrones (C-{6 + n})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* Carbon-12 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-900">Carbono-12</h3>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                6p⁺ + 6n⁰ = 12
              </span>
            </div>

            <svg viewBox="0 0 260 190" className="mx-auto mt-3 h-44 w-full max-w-xs" role="img" aria-label="Átomo de Carbono-12 con 6 protones y 6 neutrones">
              <circle cx="130" cy="95" r="72" fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="130" cy="95" r="44" fill="rgba(226,232,240,0.6)" stroke="#cbd5e1" strokeWidth="1.5" />
              {/* 6 Protons */}
              {[
                [118, 84], [140, 82], [116, 104], [138, 106], [128, 94], [128, 74],
              ].map(([x, y], i) => (
                <circle key={`p12-${i}`} cx={x} cy={y} r="7" fill="#e11d48" stroke="#fff" strokeWidth="1" />
              ))}
              {/* 6 Neutrons */}
              {[
                [108, 94], [148, 94], [126, 114], [115, 76], [142, 74], [146, 108],
              ].map(([x, y], i) => (
                <circle key={`n12-${i}`} cx={x} cy={y} r="7" fill="#64748b" stroke="#fff" strokeWidth="1" />
              ))}
              {/* 6 Electrons */}
              {[
                [130, 23], [130, 167], [58, 95], [202, 95], [79, 44], [181, 146],
              ].map(([x, y], i) => (
                <circle key={`e12-${i}`} cx={x} cy={y} r="5.5" fill="#0284c7" />
              ))}
            </svg>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <span className="text-slate-500">Protones</span>
                <p className="font-mono font-bold text-rose-700 tabular-nums">6</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <span className="text-slate-500">Neutrones</span>
                <p className="font-mono font-bold text-slate-700 tabular-nums">6</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <span className="text-slate-500">Electrones</span>
                <p className="font-mono font-bold text-sky-700 tabular-nums">6</p>
              </div>
            </div>
          </div>

          {/* Carbon-14 (Interactive) */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/40 p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Carbono-{6 + neutronsRight}
              </h3>
              <span className="font-mono text-xs font-semibold text-sky-800 tabular-nums">
                6p⁺ + {neutronsRight}n⁰ = {6 + neutronsRight}
              </span>
            </div>

            <svg viewBox="0 0 260 190" className="mx-auto mt-3 h-44 w-full max-w-xs" role="img" aria-label={`Átomo de Carbono-${6 + neutronsRight} con 6 protones y ${neutronsRight} neutrones`}>
              <circle cx="130" cy="95" r="72" fill="none" stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="130" cy="95" r="46" fill="rgba(186,230,253,0.45)" stroke="#7dd3fc" strokeWidth="1.5" />
              {/* 6 Protons */}
              {[
                [118, 84], [140, 82], [116, 104], [138, 106], [128, 94], [128, 74],
              ].map(([x, y], i) => (
                <circle key={`p14-${i}`} cx={x} cy={y} r="7" fill="#e11d48" stroke="#fff" strokeWidth="1" />
              ))}
              {/* Variable Neutrons */}
              {[
                [108, 94], [148, 94], [126, 114], [115, 76], [142, 74], [146, 108],
                [104, 112], [154, 80],
              ]
                .slice(0, neutronsRight)
                .map(([x, y], i) => (
                  <circle
                    key={`n14-${i}`}
                    cx={x}
                    cy={y}
                    r="7"
                    fill={i >= 6 ? '#d97706' : '#64748b'}
                    stroke="#fff"
                    strokeWidth="1.2"
                  />
                ))}
              {/* 6 Electrons */}
              {[
                [130, 23], [130, 167], [58, 95], [202, 95], [79, 44], [181, 146],
              ].map(([x, y], i) => (
                <circle key={`e14-${i}`} cx={x} cy={y} r="5.5" fill="#0284c7" />
              ))}
            </svg>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <span className="text-slate-500">Protones</span>
                <p className="font-mono font-bold text-rose-700 tabular-nums">6</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-amber-300">
                <span className="text-slate-500">Neutrones</span>
                <p className="font-mono font-bold text-amber-700 tabular-nums">{neutronsRight}</p>
              </div>
              <div className="rounded-lg bg-white p-2 border border-slate-200">
                <span className="text-slate-500">Electrones</span>
                <p className="font-mono font-bold text-sky-700 tabular-nums">6</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Activity 1: What changes vs stays the same */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 1 · ¿Qué cambia y qué permanece igual?
            </h3>
            {solvedIds.includes('m3-compare') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Al comparar Carbono-12 y Carbono-14, clasificá cada característica:
          </p>

          <div className="mt-4 space-y-2.5">
            {COMPARE_QUESTIONS.map((q) => (
              <div
                key={q.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
              >
                <span className="font-medium text-slate-800">{q.item}</span>
                <div className="flex gap-1.5">
                  {['Permanece igual', 'Cambia'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setComparePicks((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        comparePicks[q.id] === opt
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
            onClick={checkComparison}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Verificar respuestas
          </button>

          {compareFeedback && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${
                compareFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {compareFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p>{compareFeedback.msg}</p>
            </div>
          )}
        </div>

        {/* Activity 2: True or False from Resumen */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 2 · Verdadero o Falso
            </h3>
            {solvedIds.includes('m3-tf') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>

          <div className="mt-4 space-y-3 text-sm">
            {[
              {
                key: 'tf1',
                text: '1. Dos isótopos del mismo elemento tienen igual cantidad de protones pero distinta cantidad de neutrones.',
              },
              {
                key: 'tf2',
                text: '2. El Carbono-12 y el Carbono-14 son elementos químicos distintos.',
              },
              {
                key: 'tf3',
                text: '3. Los neutrones tienen carga positiva, por eso cambiar su cantidad cambia la carga del isótopo.',
              },
            ].map((item) => (
              <div key={item.key} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-800">{item.text}</p>
                <div className="mt-2 flex gap-2">
                  {(['V', 'F'] as const).map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setTfAnswers((prev) => ({ ...prev, [item.key]: choice }))}
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${
                        tfAnswers[item.key] === choice
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {choice === 'V' ? 'Verdadero (V)' : 'Falso (F)'}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={checkTf}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Comprobar Verdadero / Falso
          </button>

          {tfFeedback && (
            <div
              className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm ${
                tfFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {tfFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p>{tfFeedback.msg}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
