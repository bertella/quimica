import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ReactNode } from 'react';
import { MODULES_META } from '../data/curriculum';
import { ModuleId } from '../types/chemistry';

interface ModuleShellProps {
  moduleId: ModuleId;
  isCompleted: boolean;
  onBackHome: () => void;
  onSelectModule: (id: ModuleId) => void;
  onCompleteModule: (id: ModuleId) => void;
  children: ReactNode;
}

export function ModuleShell({
  moduleId,
  isCompleted,
  onBackHome,
  onSelectModule,
  onCompleteModule,
  children,
}: ModuleShellProps) {
  const currentIndex = MODULES_META.findIndex((m) => m.id === moduleId);
  const current = MODULES_META[currentIndex] ?? MODULES_META[0];
  const prevModule = currentIndex > 0 ? MODULES_META[currentIndex - 1] : null;
  const nextModule = currentIndex < MODULES_META.length - 1 ? MODULES_META[currentIndex + 1] : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Module Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1" role="tablist" aria-label="Módulos">
          {MODULES_META.map((mod) => {
            const active = mod.id === moduleId;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectModule(mod.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white font-semibold text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mod.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Module Header */}
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            {current.number} · {current.estimatedMinutes} min estimados
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            {current.title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
            {current.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onCompleteModule(moduleId)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'bg-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isCompleted ? 'Módulo completado' : 'Marcar como completado (+30 pts)'}</span>
        </button>
      </div>

      {/* Module Body */}
      <div className="mt-8 space-y-8">{children}</div>

      {/* Footer Module Navigation */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        {prevModule ? (
          <button
            type="button"
            onClick={() => onSelectModule(prevModule.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Anterior: {prevModule.shortTitle}</span>
          </button>
        ) : (
          <div />
        )}

        <div className="flex flex-wrap items-center gap-3">
          {!isCompleted && (
            <button
              type="button"
              onClick={() => onCompleteModule(moduleId)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Completar módulo</span>
            </button>
          )}
          {nextModule && (
            <button
              type="button"
              onClick={() => {
                onCompleteModule(moduleId);
                onSelectModule(nextModule.id);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <span>Siguiente: {nextModule.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
