import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Dumbbell,
  RotateCcw,
  Target,
} from 'lucide-react';
import { useState } from 'react';
import { MODULES_META } from '../data/curriculum';
import { AppView, ModuleId, ProgressState } from '../types/chemistry';

interface HomeViewProps {
  progress: ProgressState;
  onOpenModule: (id: ModuleId) => void;
  onNavigate: (view: AppView) => void;
  onContinue: () => void;
  onResetProgress: () => void;
}

export function HomeView({
  progress,
  onOpenModule,
  onNavigate,
  onContinue,
  onResetProgress,
}: HomeViewProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const coreModules = MODULES_META.filter((m) => !m.isComplementary);
  const bonusModule = MODULES_META.find((m) => m.isComplementary);

  const completedCoreCount = coreModules.filter((m) =>
    progress.completedModules.includes(m.id),
  ).length;

  const totalCore = coreModules.length;
  const overallPercent = Math.round((completedCoreCount / totalCore) * 100);

  const totalSolved = progress.solvedExerciseIds.length;
  const lastModuleMeta = MODULES_META.find((m) => m.id === progress.lastModuleId) ?? coreModules[0];

  const motivationalMessage =
    overallPercent === 100
      ? '¡Completaste todos los módulos principales! Estás listo para el simulacro final.'
      : overallPercent >= 50
        ? '¡Excelente ritmo! Ya superaste la mitad del camino hacia tu examen.'
        : totalSolved > 0
          ? '¡Buen comienzo! Seguí paso a paso con cada módulo interactivo.'
          : 'Empezá por el Módulo 1 o retomá el tema que quieras repasar.';

  const weakTopics = Object.entries(progress.errorsByTopic)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-sky-700">
              Aula virtual de Química · Nivel secundario
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              ¡Bienvenido a Química Quest!
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Aprendé Química, superá desafíos y preparate para tu examen.
            </p>
            <p className="mt-2 text-sm text-slate-500">{motivationalMessage}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0"
              >
                <span>Continuar estudiando</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('training')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Dumbbell className="h-4 w-4 text-sky-600" />
                <span>Zona de entrenamiento</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <ClipboardCheck className="h-4 w-4 text-emerald-600" />
                <span>Simulacro de examen</span>
              </button>
            </div>
          </div>

          {/* Visual Progress Card */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-slate-700">Progreso general</span>
              <span className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {overallPercent}%
              </span>
            </div>

            <div
              className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuenow={overallPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progreso general del curso"
            >
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Última actividad: <span className="font-semibold text-slate-800">{lastModuleMeta.shortTitle}</span>
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4">
              <div>
                <p className="text-xs text-slate-500">Módulos completados</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {completedCoreCount} / {totalCore}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Módulos disponibles</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {MODULES_META.length} temas
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Ejercicios resueltos</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {totalSolved}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Puntaje acumulado</p>
                <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums">
                  {progress.points} pts
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Grid */}
      <section className="mt-10" aria-labelledby="modules-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="modules-heading" className="font-display text-2xl font-bold text-slate-900">
              Módulos de estudio
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Temas principales del examen con explicaciones claras, simuladores y ejercicios guiados.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {completedCoreCount} de {totalCore} completados
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreModules.map((mod) => {
            const isCompleted = progress.completedModules.includes(mod.id);
            const isLast = progress.lastModuleId === mod.id;

            return (
              <article
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-sky-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">{mod.number}</span>
                    <span>
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Completado
                        </span>
                      ) : isLast ? (
                        <span className="font-medium text-amber-700">En curso</span>
                      ) : (
                        <span>{mod.estimatedMinutes} min</span>
                      )}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{mod.subtitle}</p>

                  <ul className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-xs text-slate-600">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="truncate">
                        · {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModule(mod.id)}
                  className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isCompleted
                      ? 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      : 'bg-slate-900 text-white hover:bg-sky-700'
                  }`}
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{isCompleted ? 'Repasar módulo' : 'Estudiar módulo'}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Complementary Properties Review + Quick Challenges */}
      <section className="mt-8 grid gap-4 lg:grid-cols-12">
        {bonusModule && (
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-amber-700">Apartado complementario</span>
                <span aria-hidden="true">·</span>
                <span>Apunte de clase</span>
                {progress.completedModules.includes(bonusModule.id) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-emerald-700">Completado</span>
                  </>
                )}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                {bonusModule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {bonusModule.subtitle} Incluye el ejercicio de clasificación de la profesora (metal cortado, fogatas, temperatura y calor).
              </p>
            </div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => onOpenModule(bonusModule.id)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                <span>Abrir repaso complementario</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-emerald-700">Evaluación y práctica</span>
              <span aria-hidden="true">·</span>
              <span>Autoevaluación inmediata</span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
              ¿Listo para ponerte a prueba?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Practicá con ejercicios aleatorios de todos los temas o rendí el simulacro de 14 preguntas para detectar qué necesitás reforzar.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('training')}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <Target className="h-4 w-4" />
              <span>¡Poné a prueba tus conocimientos!</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exam')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              <ClipboardCheck className="h-4 w-4 text-emerald-600" />
              <span>Desafío Final (Examen)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Badges & Errors Summary */}
      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Insignias y temas a reforzar
            </h2>
            <p className="text-xs text-slate-500">
              Completá cada módulo para desbloquear su insignia.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-rose-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reiniciar progreso</span>
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES_META.map((mod) => {
            const unlocked = progress.completedModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                className={`flex items-start gap-3 rounded-lg border p-3.5 ${
                  unlocked
                    ? 'border-emerald-200 bg-emerald-50/60'
                    : 'border-slate-200 bg-slate-50/70 opacity-75'
                }`}
              >
                <Award
                  className={`mt-0.5 h-5 w-5 shrink-0 ${
                    unlocked ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{mod.badgeTitle}</p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {unlocked ? 'Desbloqueada' : `Completá ${mod.shortTitle}`}
                  </p>
                </div>
              </div>
            );
          })}

          <div
            className={`flex items-start gap-3 rounded-lg border p-3.5 ${
              progress.examHistory.some((e) => e.scorePercent >= 70)
                ? 'border-amber-200 bg-amber-50/60'
                : 'border-slate-200 bg-slate-50/70 opacity-75'
            }`}
          >
            <Award
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                progress.examHistory.some((e) => e.scorePercent >= 70)
                  ? 'text-amber-600'
                  : 'text-slate-400'
              }`}
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Examen Superado</p>
              <p className="mt-0.5 text-xs text-slate-600">
                {progress.examHistory.some((e) => e.scorePercent >= 70)
                  ? 'Aprobaste el simulacro final'
                  : 'Obtené ≥ 70% en el simulacro'}
              </p>
            </div>
          </div>
        </div>

        {weakTopics.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <p className="text-xs font-semibold text-slate-700">
              Temas donde conviene hacer un repaso rápido:
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              {weakTopics.map(([topicId, count]) => {
                const meta = MODULES_META.find((m) => m.id === topicId);
                if (!meta) return null;
                return (
                  <button
                    key={topicId}
                    type="button"
                    onClick={() => onOpenModule(meta.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100"
                  >
                    <span>{meta.shortTitle}</span>
                    <span className="font-mono text-amber-700 tabular-nums">({count} errores)</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 id="reset-dialog-title" className="font-display text-lg font-bold text-slate-900">
              ¿Reiniciar todo tu progreso?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Se borrarán tus módulos completados, el puntaje acumulado, las insignias y el historial de exámenes guardados en este navegador. Esta acción no se puede deshacer.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setShowResetConfirm(false);
                }}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Sí, reiniciar datos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
