import { CheckCircle2, Flame, HelpCircle, Thermometer } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface ModulePropertiesBonusProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

const PDF_PROPERTIES = [
  { id: 'masa', label: 'Masa', expected: 'Extensiva' },
  { id: 'peso', label: 'Peso', expected: 'Extensiva' },
  { id: 'dureza', label: 'Dureza', expected: 'Intensiva' },
  { id: 'volumen', label: 'Volumen', expected: 'Extensiva' },
  { id: 'brillo', label: 'Brillo', expected: 'Intensiva' },
  { id: 'color', label: 'Color', expected: 'Intensiva' },
  { id: 'calor-papel', label: 'Calor liberado al quemar papel', expected: 'Extensiva' },
  { id: 'oxidar-hierro', label: 'Capacidad del hierro a oxidarse', expected: 'Intensiva' },
  { id: 'densidad', label: 'La densidad', expected: 'Intensiva' },
];

export function ModulePropertiesBonus({ solvedIds, onSolveExercise }: ModulePropertiesBonusProps) {
  const [metalCut, setMetalCut] = useState(false);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const checkTable = () => {
    const allChosen = PDF_PROPERTIES.every((p) => Boolean(picks[p.id]));
    if (!allChosen) {
      setFeedback({
        ok: false,
        msg: 'Clasificá las 9 propiedades de la tabla antes de comprobar.',
      });
      return;
    }

    const ok = PDF_PROPERTIES.every((p) => picks[p.id] === p.expected);
    onSolveExercise('m7-pdf-props', 'propiedades', 25, ok);
    setFeedback({
      ok,
      msg: ok
        ? '¡Excelente! Clasificaste exactamente igual que en el ejercicio del PDF de clase.'
        : 'Hay alguna propiedad mal clasificada. Preguntate: ¿si corto el objeto a la mitad, ese valor cambia (extensiva) o sigue igual (intensiva)?',
    });
  };

  return (
    <div className="space-y-8">
      {/* Intensive vs Extensive with PDF visual examples */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Propiedades Intensivas
            </h2>
            <Thermometer className="h-5 w-5 text-sky-600" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Son aquellas que <strong>no dependen de la cantidad de materia</strong>. Por ejemplo: densidad, temperatura, dureza, brillo, color y capacidad de combinarse/oxidarse.
          </p>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Ejemplo del PDF: bloque de metal a 15 °C
              </span>
              <button
                type="button"
                onClick={() => setMetalCut((prev) => !prev)}
                className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700"
              >
                {metalCut ? 'Unir bloque' : 'Cortar metal en dos'}
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              {!metalCut ? (
                <div className="flex h-16 w-48 items-center justify-center rounded-lg border border-sky-300 bg-sky-100 text-xs font-bold text-slate-800">
                  METAL · 15 °C
                </div>
              ) : (
                <>
                  <div className="flex h-16 w-20 items-center justify-center rounded-lg border border-sky-300 bg-sky-100 text-xs font-bold text-slate-800">
                    15 °C
                  </div>
                  <div className="flex h-16 w-28 items-center justify-center rounded-lg border border-sky-300 bg-sky-100 text-xs font-bold text-slate-800">
                    15 °C
                  </div>
                </>
              )}
            </div>
            <p className="mt-3 text-center text-xs text-slate-600">
              Aunque lo cortes en dos partes, la temperatura sigue siendo <strong>15 °C</strong>.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Propiedades Extensivas
            </h2>
            <Flame className="h-5 w-5 text-amber-600" />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Son aquellas que <strong>sí dependen de la cantidad de materia</strong>. Por ejemplo: masa, peso, volumen y cantidad de calor absorbido o cedido.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center text-xs">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-semibold text-slate-900">Fogata chica</p>
              <p className="mt-1 text-slate-600">Poca madera → menos calor cedido</p>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <p className="font-semibold text-amber-950">Fogata grande</p>
              <p className="mt-1 text-amber-900">Más madera → mayor cantidad de calor</p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Temperatura (Intensiva)</p>
              <p className="mt-1 text-slate-600">Medida de cuán caliente o frío está un cuerpo.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Calor (Extensiva)</p>
              <p className="mt-1 text-slate-600">Energía transferida entre cuerpos por diferencia de temperatura.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PDF Page 7 Exercise */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Ejercicio del PDF · Clasificá en Intensivas o Extensivas
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Completá la misma lista de propiedades que aparece en el material de la profesora.
            </p>
          </div>
          {solvedIds.includes('m7-pdf-props') && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Resuelto
            </span>
          )}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PDF_PROPERTIES.map((prop) => (
            <div
              key={prop.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5"
            >
              <span className="text-sm font-semibold text-slate-900">{prop.label}</span>
              <div className="mt-3 flex gap-2">
                {['Intensiva', 'Extensiva'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPicks((prev) => ({ ...prev, [prop.id]: opt }))}
                    className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                      picks[prop.id] === opt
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
          onClick={checkTable}
          className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
        >
          Comprobar clasificación
        </button>

        {feedback && (
          <div
            className={`mt-4 flex items-start gap-2 rounded-xl border p-3.5 text-sm ${
              feedback.ok
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            )}
            <p>{feedback.msg}</p>
          </div>
        )}
      </section>
    </div>
  );
}
