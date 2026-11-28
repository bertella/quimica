import { Award, BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { MODULES_META } from '../data/curriculum';
import { ModuleId, ProgressState } from '../types/chemistry';

interface ProgressViewProps {
  progress: ProgressState;
  onOpenModule: (id: ModuleId) => void;
  onResetProgress: () => void;
}

export function ProgressView({ progress, onOpenModule, onResetProgress }: ProgressViewProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">Seguimiento autónomo</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Tu progreso en Química Quest
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Todos tus avances se guardan automáticamente en este navegador sin necesidad de cuenta ni contraseña.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-rose-300 hover:text-rose-700"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reiniciar progreso</span>
        </button>
      </div>

      {/* Topic-by-Topic Breakdown */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">Estado por módulo</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {MODULES_META.map((mod) => {
            const done = progress.completedModules.includes(mod.id);
            const errors = progress.errorsByTopic[mod.id] ?? 0;
            const attempts = progress.attemptsByTopic[mod.id] ?? 0;

            return (
              <div
                key={mod.id}
                className="flex flex-wrap items-center justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">{mod.number}</span>
                    {done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Completado
                        </span>
                      </>
                    )}
                  </div>
                  <p className="font-semibold text-slate-900">{mod.title}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right text-xs text-slate-500 font-mono tabular-nums">
                    <p>{attempts} intentos</p>
                    <p className={errors > 0 ? 'text-amber-700 font-semibold' : ''}>
                      {errors} errores
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModule(mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{done ? 'Repasar' : 'Estudiar'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam History */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-sky-600" />
          <h2 className="font-display text-lg font-bold text-slate-900">
            Historial de simulacros de examen
          </h2>
        </div>

        {progress.examHistory.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            Todavía no rendiste ningún simulacro. Probá el Desafío Final cuando termines de repasar los módulos.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {progress.examHistory.map((attempt, i) => (
              <div
                key={`${attempt.dateIso}-${i}`}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    Simulacro #{progress.examHistory.length - i}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(attempt.dateIso).toLocaleDateString('es-AR', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <p
                    className={`text-lg font-bold ${
                      attempt.scorePercent >= 70 ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {attempt.scorePercent}%
                  </p>
                  <p className="text-xs text-slate-600">
                    {attempt.correctCount}/{attempt.totalQuestions} correctas
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="font-display text-lg font-bold text-slate-900">
              ¿Reiniciar todo tu progreso?
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Se eliminarán tus módulos completados, puntaje, insignias e historial de simulacros.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmOpen(false);
                }}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Confirmar reinicio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
