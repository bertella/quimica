import { Suspense, lazy, useEffect, useState } from 'react';
import { HomeView } from './components/HomeView';
import { ModuleShell } from './components/ModuleShell';
import { Navbar } from './components/Navbar';
import { MODULES_META } from './data/curriculum';
import { useProgress } from './hooks/useProgress';
import { AppView, ModuleId } from './types/chemistry';

const TrainingZone = lazy(() =>
  import('./components/TrainingZone').then((m) => ({ default: m.TrainingZone })),
);
const ExamSimulator = lazy(() =>
  import('./components/ExamSimulator').then((m) => ({ default: m.ExamSimulator })),
);
const ProgressView = lazy(() =>
  import('./components/ProgressView').then((m) => ({ default: m.ProgressView })),
);

const Module1Atom = lazy(() =>
  import('./components/modules/Module1Atom').then((m) => ({ default: m.Module1Atom })),
);
const Module2Ions = lazy(() =>
  import('./components/modules/Module2Ions').then((m) => ({ default: m.Module2Ions })),
);
const Module3Isotopes = lazy(() =>
  import('./components/modules/Module3Isotopes').then((m) => ({ default: m.Module3Isotopes })),
);
const Module4MassWeight = lazy(() =>
  import('./components/modules/Module4MassWeight').then((m) => ({ default: m.Module4MassWeight })),
);
const Module5Density = lazy(() =>
  import('./components/modules/Module5Density').then((m) => ({ default: m.Module5Density })),
);
const Module6Substances = lazy(() =>
  import('./components/modules/Module6Substances').then((m) => ({ default: m.Module6Substances })),
);
const ModulePropertiesBonus = lazy(() =>
  import('./components/modules/ModulePropertiesBonus').then((m) => ({
    default: m.ModulePropertiesBonus,
  })),
);

function SectionLoader() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 text-center text-sm text-slate-500">
      Cargando contenido interactivo...
    </div>
  );
}

export default function App() {
  const {
    progress,
    recordActivity,
    markExerciseSolved,
    completeModule,
    recordExamAttempt,
    resetProgress,
  } = useProgress();

  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>(progress.lastModuleId || 'atomo');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, activeModuleId]);

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    if (view === 'module') {
      const meta = MODULES_META.find((m) => m.id === activeModuleId);
      recordActivity('module', activeModuleId, meta?.title ?? 'Módulos');
    } else if (view === 'training') {
      recordActivity('training', undefined, 'Zona de entrenamiento');
    } else if (view === 'exam') {
      recordActivity('exam', undefined, 'Simulacro de examen');
    }
  };

  const handleOpenModule = (id: ModuleId) => {
    setActiveModuleId(id);
    setCurrentView('module');
    const meta = MODULES_META.find((m) => m.id === id);
    recordActivity('module', id, meta?.title ?? 'Módulo');
  };

  const handleContinue = () => {
    if (progress.lastView === 'training' || progress.lastView === 'exam') {
      handleNavigate(progress.lastView);
      return;
    }
    const targetMod = progress.lastModuleId || 'atomo';
    handleOpenModule(targetMod);
  };

  const renderActiveModule = () => {
    switch (activeModuleId) {
      case 'atomo':
        return (
          <Module1Atom
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'iones':
        return (
          <Module2Ions
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'isotopos':
        return (
          <Module3Isotopes
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'masa-peso':
        return (
          <Module4MassWeight
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'densidad':
        return (
          <Module5Density
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'sustancias':
        return (
          <Module6Substances
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      case 'propiedades':
        return (
          <ModulePropertiesBonus
            solvedIds={progress.solvedExerciseIds}
            onSolveExercise={markExerciseSolved}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onContinue={handleContinue}
      />

      <main className="flex-1">
        <Suspense fallback={<SectionLoader />}>
          {currentView === 'home' && (
            <HomeView
              progress={progress}
              onOpenModule={handleOpenModule}
              onNavigate={handleNavigate}
              onContinue={handleContinue}
              onResetProgress={resetProgress}
            />
          )}

          {currentView === 'module' && (
            <ModuleShell
              moduleId={activeModuleId}
              isCompleted={progress.completedModules.includes(activeModuleId)}
              onBackHome={() => handleNavigate('home')}
              onSelectModule={handleOpenModule}
              onCompleteModule={completeModule}
            >
              {renderActiveModule()}
            </ModuleShell>
          )}

          {currentView === 'training' && (
            <TrainingZone
              solvedIds={progress.solvedExerciseIds}
              onSolveExercise={markExerciseSolved}
              onOpenModule={handleOpenModule}
            />
          )}

          {currentView === 'exam' && (
            <ExamSimulator
              onFinishExam={recordExamAttempt}
              onOpenModule={handleOpenModule}
            />
          )}

          {currentView === 'progress' && (
            <ProgressView
              progress={progress}
              onOpenModule={handleOpenModule}
              onResetProgress={resetProgress}
            />
          )}
        </Suspense>
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          Química Quest · Aula virtual interactiva de estudio autónomo
        </div>
      </footer>
    </div>
  );
}
