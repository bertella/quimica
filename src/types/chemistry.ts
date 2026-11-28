export type ModuleId =
  | 'atomo'
  | 'iones'
  | 'isotopos'
  | 'masa-peso'
  | 'densidad'
  | 'sustancias'
  | 'propiedades';

export type AppView =
  | 'home'
  | 'module'
  | 'training'
  | 'exam'
  | 'progress';

export interface ModuleMeta {
  id: ModuleId;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badgeTitle: string;
  badgeDescription: string;
  isComplementary?: boolean;
  estimatedMinutes: number;
  topics: string[];
}

export type TrainingQuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'fill-blank'
  | 'matching'
  | 'numeric';

export interface TrainingQuestion {
  id: string;
  topicId: ModuleId;
  topicLabel: string;
  type: TrainingQuestionType;
  prompt: string;
  context?: string;
  options?: string[];
  correctAnswer: string;
  acceptedNumeric?: {
    value: number;
    tolerance: number;
    unit: string;
  };
  matchingPairs?: { left: string; right: string }[];
  explanationCorrect: string;
  explanationError: string;
  points: number;
}

export interface ExamQuestion {
  id: string;
  topicId: ModuleId;
  topicLabel: string;
  category:
    | 'Teoría'
    | 'Razonamiento'
    | 'Cálculo de densidad'
    | 'Cálculo de peso'
    | 'Clasificación'
    | 'Interpretación';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamAttemptSummary {
  dateIso: string;
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  weakTopics: ModuleId[];
  strongTopics: ModuleId[];
}

export interface ProgressState {
  completedModules: ModuleId[];
  solvedExerciseIds: string[];
  points: number;
  errorsByTopic: Record<ModuleId, number>;
  attemptsByTopic: Record<ModuleId, number>;
  lastView: AppView;
  lastModuleId: ModuleId;
  lastActivityLabel: string;
  lastUpdatedIso: string;
  examHistory: ExamAttemptSummary[];
}
