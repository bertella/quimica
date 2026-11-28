import { Calculator, CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module5DensityProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

const PDF_FLOAT_MATERIALS = [
  { id: 'corcho', name: 'Corcho', density: 240, expected: 'flota' as const },
  { id: 'cobre', name: 'Cobre', density: 8900, expected: 'hunde' as const },
  { id: 'gasolina', name: 'Gasolina', density: 700, expected: 'flota' as const },
  { id: 'hielo', name: 'Hielo', density: 920, expected: 'flota' as const },
  { id: 'glicerina', name: 'Glicerina', density: 1250, expected: 'hunde' as const },
  { id: 'hierro', name: 'Hierro', density: 7600, expected: 'hunde' as const },
];

const PDF_CALC_EXERCISES = [
  {
    id: 'm5-corcho-calc',
    title: 'Ejercicio 1 del PDF · Corcho',
    prompt:
      'Un pedazo de corcho tiene una masa de 0,00504 kg y su volumen es de 0,000021 m³. Calculá su densidad en kg/m³.',
    mass: '0,00504 kg',
    volume: '0,000021 m³',
    expected: 240,
    floatsText: 'Como 240 kg/m³ < 1000 kg/m³ (agua), el corcho flota.',
  },
  {
    id: 'm5-hierro-calc',
    title: 'Ejercicio 2 del PDF · Hierro',
    prompt:
      'Un pedazo de hierro tiene una masa de 9,88 kg y su volumen es de 0,0013 m³. Calculá su densidad en kg/m³.',
    mass: '9,88 kg',
    volume: '0,0013 m³',
    expected: 7600,
    floatsText: 'Como 7600 kg/m³ > 1000 kg/m³ (agua), el hierro se hunde.',
  },
];

export function Module5Density({ solvedIds, onSolveExercise }: Module5DensityProps) {
  // Interactive Same-Volume Analogy state
  const [boxMaterial, setBoxMaterial] = useState<'algodon' | 'piedra'>('algodon');

  // Density Calculator state
  const [calcMass, setCalcMass] = useState('30.51');
  const [calcVol, setCalcVol] = useState('0.0678');

  // PDF Calculation Exercises state
  const [calcInputs, setCalcInputs] = useState<Record<string, string>>({});
  const [calcAttempts, setCalcAttempts] = useState<
    Record<string, { attempted: boolean; ok: boolean; msg: string }>
  >({});

  // Float or Sink Drag/Select Activity state
  const [placements, setPlacements] = useState<Record<string, 'flota' | 'hunde' | null>>({
    corcho: null,
    cobre: null,
    gasolina: null,
    hielo: null,
    glicerina: null,
    hierro: null,
  });
  const [tankFeedback, setTankFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const mVal = Number(calcMass.replace(',', '.'));
  const vVal = Number(calcVol.replace(',', '.'));
  const validCalc = Number.isFinite(mVal) && mVal > 0 && Number.isFinite(vVal) && vVal > 0;
  const densityResult = validCalc ? mVal / vVal : 0;

  const checkPdfCalc = (ex: (typeof PDF_CALC_EXERCISES)[number]) => {
    const raw = (calcInputs[ex.id] ?? '').trim().replace(',', '.');
    const num = Number(raw);
    if (!raw || !Number.isFinite(num)) {
      setCalcAttempts((prev) => ({
        ...prev,
        [ex.id]: {
          attempted: false,
          ok: false,
          msg: 'Escribí un valor numérico válido en kg/m³.',
        },
      }));
      return;
    }

    const ok = Math.abs(num - ex.expected) <= 1;
    onSolveExercise(ex.id, 'densidad', 25, ok);
    setCalcAttempts((prev) => ({
      ...prev,
      [ex.id]: {
        attempted: true,
        ok,
        msg: ok
          ? `¡Excelente! δ = ${ex.expected} kg/m³. ${ex.floatsText}`
          : `Ingresaste ${raw} kg/m³. Revisá el cálculo paso a paso debajo y volvé a intentarlo.`,
      },
    }));
  };

  const checkFloatActivity = () => {
    const allPlaced = PDF_FLOAT_MATERIALS.every((m) => placements[m.id] !== null);
    if (!allPlaced) {
      setTankFeedback({
        ok: false,
        msg: 'Clasificá los 6 materiales antes de comprobar.',
      });
      return;
    }

    const allCorrect = PDF_FLOAT_MATERIALS.every((m) => placements[m.id] === m.expected);
    onSolveExercise('m5-float-table', 'densidad', 25, allCorrect);

    if (allCorrect) {
      setTankFeedback({
        ok: true,
        msg: '¡Perfecto! Todos los materiales con densidad menor a 1000 kg/m³ flotan (corcho, gasolina, hielo) y los mayores a 1000 kg/m³ se hunden (cobre, glicerina, hierro).',
      });
    } else {
      setTankFeedback({
        ok: false,
        msg: 'Alguno está en la categoría equivocada. Acordate de la regla del agua: menor a 1000 kg/m³ flota, mayor a 1000 kg/m³ se hunde.',
      });
    }
  };

  const resetFloatActivity = () => {
    setPlacements({
      corcho: null,
      cobre: null,
      gasolina: null,
      hielo: null,
      glicerina: null,
      hierro: null,
    });
    setTankFeedback(null);
  };

  return (
    <div className="space-y-8">
      {/* Formula + Visual Same-Volume Illustration */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-slate-900">¿Qué es la densidad (δ)?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Es el cociente entre la masa y el volumen de un cuerpo. Mide cuánta materia hay concentrada en un espacio determinado. Es una <strong>propiedad intensiva</strong>: no depende del tamaño de la muestra.
          </p>

          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
            <p className="font-mono text-2xl font-bold text-slate-900">δ = m / V</p>
            <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-700">
              <div className="rounded-lg bg-white p-2 border border-emerald-100">
                <strong className="font-mono">δ</strong>: densidad (kg/m³)
              </div>
              <div className="rounded-lg bg-white p-2 border border-emerald-100">
                <strong className="font-mono">m</strong>: masa (kg)
              </div>
              <div className="rounded-lg bg-white p-2 border border-emerald-100">
                <strong className="font-mono">V</strong>: volumen (m³)
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-3.5 text-sm text-sky-950">
            <strong>Referencia clave:</strong> la densidad del agua es{' '}
            <span className="font-mono font-bold">1000 kg/m³</span>.
            <p className="mt-1 text-xs text-sky-900">
              Si δ &lt; 1000 kg/m³ → <strong>Flota</strong>. Si δ &gt; 1000 kg/m³ → <strong>Se hunde</strong>.
            </p>
          </div>
        </div>

        {/* Visual Illustration: Same Volume, Different Mass */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Mismo volumen, distinta masa
              </h2>
              <p className="text-sm text-slate-600">
                Compará dos cajas del mismo tamaño (1 m³) rellenas con distinto material:
              </p>
            </div>
            <div className="flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setBoxMaterial('algodon')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  boxMaterial === 'algodon' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Caja con algodón
              </button>
              <button
                type="button"
                onClick={() => setBoxMaterial('piedra')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  boxMaterial === 'piedra' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Caja con piedras
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:items-center rounded-xl border border-slate-200 bg-slate-50 p-5">
            <svg viewBox="0 0 220 170" className="mx-auto h-40 w-full max-w-[220px]" role="img" aria-label={`Caja de 1 metro cúbico llena de ${boxMaterial}`}>
              {/* 3D Isometric Cube outline (same size!) */}
              <polygon points="45,50 110,25 175,50 110,75" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
              <polygon points="45,50 110,75 110,145 45,120" fill="#f1f5f9" stroke="#475569" strokeWidth="2" />
              <polygon points="175,50 110,75 110,145 175,120" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />

              {/* Particles inside indicating mass concentration */}
              {boxMaterial === 'algodon' ? (
                <>
                  {[
                    [82, 92], [110, 52], [138, 95], [95, 118], [132, 70],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                  ))}
                </>
              ) : (
                <>
                  {[
                    [72, 82], [90, 92], [108, 100], [126, 92], [146, 82],
                    [74, 104], [92, 114], [110, 122], [128, 114], [148, 102],
                    [86, 68], [110, 52], [134, 66], [110, 78], [94, 48], [126, 48],
                  ].map(([cx, cy], i) => (
                    <circle key={i} cx={cx} cy={cy} r="6.5" fill="#475569" stroke="#0f172a" strokeWidth="1" />
                  ))}
                </>
              )}
              <text x="110" y="164" textAnchor="middle" className="fill-slate-600 text-[11px] font-semibold">
                Volumen idéntico: V = 1 m³
              </text>
            </svg>

            <div className="space-y-2 text-sm">
              <p className="font-display text-base font-bold text-slate-900">
                {boxMaterial === 'algodon' ? 'Baja densidad (poca masa)' : 'Alta densidad (mucha masa)'}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {boxMaterial === 'algodon'
                  ? 'Las dos cajas ocupan exactamente el mismo volumen, pero la de algodón tiene muy poca masa concentrada en ese espacio.'
                  : 'En el mismo volumen caben muchas partículas pesadas bien compactadas: mucha masa por unidad de volumen.'}
              </p>
              <p className="font-mono text-xs font-semibold text-slate-800">
                {boxMaterial === 'algodon' ? 'Poca masa / mismo V → δ baja' : 'Mucha masa / mismo V → δ alta'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Density Calculator (kg and m3) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Calculator className="h-5 w-5 text-sky-600" />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Calculadora interactiva de Densidad (kg y m³)
              </h2>
              <p className="text-sm text-slate-600">
                Ingresá masa en kg y volumen en m³ para ver el resultado, la unidad y el procedimiento.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCalcMass('30.51');
                setCalcVol('0.0678');
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Ejemplo Tronco
            </button>
            <button
              type="button"
              onClick={() => {
                setCalcMass('1.6');
                setCalcVol('0.000524');
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Ejemplo Piedra
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-start">
          <div className="space-y-4">
            <div>
              <label htmlFor="density-mass" className="block text-sm font-semibold text-slate-800">
                Masa (m) en kilogramos (kg)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="density-mass"
                  type="number"
                  step="any"
                  min="0"
                  value={calcMass}
                  onChange={(e) => setCalcMass(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-semibold text-slate-900"
                />
                <span className="font-mono text-sm font-semibold text-slate-600">kg</span>
              </div>
            </div>

            <div>
              <label htmlFor="density-vol" className="block text-sm font-semibold text-slate-800">
                Volumen (V) en metros cúbicos (m³)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="density-vol"
                  type="number"
                  step="any"
                  min="0"
                  value={calcVol}
                  onChange={(e) => setCalcVol(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-semibold text-slate-900"
                />
                <span className="font-mono text-sm font-semibold text-slate-600">m³</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            {validCalc ? (
              <>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">Densidad calculada</span>
                  <span
                    className={`text-xs font-bold ${
                      densityResult < 1000 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {densityResult < 1000 ? 'Flota en agua (< 1000)' : densityResult > 1000 ? 'Se hunde en agua (> 1000)' : 'Igual al agua (1000)'}
                  </span>
                </div>
                <p className="mt-1 font-mono text-3xl font-bold text-slate-900 tabular-nums">
                  {Math.round(densityResult * 100) / 100} <span className="text-lg">kg/m³</span>
                </p>

                <div className="mt-4 space-y-1 border-t border-slate-200 pt-3 font-mono text-xs text-slate-700 tabular-nums">
                  <p className="font-sans font-semibold text-slate-900">Procedimiento realizado:</p>
                  <p>1. Fórmula: δ = m / V</p>
                  <p>2. Reemplazo: δ = {mVal} kg / {vVal} m³</p>
                  <p className="font-semibold text-slate-900">
                    3. Resultado: δ = {(Math.round(densityResult * 100) / 100).toString().replace('.', ',')} kg/m³
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-rose-700">
                Ingresá valores positivos mayores a 0 para masa (kg) y volumen (m³).
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Worked Examples from PDF (Tronco & Piedra) */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-emerald-700">Ejemplo resuelto del PDF · Flota</p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">Tronco de madera</h3>
          <div className="mt-3 space-y-1 font-mono text-sm text-slate-700 tabular-nums">
            <p>Datos: m = 30,51 kg · V = 0,0678 m³</p>
            <p>δ madera = 30,51 kg / 0,0678 m³ = <strong>450 kg/m³</strong></p>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Como 450 kg/m³ es menor que 1000 kg/m³ (agua), el tronco no se hunde: flota.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-rose-700">Ejemplo resuelto del PDF · Se hunde</p>
          <h3 className="mt-1 font-display text-lg font-bold text-slate-900">Piedra en el río</h3>
          <div className="mt-3 space-y-1 font-mono text-sm text-slate-700 tabular-nums">
            <p>Datos: m = 1,6 kg · V = 0,000524 m³</p>
            <p>δ piedra = 1,6 kg / 0,000524 m³ = <strong>3053 kg/m³</strong></p>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Como 3053 kg/m³ es mayor que 1000 kg/m³ (agua), la piedra se hunde.
          </p>
        </div>
      </section>

      {/* PDF Calculation Exercises: Corcho and Hierro */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Ejercicios de cálculo del material de clase
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Resolvé ambos problemas usando δ = m / V. El cálculo completo se mostrará luego de tu intento.
        </p>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {PDF_CALC_EXERCISES.map((ex) => {
            const state = calcAttempts[ex.id];
            const solved = solvedIds.includes(ex.id);
            return (
              <div key={ex.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-sky-700">{ex.title}</span>
                  {solved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Resuelto
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-slate-800">{ex.prompt}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={calcInputs[ex.id] ?? ''}
                    onChange={(e) =>
                      setCalcInputs((prev) => ({ ...prev, [ex.id]: e.target.value }))
                    }
                    placeholder="Ej: 240"
                    aria-label={ex.title}
                    className="w-36 rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900"
                  />
                  <span className="font-mono text-sm font-semibold text-slate-600">kg/m³</span>
                  <button
                    type="button"
                    onClick={() => checkPdfCalc(ex)}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    Comprobar
                  </button>
                </div>

                {state && (
                  <div className="mt-4 space-y-2.5">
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
                      <div className="rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs text-slate-700 tabular-nums">
                        <p className="font-sans font-semibold text-slate-900">Procedimiento:</p>
                        <p className="mt-1">δ = m / V = {ex.mass} / {ex.volume} = {ex.expected} kg/m³</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Float or Sink Water Tank Activity (PDF page 13) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Laboratorio del agua (1000 kg/m³): ¿Flota o se hunde?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Clasificá los 6 materiales del ejercicio del PDF según su densidad respecto al agua.
            </p>
          </div>
          {solvedIds.includes('m5-float-table') && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Actividad completada
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* Materials to classify */}
          <div className="space-y-2.5 lg:col-span-6">
            {PDF_FLOAT_MATERIALS.map((mat) => {
              const choice = placements[mat.id];
              return (
                <div
                  key={mat.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{mat.name}</p>
                    <p className="font-mono text-xs text-slate-600 tabular-nums">
                      δ = {mat.density} kg/m³
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPlacements((prev) => ({ ...prev, [mat.id]: 'flota' }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        choice === 'flota'
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Flota (no se hunde)
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPlacements((prev) => ({ ...prev, [mat.id]: 'hunde' }))
                      }
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        choice === 'hunde'
                          ? 'bg-rose-600 text-white'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      Se hunde
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={checkFloatActivity}
                className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Comprobar en el tanque
              </button>
              <button
                type="button"
                onClick={resetFloatActivity}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>

          {/* Visual Water Tank Preview */}
          <div className="flex flex-col justify-between rounded-xl border border-sky-200 bg-gradient-to-b from-slate-50 via-sky-100/80 to-sky-200 p-5 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-sky-900">
                <span>Superficie · No se hunde (Flota)</span>
                <span className="font-mono">Agua = 1000 kg/m³</span>
              </div>

              <div className="mt-3 min-h-[84px] rounded-xl border border-dashed border-emerald-400 bg-white/75 p-3">
                <p className="text-xs font-semibold text-emerald-800">En la superficie (δ &lt; 1000 kg/m³):</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PDF_FLOAT_MATERIALS.filter((m) => placements[m.id] === 'flota').length === 0 ? (
                    <span className="text-xs text-slate-400">Seleccioná materiales que flotan...</span>
                  ) : (
                    PDF_FLOAT_MATERIALS.filter((m) => placements[m.id] === 'flota').map((m) => (
                      <span
                        key={m.id}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900"
                      >
                        {m.name} ({m.density})
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="my-4 border-t-2 border-sky-400/70" />

            <div>
              <div className="min-h-[84px] rounded-xl border border-dashed border-rose-400 bg-sky-900/10 p-3">
                <p className="text-xs font-semibold text-rose-900">En el fondo · Se hunde (δ &gt; 1000 kg/m³):</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PDF_FLOAT_MATERIALS.filter((m) => placements[m.id] === 'hunde').length === 0 ? (
                    <span className="text-xs text-slate-600">Seleccioná materiales que se hunden...</span>
                  ) : (
                    PDF_FLOAT_MATERIALS.filter((m) => placements[m.id] === 'hunde').map((m) => (
                      <span
                        key={m.id}
                        className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-900"
                      >
                        {m.name} ({m.density})
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {tankFeedback && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl border p-3.5 text-sm ${
                  tankFeedback.ok
                    ? 'border-emerald-300 bg-white text-emerald-900'
                    : 'border-amber-300 bg-white text-amber-900'
                }`}
              >
                {tankFeedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <p>{tankFeedback.msg}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
