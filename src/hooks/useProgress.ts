import { useCallback, useEffect, useState } from 'react';
import { AppView, ExamAttemptSummary, ModuleId, ProgressState } from '../types/chemistry';

const STORAGE_KEY = 'quimica_quest_progress_v1';

const DEFAULT_ERRORS: Record<ModuleId, number> = {
  atomo: 0,
  iones: 0,
  isotopos: 0,
  'masa-peso': 0,
  densidad: 0,
  sustancias: 0,
  propiedades: 0,
};

const DEFAULT_STATE: ProgressState = {
  completedModules: [],
  solvedExerciseIds: [],
  points: 0,
  errorsByTopic: { ...DEFAULT_ERRORS },
  attemptsByTopic: { ...DEFAULT_ERRORS },
  lastView: 'home',
  lastModuleId: 'atomo',
  lastActivityLabel: 'Módulo 1: Descubriendo el Átomo',
  lastUpdatedIso: new Date().toISOString(),
  examHistory: [],
};

function loadState(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      errorsByTopic: { ...DEFAULT_ERRORS, ...(parsed.errorsByTopic ?? {}) },
      attemptsByTopic: { ...DEFAULT_ERRORS, ...(parsed.attemptsByTopic ?? {}) },
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      solvedExerciseIds: Array.isArray(parsed.solvedExerciseIds) ? parsed.solvedExerciseIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [progress]);

  const recordActivity = useCallback((view: AppView, moduleId?: ModuleId, label?: string) => {
    setProgress((prev) => ({
      ...prev,
      lastView: view,
      lastModuleId: moduleId ?? prev.lastModuleId,
      lastActivityLabel: label ?? prev.lastActivityLabel,
      lastUpdatedIso: new Date().toISOString(),
    }));
  }, []);

  const markExerciseSolved = useCallback(
    (exerciseId: string, topicId: ModuleId, pointsEarned: number, isCorrect: boolean) => {
      setProgress((prev) => {
        const alreadySolved = prev.solvedExerciseIds.includes(exerciseId);
        const nextSolved = isCorrect && !alreadySolved
          ? [...prev.solvedExerciseIds, exerciseId]
          : prev.solvedExerciseIds;
        const nextPoints = isCorrect && !alreadySolved
          ? prev.points + pointsEarned
          : prev.points;

        return {
          ...prev,
          solvedExerciseIds: nextSolved,
          points: nextPoints,
          attemptsByTopic: {
            ...prev.attemptsByTopic,
            [topicId]: (prev.attemptsByTopic[topicId] ?? 0) + 1,
          },
          errorsByTopic: {
            ...prev.errorsByTopic,
            [topicId]: isCorrect
              ? prev.errorsByTopic[topicId] ?? 0
              : (prev.errorsByTopic[topicId] ?? 0) + 1,
          },
          lastUpdatedIso: new Date().toISOString(),
        };
      });
    },
    [],
  );

  const completeModule = useCallback((moduleId: ModuleId) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedModules.includes(moduleId);
      if (alreadyDone) return prev;
      return {
        ...prev,
        completedModules: [...prev.completedModules, moduleId],
        points: prev.points + 30,
        lastUpdatedIso: new Date().toISOString(),
      };
    });
  }, []);

  const recordExamAttempt = useCallback((summary: ExamAttemptSummary) => {
    setProgress((prev) => {
      const bonus = summary.scorePercent >= 70 ? 50 : 20;
      const nextErrors = { ...prev.errorsByTopic };
      for (const weak of summary.weakTopics) {
        nextErrors[weak] = (nextErrors[weak] ?? 0) + 1;
      }
      return {
        ...prev,
        points: prev.points + bonus,
        errorsByTopic: nextErrors,
        examHistory: [summary, ...prev.examHistory].slice(0, 10),
        lastUpdatedIso: new Date().toISOString(),
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh: ProgressState = {
      ...DEFAULT_STATE,
      errorsByTopic: { ...DEFAULT_ERRORS },
      attemptsByTopic: { ...DEFAULT_ERRORS },
      lastUpdatedIso: new Date().toISOString(),
    };
    setProgress(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    progress,
    recordActivity,
    markExerciseSolved,
    completeModule,
    recordExamAttempt,
    resetProgress,
  };
}
