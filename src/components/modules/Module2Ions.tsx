import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module2IonsProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

type IonScenario = 'na' | 'cl' | 'ca' | 'o';

const SCENARIOS: Record<
  IonScenario,
  {
    symbolNeutral: string;
    symbolIon: string;
    name: string;
    protons: number;
    neutralElectrons: number;
    ionElectrons: number;
    delta: number; // negative means lost, positive means gained
    type: 'Catión (+)' | 'Anión (-)';
    explanation: string;
  }
> = {
  na: {
    symbolNeutral: 'Na',
    symbolIon: 'Na⁺',
    name: 'Sodio',
    protons: 11,
    neutralElectrons: 11,
    ionElectrons: 10,
    delta: -1,
    type: 'Catión (+)',
    explanation: 'El sodio neutro tiene 11p⁺ y 11e⁻. Al perder 1 electrón queda con 11p⁺ y 10e⁻: le sobra 1 carga positiva (Na⁺).',
  },
  cl: {
    symbolNeutral: 'Cl',
    symbolIon: 'Cl⁻',
    name: 'Cloro (Cloruro)',
    protons: 17,
    neutralElectrons: 17,
    ionElectrons: 18,
    delta: +1,
    type: 'Anión (-)',
    explanation: 'El cloro neutro tiene 17p⁺ y 17e⁻. Al ganar 1 electrón pasa a tener 18e⁻: le sobra 1 carga negativa (Cl⁻).',
  },
  ca: {
    symbolNeutral: 'Ca',
    symbolIon: 'Ca²⁺',
    name: 'Calcio',
    protons: 20,
    neutralElectrons: 20,
    ionElectrons: 18,
    delta: -2,
    type: 'Catión (+)',
    explanation: 'El calcio neutro tiene 20p⁺ y 20e⁻. Al perder 2 electrones queda con 18e⁻: le sobran 2 cargas positivas (Ca²⁺).',
  },
  o: {
    symbolNeutral: 'O',
    symbolIon: 'O²⁻',
    name: 'Oxígeno (Óxido)',
    protons: 8,
    neutralElectrons: 8,
    ionElectrons: 10,
    delta: +2,
    type: 'Anión (-)',
    explanation: 'El oxígeno neutro tiene 8p⁺ y 8e⁻. Al ganar 2 electrones pasa a tener 10e⁻: le sobran 2 cargas negativas (O²⁻).',
  },
};

const PRACTICE_ITEMS = [
  { id: 'm2-k', label: 'K⁺ (Potasio)', expectedType: 'Catión', expectedAction: 'Perdió 1 electrón' },
  { id: 'm2-f', label: 'F⁻ (Flúor)', expectedType: 'Anión', expectedAction: 'Ganó 1 electrón' },
  { id: 'm2-mg', label: 'Mg²⁺ (Magnesio)', expectedType: 'Catión', expectedAction: 'Perdió 2 electrones' },
];

export function Module2Ions({ solvedIds, onSolveExercise }: Module2IonsProps) {
  const [scenarioKey, setScenarioKey] = useState<IonScenario>('na');
  const [isIonized, setIsIonized] = useState(false);

  const [answers, setAnswers] = useState<Record<string, { type: string; action: string }>>({
    'm2-k': { type: '', action: '' },
    'm2-f': { type: '', action: '' },
    'm2-mg': { type: '', action: '' },
  });
  const [feedback, setFeedback] = useState<Record<string, { ok: boolean; msg: string } | null>>({});

  const sc = SCENARIOS[scenarioKey];
  const currentElectrons = isIonized ? sc.ionElectrons : sc.neutralElectrons;
  const netCharge = sc.protons - currentElectrons;
  const isCation = sc.delta < 0;

  const handleSelectScenario = (key: IonScenario) => {
    setScenarioKey(key);
    setIsIonized(false);
  };

  const checkItem = (item: (typeof PRACTICE_ITEMS)[number]) => {
    const picked = answers[item.id];
    const ok = picked.type === item.expectedType && picked.action === item.expectedAction;
    onSolveExercise(item.id, 'iones', 15, ok);

    setFeedback((prev) => ({
      ...prev,
      [item.id]: {
        ok,
        msg: ok
          ? `¡Muy bien! ${item.label} es un ${item.expectedType.toLowerCase()} porque ${item.expectedAction.toLowerCase()}.`
          : `Revisalo: el signo + indica que perdió cargas negativas (catión) y el signo - indica que ganó electrones (anión).`,
      },
    }));
  };

  return (
    <div className="space-y-8">
      {/* Core Concepts */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">¿Qué es un ion?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Es un átomo que dejó de ser neutro porque <strong>ganó o perdió electrones</strong>. Los protones quedan encerrados en el núcleo y nunca cambian.
          </p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5">
          <h2 className="font-display text-base font-bold text-rose-900">Catión (carga +)</h2>
          <p className="mt-2 text-sm leading-relaxed text-rose-900/90">
            <strong>Pierde electrones</strong> y queda con carga positiva (tiene más protones + que electrones -). Truco: la &ldquo;t&rdquo; de ca<strong>t</strong>ión parece un signo +. Ej: Na⁺, Ca²⁺.
          </p>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5">
          <h2 className="font-display text-base font-bold text-sky-900">Anión (carga -)</h2>
          <p className="mt-2 text-sm leading-relaxed text-sky-900/90">
            <strong>Gana electrones</strong> y queda con carga negativa (tiene más electrones - que protones +). Ej: Cl⁻, O²⁻.
          </p>
        </div>
      </section>

      {/* Interactive Ion Animation Lab */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Simulador de transferencia de electrones
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Elegí un elemento del resumen y activá el cambio para ver cómo se transforma en catión o anión.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
            {(['na', 'cl', 'ca', 'o'] as IonScenario[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleSelectScenario(k)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  scenarioKey === k
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {SCENARIOS[k].name.split(' ')[0]} ({SCENARIOS[k].symbolIon})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Animated Diagram */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>Estado actual: {isIonized ? sc.type : 'Átomo neutro'}</span>
              <span className="font-mono text-sm text-slate-900 tabular-nums">
                Carga neta: {netCharge > 0 ? `+${netCharge}` : netCharge}
              </span>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center">
              <svg viewBox="0 0 380 210" className="h-52 w-full max-w-md select-none" role="img" aria-label={`Simulación de ionización de ${sc.name}`}>
                {/* Atom outer orbit */}
                <circle
                  cx="150"
                  cy="105"
                  r="78"
                  fill={isIonized ? (isCation ? 'rgba(225,29,72,0.06)' : 'rgba(2,132,199,0.06)') : 'rgba(148,163,184,0.08)'}
                  stroke={isIonized ? (isCation ? '#e11d48' : '#0284c7') : '#94a3b8'}
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                {/* Nucleus */}
                <circle cx="150" cy="105" r="34" fill="#1e293b" />
                <text x="150" y="102" textAnchor="middle" className="fill-white text-sm font-bold">
                  {isIonized ? sc.symbolIon : sc.symbolNeutral}
                </text>
                <text x="150" y="119" textAnchor="middle" className="fill-rose-300 text-[11px] font-semibold">
                  {sc.protons} p⁺ fijos
                </text>

                {/* Static shell electrons */}
                {[
                  { cx: 150, cy: 27 },
                  { cx: 150, cy: 183 },
                  { cx: 72, cy: 105 },
                  { cx: 228, cy: 105 },
                ].map((pos, i) => (
                  <g key={i}>
                    <circle cx={pos.cx} cy={pos.cy} r="9" fill="#0284c7" />
                    <text x={pos.cx} y={pos.cy + 3.5} textAnchor="middle" className="fill-white text-[10px] font-bold">
                      e⁻
                    </text>
                  </g>
                ))}

                {/* Animated transferred electrons */}
                {Array.from({ length: Math.abs(sc.delta) }).map((_, idx) => {
                  // For cation: starts on orbit (206, 52 + idx*28), moves right to outside (325, 52 + idx*38)
                  // For anion: starts outside (325, 52 + idx*38), moves into orbit (206, 52 + idx*28)
                  const inOrbitX = 205;
                  const inOrbitY = 50 + idx * 36;
                  const outsideX = 325;
                  const outsideY = 60 + idx * 45;

                  const x = isCation
                    ? isIonized
                      ? outsideX
                      : inOrbitX
                    : isIonized
                      ? inOrbitX
                      : outsideX;
                  const y = isCation
                    ? isIonized
                      ? outsideY
                      : inOrbitY
                    : isIonized
                      ? inOrbitY
                      : outsideY;

                  return (
                    <g
                      key={idx}
                      style={{
                        transform: `translate(${x}px, ${y}px)`,
                        transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <circle r="11" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                      <text y="3.5" textAnchor="middle" className="fill-white text-[10px] font-bold">
                        e⁻
                      </text>
                    </g>
                  );
                })}

                {/* Direction label */}
                <text x="295" y="185" textAnchor="middle" className="fill-slate-500 text-[11px] font-medium">
                  {isCation ? 'Electrones que salen →' : '← Electrones que entran'}
                </text>
              </svg>

              {/* Balance Visual Indicator */}
              <div className="mt-3 grid w-full grid-cols-2 gap-3 text-center text-xs">
                <div className="rounded-lg border border-rose-200 bg-white p-2.5">
                  <span className="text-slate-500">Protones (+)</span>
                  <p className="mt-0.5 font-mono text-base font-bold text-rose-700 tabular-nums">
                    +{sc.protons}
                  </p>
                </div>
                <div className="rounded-lg border border-sky-200 bg-white p-2.5">
                  <span className="text-slate-500">Electrones (-)</span>
                  <p className="mt-0.5 font-mono text-base font-bold text-sky-700 tabular-nums">
                    -{currentElectrons}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Controls & Explanation */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">Analogía de la balanza</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                Imaginá una balanza equilibrada con pesas + (protones) y pesas - (electrones). Si sacás pesas negativas, gana el lado positivo (<strong>catión</strong>). Si agregás pesas negativas, gana el lado negativo (<strong>anión</strong>).
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsIonized((prev) => !prev)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors ${
                isIonized
                  ? 'bg-slate-800 hover:bg-slate-900'
                  : isCation
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-sky-600 hover:bg-sky-700'
              }`}
            >
              {isIonized ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  <span>Volver a átomo neutro ({sc.symbolNeutral})</span>
                </>
              ) : (
                <span>
                  {isCation
                    ? `Perder ${Math.abs(sc.delta)} electrón${Math.abs(sc.delta) > 1 ? 'es' : ''} → Formar ${sc.symbolIon}`
                    : `Ganar ${Math.abs(sc.delta)} electrón${Math.abs(sc.delta) > 1 ? 'es' : ''} → Formar ${sc.symbolIon}`}
                </span>
              )}
            </button>

            <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">Paso a paso:</p>
              <p className="mt-1 leading-relaxed">{sc.explanation}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Activity from Resumen */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Actividad · ¿Catión o Anión?
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Identificá cada ion del resumen y explicá si ganó o perdió electrones:
        </p>

        <div className="mt-5 space-y-4">
          {PRACTICE_ITEMS.map((item) => {
            const val = answers[item.id];
            const fb = feedback[item.id];
            const solved = solvedIds.includes(item.id);
            return (
              <div key={item.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-slate-900">
                    {item.label}
                  </span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Resuelto
                    </span>
                  )}
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3 sm:items-center">
                  <select
                    value={val.type}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [item.id]: { ...prev[item.id], type: e.target.value },
                      }))
                    }
                    aria-label={`Tipo de ion para ${item.label}`}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
                  >
                    <option value="">¿Catión o Anión?</option>
                    <option value="Catión">Catión (+)</option>
                    <option value="Anión">Anión (-)</option>
                  </select>

                  <select
                    value={val.action}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [item.id]: { ...prev[item.id], action: e.target.value },
                      }))
                    }
                    aria-label={`Acción de electrones para ${item.label}`}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
                  >
                    <option value="">¿Ganó o perdió electrones?</option>
                    <option value="Perdió 1 electrón">Perdió 1 electrón</option>
                    <option value="Ganó 1 electrón">Ganó 1 electrón</option>
                    <option value="Perdió 2 electrones">Perdió 2 electrones</option>
                    <option value="Ganó 2 electrones">Ganó 2 electrones</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => checkItem(item)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Comprobar
                  </button>
                </div>

                {fb && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-lg border p-3 text-sm ${
                      fb.ok
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-amber-200 bg-amber-50 text-amber-900'
                    }`}
                  >
                    {fb.ok ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    )}
                    <p>{fb.msg}</p>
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
