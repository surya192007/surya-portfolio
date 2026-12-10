import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Plus, Trash2, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useModalAccessibility } from '../hooks/useModalAccessibility';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function WattWiseDemo() {
  const [threshold, setThreshold] = useState(4.2);
  const readings = [
    { hour: '08:00', kwh: 2.1 },
    { hour: '10:00', kwh: 2.8 },
    { hour: '12:00', kwh: 3.4 },
    { hour: '14:00', kwh: 5.1 },
    { hour: '16:00', kwh: 3.0 },
    { hour: '18:00', kwh: 4.6 },
    { hour: '20:00', kwh: 3.5 },
  ];

  const anomalies = readings.filter((r) => r.kwh > threshold);

  return (
    <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/30 p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[12px] text-secondary">Interactive Load Anomaly Simulator</p>
          <p className="font-body text-[13px] text-on-surface-variant">
            Adjust the baseline threshold to inspect flagged spikes.
          </p>
        </div>
        <label className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-on-surface tabular-nums">
          <span>Threshold: {threshold.toFixed(1)} kWh</span>
          <input
            type="range"
            min="2.5"
            max="5.5"
            step="0.1"
            value={threshold}
            aria-label="Anomaly detection threshold in kWh"
            aria-valuetext={`${threshold.toFixed(1)} kWh`}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="accent-primary-container cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
          />
        </label>
      </div>

      <div
        className="grid grid-cols-7 gap-1 sm:gap-2 items-end h-28 pt-2"
        role="img"
        aria-label={`Hourly load readings chart with ${anomalies.length} anomaly spikes above ${threshold.toFixed(1)} kWh`}
      >
        {readings.map((item) => {
          const isAnomaly = item.kwh > threshold;
          const heightPct = Math.round((item.kwh / 6.0) * 100);
          return (
            <div key={item.hour} className="flex flex-col items-center gap-1.5 h-full justify-end min-w-0">
              <span
                className={`font-mono text-[9px] sm:text-[10px] tabular-nums ${
                  isAnomaly ? 'text-tertiary' : 'text-on-surface-variant'
                }`}
              >
                {item.kwh.toFixed(1)}
              </span>
              <div
                style={{ height: `${heightPct}%` }}
                className={`w-full rounded-t transition-colors duration-150 ${
                  isAnomaly ? 'bg-tertiary' : 'bg-primary-container/80'
                }`}
              />
              <span className="font-mono text-[9px] sm:text-[10px] text-outline tabular-nums truncate max-w-full">
                {item.hour}
              </span>
            </div>
          );
        })}
      </div>

      <p className="font-mono text-[12px] text-on-surface-variant tabular-nums" role="status" aria-live="polite">
        {anomalies.length === 0
          ? 'No load anomalies detected above current threshold.'
          : `${anomalies.length} anomaly spike(s) flagged at ${anomalies.map((a) => a.hour).join(', ')}.`}
      </p>
    </div>
  );
}

function TaskDashboardDemo() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design MySQL schema', stage: 'Done' as const },
    { id: 2, title: 'Build sprint board UI', stage: 'In Progress' as const },
    { id: 3, title: 'Add assignee filters', stage: 'To Do' as const },
  ]);

  const stages: Array<'To Do' | 'In Progress' | 'Done'> = ['To Do', 'In Progress', 'Done'];

  const cycleStage = (id: number) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const nextIndex = (stages.indexOf(task.stage) + 1) % stages.length;
        return { ...task, stage: stages[nextIndex] };
      })
    );
  };

  return (
    <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/30 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[12px] text-secondary">Interactive Sprint Board Preview</p>
        <span className="font-mono text-[11px] text-on-surface-variant">Click a task to advance stage</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {stages.map((stage) => (
          <div key={stage} className="bg-surface-container-low rounded-lg p-3 border border-outline-variant/20 space-y-2">
            <p className="font-mono text-[11px] text-on-surface-variant">{stage}</p>
            {tasks
              .filter((t) => t.stage === stage)
              .map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => cycleStage(t.id)}
                  aria-label={`${t.title} (${stage}). Click to move to next stage.`}
                  className="w-full text-left p-2.5 rounded-md bg-surface-container border border-outline-variant/30 hover:border-secondary/50 text-[13px] text-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  {t.title}
                </button>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function TodoWebAppDemo() {
  const [items, setItems] = useState([
    { id: 1, text: 'Review DSA recursion notes', done: true },
    { id: 2, text: 'Push WattWise README updates', done: false },
  ]);
  const [draft, setDraft] = useState('');

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }]);
    setDraft('');
  };

  return (
    <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/30 p-4 space-y-3">
      <p className="font-mono text-[12px] text-secondary">Interactive To-do Preview</p>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          aria-label="New task title"
          placeholder="Add a quick task..."
          className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/40 text-[13px] text-on-surface placeholder-outline focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container"
        />
        <button
          type="button"
          onClick={addItem}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-primary-container text-on-primary-container font-mono text-[12px] font-medium cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-surface-container border border-outline-variant/20"
          >
            <button
              type="button"
              aria-pressed={item.done}
              onClick={() =>
                setItems((prev) =>
                  prev.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i))
                )
              }
              className="flex items-center gap-2.5 text-left flex-1 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded py-0.5"
            >
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                  item.done
                    ? 'bg-primary-container border-primary-container text-on-primary-container'
                    : 'border-outline-variant'
                }`}
                aria-hidden="true"
              >
                {item.done && <Check className="w-3 h-3" />}
              </span>
              <span className={`text-[13px] truncate ${item.done ? 'line-through text-on-surface-variant' : 'text-on-surface'}`}>
                {item.text}
              </span>
            </button>
            <button
              type="button"
              aria-label={`Remove ${item.text}`}
              onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
              className="text-on-surface-variant hover:text-error p-1.5 cursor-pointer shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalAccessibility(Boolean(project), dialogRef, onClose);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-container rounded-xl border border-outline-variant/40 p-5 sm:p-6 md:p-8 space-y-6 focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {(project.role ?? project.category) && (
              <span className="font-mono text-[12px] text-secondary">{project.role ?? project.category}</span>
            )}
            <h3 id="project-modal-title" className="font-display text-[22px] sm:text-[24px] leading-[32px] font-semibold text-on-surface mt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-[15px] leading-[24px] text-on-surface-variant">
          {project.fullDescription}
        </p>

        {project.architecture && (
          <div className="space-y-2">
            <p className="font-mono text-[12px] text-on-surface-variant">Architecture</p>
            <p className="font-body text-[14px] text-on-surface">{project.architecture}</p>
          </div>
        )}

        <div className="space-y-2">
          <p className="font-mono text-[12px] text-on-surface-variant">Key Highlights</p>
          <ul className="space-y-1.5">
            {project.highlights.map((item) => (
              <li key={item} className="font-body text-[14px] text-on-surface-variant flex items-start gap-2">
                <span className="text-secondary mt-1" aria-hidden="true">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.id === 'wattwise' && <WattWiseDemo />}
        {project.id === 'team-task-dashboard' && <TaskDashboardDemo />}
        {project.id === 'todo-web-app' && <TodoWebAppDemo />}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline-variant/20">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-mono text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-primary-container text-on-primary-container font-mono text-[13px] font-medium hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <span>Open GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
