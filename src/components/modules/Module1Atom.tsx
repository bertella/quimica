import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import { ModuleId } from '../../types/chemistry';

interface Module1AtomProps {
  solvedIds: string[];
  onSolveExercise: (id: string, topicId: ModuleId, points: number, isCorrect: boolean) => void;
}

type ParticleKey = 'proton' | 'neutron' | 'electron' | 'nucleo';

interface ParticleInfo {
  id: ParticleKey;
  name: string;
  charge: string;
  location: string;
  role: string;
  accentClass: string;
}

const PARTICLE_DATA: Record<ParticleKey, ParticleInfo> = {
  proton: {
    id: 'proton',
    name: 'Protón (p⁺)',
    charge: 'Positiva (+1)',
    location: 'En el núcleo (centro del átomo)',
    role: 'Define qué elemento químico es el átomo. ¡Su cantidad nunca cambia al formar iones! Ese número se llama Número Atómico (Z).',
    accentClass: 'text-rose-700 bg-rose-50 border-rose-200',
  },
  neutron: {
    id: 'neutron',
    name: 'Neutrón (n⁰)',
    charge: 'Sin carga eléctrica (neutro, 0)',
    location: 'En el núcleo (junto a los protones)',
    role: 'Aporta masa al núcleo y ayuda a mantener unidos a los protones. Si cambia su cantidad, se forman isótopos. Protones + neutrones = Número Másico (A).',
    accentClass: 'text-slate-700 bg-slate-100 border-slate-300',
  },
  electron: {
    id: 'electron',
    name: 'Electrón (e⁻)',
    charge: 'Negativa (-1)',
    location: 'En la nube electrónica (alrededor del núcleo)',
    role: 'Se mueve muy rápido alrededor del núcleo. Es la única partícula que un átomo puede ganar o perder fácilmente para formar iones.',
    accentClass: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  nucleo: {
    id: 'nucleo',
    name: 'Núcleo atómico',
    charge: 'Positiva (porque contiene protones + y neutrones sin carga)',
    location: 'Justo en el centro del átomo',
    role: 'Es pequeñísimo pero súper denso: concentra casi toda la masa del átomo (como una canica en el centro de un estadio de fútbol).',
    accentClass: 'text-amber-800 bg-amber-50 border-amber-200',
  },
};

export function Module1Atom({ solvedIds, onSolveExercise }: Module1AtomProps) {
  const [selected, setSelected] = useState<ParticleKey>('proton');
  const [tableAnswers, setTableAnswers] = useState({
    pCharge: '',
    pLoc: '',
    nCharge: '',
    nLoc: '',
    eCharge: '',
    eLoc: '',
  });
  const [tableFeedback, setTableFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const [quickChoice, setQuickChoice] = useState<string | null>(null);
  const [quickFeedback, setQuickFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const activeInfo = PARTICLE_DATA[selected];

  const checkTable = () => {
    const ok =
      tableAnswers.pCharge === 'Positiva (+)' &&
      tableAnswers.pLoc === 'Núcleo' &&
      tableAnswers.nCharge === 'Sin carga (0)' &&
      tableAnswers.nLoc === 'Núcleo' &&
      tableAnswers.eCharge === 'Negativa (-)' &&
      tableAnswers.eLoc === 'Nube electrónica';

    onSolveExercise('m1-table', 'atomo', 20, ok);
    if (ok) {
      setTableFeedback({
        ok: true,
        msg: '¡Excelente! Ubicaste perfectamente cada partícula subatómica y su carga eléctrica.',
      });
    } else {
      setTableFeedback({
        ok: false,
        msg: 'Alguna fila tiene un error. Acordate: en el núcleo viven protones (+) y neutrones (0), y en la nube electrónica giran los electrones (-).',
      });
    }
  };

  const checkQuickQuestion = (option: string) => {
    setQuickChoice(option);
    const ok = option === 'Positiva (+)';
    onSolveExercise('m1-nucleo-q', 'atomo', 15, ok);
    setQuickFeedback({
      ok,
      msg: ok
        ? '¡Correcto! Como los neutrones no tienen carga, los 6 protones hacen que el núcleo tenga carga positiva.'
        : 'Pensalo así: en el núcleo solo hay protones (+) y neutrones (0). Entonces el núcleo no puede ser negativo ni neutro.',
    });
  };

  return (
    <div className="space-y-8">
      {/* Concept Summary Cards */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">¿Qué es un átomo?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Es la unidad más pequeña de la materia que conserva las propiedades de un elemento químico. Todo lo que podés tocar está hecho de átomos.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">Analogía del estadio</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Imaginá un estadio de fútbol gigante: el <strong>núcleo</strong> es una canica en el centro de la cancha y la <strong>nube electrónica</strong> son todas las tribunas donde se mueven los electrones.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">Equilibrio eléctrico</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Un átomo es <strong>neutro</strong> cuando tiene igual cantidad de protones (+) y electrones (-). Número atómico (Z) = protones; Número másico (A) = protones + neutrones.
          </p>
        </div>
      </section>

      {/* Interactive Atom Explorer (2-Zone Sandbox) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              Explorador interactivo del átomo (Litio neutro: 3p⁺, 4n⁰, 3e⁻)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Hacé clic sobre el núcleo, un protón, un neutrón o un electrón para ver sus características.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
            {(['proton', 'neutron', 'electron', 'nucleo'] as ParticleKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selected === key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {PARTICLE_DATA[key].name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
          {/* Interactive SVG Canvas (Left Zone) */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-7">
            <svg
              viewBox="0 0 400 320"
              className="h-72 w-full max-w-md select-none"
              role="img"
              aria-label="Diagrama interactivo de un átomo de Litio con núcleo de protones y neutrones y nube electrónica con electrones"
            >
              {/* Electron Cloud */}
              <circle
                cx="200"
                cy="160"
                r="132"
                fill="rgba(14, 165, 233, 0.05)"
                stroke="#bae6fd"
                strokeDasharray="6 6"
                strokeWidth="2"
              />
              <ellipse
                cx="200"
                cy="160"
                rx="125"
                ry="62"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.5"
                transform="rotate(-24 200 160)"
              />
              <ellipse
                cx="200"
                cy="160"
                rx="125"
                ry="62"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.5"
                transform="rotate(28 200 160)"
              />
              <ellipse
                cx="200"
                cy="160"
                rx="78"
                ry="118"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="1.5"
              />

              {/* Nucleus halo */}
              <g
                onClick={() => setSelected('nucleo')}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label="Seleccionar núcleo"
                onKeyDown={(e) => e.key === 'Enter' && setSelected('nucleo')}
              >
                <circle
                  cx="200"
                  cy="160"
                  r="42"
                  fill={selected === 'nucleo' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(226, 232, 240, 0.55)'}
                  stroke={selected === 'nucleo' ? '#d97706' : '#94a3b8'}
                  strokeWidth={selected === 'nucleo' ? '3' : '1.5'}
                />
              </g>

              {/* Neutrons (4) */}
              {[
                { cx: 186, cy: 146 },
                { cx: 214, cy: 148 },
                { cx: 196, cy: 175 },
                { cx: 218, cy: 168 },
              ].map((pos, idx) => (
                <g
                  key={`n-${idx}`}
                  onClick={() => setSelected('neutron')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar neutrón"
                  onKeyDown={(e) => e.key === 'Enter' && setSelected('neutron')}
                >
                  <circle
                    cx={pos.cx}
                    cy={pos.cy}
                    r="12"
                    fill="#64748b"
                    stroke={selected === 'neutron' ? '#0f172a' : '#ffffff'}
                    strokeWidth={selected === 'neutron' ? '2.5' : '1.5'}
                  />
                  <text
                    x={pos.cx}
                    y={pos.cy + 4}
                    textAnchor="middle"
                    className="fill-white text-[11px] font-bold pointer-events-none"
                  >
                    n⁰
                  </text>
                </g>
              ))}

              {/* Protons (3) */}
              {[
                { cx: 200, cy: 158 },
                { cx: 181, cy: 166 },
                { cx: 202, cy: 138 },
              ].map((pos, idx) => (
                <g
                  key={`p-${idx}`}
                  onClick={() => setSelected('proton')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar protón"
                  onKeyDown={(e) => e.key === 'Enter' && setSelected('proton')}
                >
                  <circle
                    cx={pos.cx}
                    cy={pos.cy}
                    r="12"
                    fill="#e11d48"
                    stroke={selected === 'proton' ? '#0f172a' : '#ffffff'}
                    strokeWidth={selected === 'proton' ? '2.5' : '1.5'}
                  />
                  <text
                    x={pos.cx}
                    y={pos.cy + 4}
                    textAnchor="middle"
                    className="fill-white text-[11px] font-bold pointer-events-none"
                  >
                    +
                  </text>
                </g>
              ))}

              {/* Electrons (3) */}
              {[
                { cx: 92, cy: 112 },
                { cx: 312, cy: 132 },
                { cx: 200, cy: 278 },
              ].map((pos, idx) => (
                <g
                  key={`e-${idx}`}
                  onClick={() => setSelected('electron')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="Seleccionar electrón"
                  onKeyDown={(e) => e.key === 'Enter' && setSelected('electron')}
                >
                  <circle
                    cx={pos.cx}
                    cy={pos.cy}
                    r="13"
                    fill="#0284c7"
                    stroke={selected === 'electron' ? '#0f172a' : '#ffffff'}
                    strokeWidth={selected === 'electron' ? '2.5' : '2'}
                  />
                  <text
                    x={pos.cx}
                    y={pos.cy + 4}
                    textAnchor="middle"
                    className="fill-white text-[12px] font-bold pointer-events-none"
                  >
                    e⁻
                  </text>
                </g>
              ))}

              {/* Labels */}
              <text x="200" y="24" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold">
                Nube electrónica (espacio donde giran los electrones)
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-rose-600" />
                3 Protones (+3)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-slate-500" />
                4 Neutrones (0)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-full bg-sky-600" />
                3 Electrones (-3)
              </span>
            </div>
          </div>

          {/* Inspector Card (Right Zone) */}
          <div className="lg:col-span-5">
            <div className={`rounded-xl border p-5 ${activeInfo.accentClass}`}>
              <p className="text-xs font-semibold opacity-80">Elemento seleccionado</p>
              <h3 className="mt-1 font-display text-2xl font-bold">{activeInfo.name}</h3>

              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-xs font-semibold opacity-75">Carga eléctrica</dt>
                  <dd className="mt-0.5 font-semibold">{activeInfo.charge}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold opacity-75">Ubicación</dt>
                  <dd className="mt-0.5 font-medium">{activeInfo.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold opacity-75">Función o característica</dt>
                  <dd className="mt-0.5 leading-relaxed">{activeInfo.role}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">Balance del ejemplo (Litio):</p>
              <p className="mt-1 font-mono tabular-nums">
                +3 (protones) + (-3) (electrones) = 0 → Átomo neutro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table of the 3 Particles */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Comparación visual de las tres partículas
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Partícula</th>
                <th className="py-3 px-4">Carga eléctrica</th>
                <th className="py-3 px-4">Ubicación</th>
                <th className="py-3 pl-4">¿Se mueve o sale en iones?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-rose-700">Protón (p⁺)</td>
                <td className="py-3.5 px-4 font-mono">Positiva (+1)</td>
                <td className="py-3.5 px-4">Núcleo</td>
                <td className="py-3.5 pl-4 text-slate-600">Fijo en el núcleo (define el elemento)</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-slate-700">Neutrón (n⁰)</td>
                <td className="py-3.5 px-4 font-mono">Sin carga (0)</td>
                <td className="py-3.5 px-4">Núcleo</td>
                <td className="py-3.5 pl-4 text-slate-600">Fijo en el núcleo (varía en isótopos)</td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-sky-700">Electrón (e⁻)</td>
                <td className="py-3.5 px-4 font-mono">Negativa (-1)</td>
                <td className="py-3.5 px-4">Nube electrónica</td>
                <td className="py-3.5 pl-4 text-slate-600">Sí: se gana o se pierde al formar iones</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Practice Exercises */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Exercise 1: Quick comprehension */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 1 · Carga del núcleo
            </h3>
            {solvedIds.includes('m1-nucleo-q') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-700">
            Si un átomo tiene 6 protones en el núcleo, ¿de qué signo es la carga eléctrica del núcleo en sí?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Positiva (+)', 'Negativa (-)', 'Neutra (0)'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => checkQuickQuestion(opt)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                  quickChoice === opt
                    ? 'border-sky-600 bg-sky-50 text-sky-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {quickFeedback && (
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                quickFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {quickFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              )}
              <p>{quickFeedback.msg}</p>
            </div>
          )}
        </div>

        {/* Exercise 2: Complete the table from Resumen */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Actividad 2 · Completá la tabla
            </h3>
            {solvedIds.includes('m1-table') && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" /> Resuelto
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Elegí la carga y ubicación correcta de cada partícula:
          </p>

          <div className="mt-4 space-y-3 text-sm">
            {[
              { label: 'Protón', chargeKey: 'pCharge' as const, locKey: 'pLoc' as const },
              { label: 'Neutrón', chargeKey: 'nCharge' as const, locKey: 'nLoc' as const },
              { label: 'Electrón', chargeKey: 'eCharge' as const, locKey: 'eLoc' as const },
            ].map((row) => (
              <div key={row.label} className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
                <span className="font-semibold text-slate-800">{row.label}</span>
                <select
                  value={tableAnswers[row.chargeKey]}
                  onChange={(e) =>
                    setTableAnswers((prev) => ({ ...prev, [row.chargeKey]: e.target.value }))
                  }
                  aria-label={`Carga de ${row.label}`}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="">Elegir carga...</option>
                  <option value="Positiva (+)">Positiva (+)</option>
                  <option value="Sin carga (0)">Sin carga (0)</option>
                  <option value="Negativa (-)">Negativa (-)</option>
                </select>
                <select
                  value={tableAnswers[row.locKey]}
                  onChange={(e) =>
                    setTableAnswers((prev) => ({ ...prev, [row.locKey]: e.target.value }))
                  }
                  aria-label={`Ubicación de ${row.label}`}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
                >
                  <option value="">Elegir ubicación...</option>
                  <option value="Núcleo">Núcleo</option>
                  <option value="Nube electrónica">Nube electrónica</option>
                </select>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={checkTable}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Comprobar tabla
          </button>

          {tableFeedback && (
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                tableFeedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-rose-200 bg-rose-50 text-rose-900'
              }`}
            >
              {tableFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              )}
              <p>{tableFeedback.msg}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
