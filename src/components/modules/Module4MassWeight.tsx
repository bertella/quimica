import { Calculator, CheckCircle2, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module4MassWeightProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

const PROGRESSIVE_PROBLEMS = [
  {
    id: 'm4-p1',
    level: 'Nivel 1 · Básico',
    prompt: 'Una mochila escolar tiene una masa de 5 kg en la Tierra. Calculá su peso sabiendo que g = 9,8 m/s².',
    expected: 49,
    steps: [
      '1. Datos: m = 5 kg, g = 9,8 m/s²',
      '2. Fórmula: P = m × g',
      '3. Reemplazo: P = 5 kg × 9,8 m/s²',
      '4. Resultado: P = 49 N',
    ],
  },
  {
    id: 'm4-p2',
    level: 'Nivel 2 · Ejercicio del resumen',
    prompt: 'Una caja de herramientas tiene una masa de 12 kg. Calculá su peso en la Tierra (g = 9,8 m/s²).',
    expected: 117.6,
    steps: [
      '1. Datos: m = 12 kg, g = 9,8 m/s²',
      '2. Fórmula: P = m × g',
      '3. Reemplazo: P = 12 kg × 9,8 m/s²',
      '4. Resultado: P = 117,6 N',
    ],
  },
  {
    id: 'm4-p3',
    level: 'Nivel 3 · Desafío',
    prompt: 'Un ciclista junto con su bicicleta suman una masa total de 72,5 kg. ¿Cuál es su peso en la Tierra?',
    expected: 710.5,
    steps: [
      '1. Datos: m = 72,5 kg, g = 9,8 m/s²',
      '2. Fórmula: P = m × g',
      '3. Reemplazo: P = 72,5 kg × 9,8 m/s²',
      '4. Resultado: P = 710,5 N',
    ],
  },
];

export function Module4MassWeight({ solvedIds, onSolveExercise }: Module4MassWeightProps) {
  const [massInput, setMassInput] = useState('60');
  const [planet, setPlanet] = useState<'tierra' | 'luna'>('tierra');

  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [attempts, setAttempts] = useState<
    Record<string, { attempted: boolean; ok: boolean; msg: string }>
  >({});

  const parsedMass = Number(massInput.replace(',', '.'));
  const validMass = Number.isFinite(parsedMass) && parsedMass > 0;
  const gEarth = 9.8;
  const gMoon = 1.62;
  const activeG = planet === 'tierra' ? gEarth : gMoon;
  const computedWeight = validMass ? parsedMass * activeG : 0;

  const checkProblem = (prob: (typeof PROGRESSIVE_PROBLEMS)[number]) => {
    const raw = (inputs[prob.id] ?? '').trim().replace(',', '.');
    const val = Number(raw);
    if (!raw || !Number.isFinite(val)) {
      setAttempts((prev) => ({
        ...prev,
        [prob.id]: {
          attempted: false,
          ok: false,
          msg: 'Ingresá un valor numérico válido antes de comprobar.',
        },
      }));
      return;
    }

    const ok = Math.abs(val - prob.expected) <= 0.15;
    onSolveExercise(prob.id, 'masa-peso', 20, ok);
    setAttempts((prev) => ({
      ...prev,
      [prob.id]: {
        attempted: true,
        ok,
        msg: ok
          ? `¡Correcto! El peso es ${prob.expected.toString().replace('.', ',')} N.`
          : `El resultado no coincide (ingresaste ${raw} N). Revisá el procedimiento paso a paso y volvé a intentarlo.`,
      },
    }));
  };

  return (
    <div className="space-y-8">
      {/* Differences Table & Everyday Analogy */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Diferencia entre Masa y Peso
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            En la vida diaria solemos decir &ldquo;peso 60 kg&rdquo;, pero en Química y Física son dos magnitudes distintas:
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pr-3">Aspecto</th>
                  <th className="py-2.5 px-3 text-sky-800">Masa (m)</th>
                  <th className="py-2.5 pl-3 text-amber-800">Peso (P)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">¿Qué es?</td>
                  <td className="py-2.5 px-3">Medida de la cantidad de materia</td>
                  <td className="py-2.5 pl-3">Fuerza con que la gravedad atrae a esa masa</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Unidad</td>
                  <td className="py-2.5 px-3 font-mono font-semibold">kilogramo (kg)</td>
                  <td className="py-2.5 pl-3 font-mono font-semibold">newton (N)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">¿Cambia en la Luna?</td>
                  <td className="py-2.5 px-3">No cambia (es la misma materia)</td>
                  <td className="py-2.5 pl-3">Sí disminuye (hay menor gravedad)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900">Tipo de propiedad</td>
                  <td className="py-2.5 px-3">Propiedad extensiva</td>
                  <td className="py-2.5 pl-3">Propiedad extensiva</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Fórmula y ejemplo de clase
            </h2>
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
              <p className="font-mono text-2xl font-bold text-slate-900">P = m × g</p>
              <p className="mt-1 text-xs text-slate-700">
                En la Tierra, la aceleración de la gravedad vale <strong className="font-mono">g = 9,8 m/s²</strong>
              </p>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Ejemplo resuelto (persona de 60 kg):</p>
              <p className="mt-1 font-mono tabular-nums">
                P = 60 kg × 9,8 m/s² = <strong>588 N</strong>
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-slate-500">
            Si viajás a la Luna, tu masa sigue siendo 60 kg, pero como la gravedad lunar es menor, tu peso baja y podés saltar mucho más alto.
          </p>
        </div>
      </section>

      {/* Interactive Weight Calculator + Earth vs Moon Comparison */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-sky-600" />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Calculadora interactiva de Peso
              </h2>
              <p className="text-sm text-slate-600">
                Ingresá una masa en kilogramos (kg) y compará su peso en la Tierra y en la Luna.
              </p>
            </div>
          </div>

          <div className="flex rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setPlanet('tierra')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                planet === 'tierra' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Tierra (g = 9,8 m/s²)
            </button>
            <button
              type="button"
              onClick={() => setPlanet('luna')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                planet === 'luna' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Luna (g = 1,62 m/s²)
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-center">
          <div>
            <label htmlFor="mass-calc-input" className="block text-sm font-semibold text-slate-800">
              Masa del cuerpo (en kg)
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="mass-calc-input"
                type="number"
                step="any"
                min="0"
                value={massInput}
                onChange={(e) => setMassInput(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-base font-semibold text-slate-900 focus:border-sky-600 focus:outline-none"
                placeholder="Ej: 60"
              />
              <span className="font-mono text-sm font-semibold text-slate-600">kg</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {['5', '12', '60', '75'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMassInput(preset)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-mono font-medium text-slate-700 hover:bg-slate-100"
                >
                  {preset} kg
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            {validMass ? (
              <>
                <p className="text-xs font-semibold text-slate-500">
                  Resultado en {planet === 'tierra' ? 'la Tierra' : 'la Luna'}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-sky-700 tabular-nums">
                  {computedWeight.toFixed(2).replace('.', ',').replace(/,00$/, '')} N
                </p>
                <div className="mt-3 space-y-1 border-t border-slate-200 pt-3 font-mono text-xs text-slate-700 tabular-nums">
                  <p>P = m × g</p>
                  <p>
                    P = {parsedMass} kg × {activeG.toString().replace('.', ',')} m/s²
                  </p>
                  <p className="font-semibold text-slate-900">
                    P = {computedWeight.toFixed(2).replace('.', ',').replace(/,00$/, '')} N
                  </p>
                </div>
                <p className="mt-3 text-xs text-slate-600">
                  Observá que la masa sigue siendo <strong>{parsedMass} kg</strong> tanto en la Tierra como en la Luna.
                </p>
              </>
            ) : (
              <p className="text-sm text-rose-700">
                Ingresá una masa positiva mayor a 0 kg para calcular el peso.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Progressive Exercises (Step-by-step shown ONLY after attempt) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Ejercicios progresivos de Peso (g = 9,8 m/s²)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Calculá el resultado primero. La resolución paso a paso se desbloquea recién después de tu intento.
        </p>

        <div className="mt-5 space-y-4">
          {PROGRESSIVE_PROBLEMS.map((prob) => {
            const state = attempts[prob.id];
            const solved = solvedIds.includes(prob.id);
            return (
              <div key={prob.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-700">{prob.level}</span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Resuelto
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-sm font-medium text-slate-900">{prob.prompt}</p>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={inputs[prob.id] ?? ''}
                      onChange={(e) =>
                        setInputs((prev) => ({ ...prev, [prob.id]: e.target.value }))
                      }
                      placeholder="Tu respuesta"
                      aria-label={`Respuesta para ${prob.level}`}
                      className="w-36 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900"
                    />
                    <span className="font-mono text-sm font-semibold text-slate-600">N</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => checkProblem(prob)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Comprobar resultado
                  </button>
                </div>

                {state && (
                  <div className="mt-4 space-y-3">
                    <div
                      className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
                        state.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                          : 'border-amber-200 bg-amber-50 text-amber-900'
                      }`}
                    >
                      {state.ok ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      ) : (
                        <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      )}
                      <p>{state.msg}</p>
                    </div>

                    {state.attempted && (
                      <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
                        <p className="font-semibold text-slate-900">Resolución paso a paso:</p>
                        <ul className="mt-1.5 space-y-1 font-mono tabular-nums">
                          {prob.steps.map((st) => (
                            <li key={st}>{st}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
