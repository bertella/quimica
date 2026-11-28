import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { EXAM_QUESTIONS, MODULES_META } from '../data/curriculum';
import { ExamAttemptSummary, ModuleId } from '../types/chemistry';

interface ExamSimulatorProps {
  onFinishExam: (summary: ExamAttemptSummary) => void;
  onOpenModule: (id: ModuleId) => void;
}

export function ExamSimulator({ onFinishExam, onOpenModule }: ExamSimulatorProps) {
  const [phase, setPhase] = useState<'intro' | 'running' | 'results'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedSummary, setSubmittedSummary] = useState<ExamAttemptSummary | null>(null);

  const total = EXAM_QUESTIONS.length;
  const currentQ = EXAM_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;

  const startExam = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmittedSummary(null);
    setPhase('running');
  };

  const handleSubmit = () => {
    let correctCount = 0;
    const topicTotals: Record<string, { ok: number; total: number }> = {};

    for (const q of EXAM_QUESTIONS) {
      if (!topicTotals[q.topicId]) {
        topicTotals[q.topicId] = { ok: 0, total: 0 };
      }
      topicTotals[q.topicId].total += 1;

      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
        topicTotals[q.topicId].ok += 1;
      }
    }

    const scorePercent = Math.round((correctCount / total) * 100);
    const strongTopics: ModuleId[] = [];
    const weakTopics: ModuleId[] = [];

    for (const [tid, stats] of Object.entries(topicTotals)) {
      if (stats.ok === stats.total) {
        strongTopics.push(tid as ModuleId);
      } else {
        weakTopics.push(tid as ModuleId);
      }
    }

    const summary: ExamAttemptSummary = {
      dateIso: new Date().toISOString(),
      scorePercent,
      correctCount,
      totalQuestions: total,
      weakTopics,
      strongTopics,
    };

    setSubmittedSummary(summary);
    onFinishExam(summary);
    setPhase('results');
  };

  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <ClipboardCheck className="h-4 w-4" />
            <span>Simulacro completo · {total} preguntas</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            ¡DESAFÍO FINAL: EXAMEN DE QUÍMICA!
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Este simulacro reproduce una evaluación real de secundaria sobre todos los temas del examen: átomo, iones, isótopos, masa y peso, densidad, sustancias y propiedades de la materia.
          </p>

          <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 sm:grid-cols-2">
            <div>· Una pregunta por vez</div>
            <div>· Podés revisar todas tus respuestas antes de entregar</div>
            <div>· Sin pistas ni soluciones durante el examen</div>
            <div>· Diagnóstico final con temas dominados y a repasar</div>
          </div>

          <button
            type="button"
            onClick={startExam}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <span>Comenzar simulacro</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'results' && submittedSummary) {
    const passed = submittedSummary.scorePercent >= 70;
    const incorrectCount = submittedSummary.totalQuestions - submittedSummary.correctCount;

    const recommendation =
      submittedSummary.scorePercent >= 85
        ? '¡Estás súper bien preparado para el examen! Repasá rápido los detalles que fallaste si hubo alguno y descansá tranquilo.'
        : submittedSummary.scorePercent >= 70
          ? '¡Aprobaste el simulacro! Dedicale 10 minutos a revisar los temas marcados para reforzar y llegás al 10.'
          : 'Vas por buen camino, pero conviene repasar los módulos marcados antes de rendir. Enfocate primero en las fórmulas y definiciones clave.';

    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8">
        {/* Score Summary Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <p className="text-xs font-semibold text-sky-700">Resultado del simulacro</p>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {passed ? '¡Excelente desempeño!' : '¡Seguí practicando, podés lograrlo!'}
              </h1>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-500">Calificación</span>
              <p
                className={`font-mono text-4xl font-bold tabular-nums ${
                  passed ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {submittedSummary.scorePercent}%
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Respuestas correctas</p>
              <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                {submittedSummary.correctCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Respuestas incorrectas</p>
              <p className="mt-1 font-mono text-2xl font-bold text-rose-700 tabular-nums">
                {incorrectCount}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Puntaje obtenido</p>
              <p className="mt-1 font-mono text-2xl font-bold text-sky-700 tabular-nums">
                +{passed ? 50 : 20} pts
              </p>
            </div>
          </div>

          {/* Strong vs Weak Topics */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                <Award className="h-4 w-4 text-emerald-600" />
                <span>Temas dominados</span>
              </div>
              {submittedSummary.strongTopics.length > 0 ? (
                <ul className="mt-2 space-y-1 text-sm text-emerald-900">
                  {submittedSummary.strongTopics.map((tid) => {
                    const meta = MODULES_META.find((m) => m.id === tid);
                    return <li key={tid}>· {meta?.shortTitle ?? tid}</li>;
                  })}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-emerald-800">
                  Seguí practicando para dominar por completo un módulo.
                </p>
              )}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <p className="text-sm font-bold text-amber-950">Temas que necesitan refuerzo</p>
              {submittedSummary.weakTopics.length > 0 ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {submittedSummary.weakTopics.map((tid) => {
                    const meta = MODULES_META.find((m) => m.id === tid);
                    return (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => onOpenModule(tid)}
                        className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                      >
                        Repasar {meta?.shortTitle ?? tid} →
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-2 text-sm text-amber-900">
                  ¡Ninguno! Respondiste correctamente todas las áreas.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Recomendación de estudio:</p>
            <p className="mt-1">{recommendation}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startExam}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Rendir otro simulacro</span>
            </button>
          </div>
        </section>

        {/* Detailed Question-by-Question Review */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Revisión detallada de tus respuestas
          </h2>
          <div className="mt-5 space-y-4">
            {EXAM_QUESTIONS.map((q, idx) => {
              const userPick = answers[q.id];
              const isOk = userPick === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    isOk ? 'border-emerald-200 bg-emerald-50/30' : 'border-rose-200 bg-rose-50/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">
                      {idx + 1}. {q.prompt}
                    </p>
                    {isOk ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    Tu respuesta:{' '}
                    <span className="font-semibold text-slate-900">
                      {userPick !== undefined ? q.options[userPick] : 'Sin responder'}
                    </span>
                  </p>
                  {!isOk && (
                    <p className="mt-1 text-xs text-emerald-800">
                      Respuesta correcta:{' '}
                      <span className="font-semibold">{q.options[q.correctIndex]}</span>
                    </p>
                  )}
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // Running Phase (1 question at a time + review map)
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700">
            Simulacro de examen · Sin soluciones hasta finalizar
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">
            Pregunta {currentIndex + 1} de {total}
          </h1>
        </div>
        <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
          Respondidas: {answeredCount} / {total}
        </span>
      </div>

      {/* Question Navigator Grid */}
      <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Mapa de preguntas">
        {EXAM_QUESTIONS.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[q.id] !== undefined;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-8 w-8 rounded-lg font-mono text-xs font-semibold transition-colors tabular-nums ${
                isCurrent
                  ? 'bg-sky-600 text-white'
                  : isAnswered
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Current Question Card */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-sky-700">{currentQ.topicLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{currentQ.category}</span>
        </div>

        <h2 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
          {currentQ.prompt}
        </h2>

        <div className="mt-6 space-y-2.5">
          {currentQ.options.map((opt, optIdx) => {
            const selected = answers[currentQ.id] === optIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }))}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  selected
                    ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                    selected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {String.fromCharCode(65 + optIdx)}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Anterior</span>
          </button>

          <div className="flex flex-wrap gap-3">
            {currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(total - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
              >
                <span>Siguiente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Finalizar y corregir examen</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
