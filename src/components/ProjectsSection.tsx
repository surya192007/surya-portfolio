import { ArrowUpRight, CheckCircle2, Github, LayoutGrid, Volume2, Zap } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

function ProjectIcon({ icon }: { icon: ProjectItem['icon'] }) {
  switch (icon) {
    case 'zap':
      return <Zap className="w-5 h-5" aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className="w-5 h-5" aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className="w-5 h-5" aria-hidden="true" />;
    case 'volume':
      return <Volume2 className="w-5 h-5" aria-hidden="true" />;
  }
}

export function ProjectsSection({
  selectedSkill,
  onClearSkill,
  onOpenProject,
}: ProjectsSectionProps) {
  const isMatch = (project: ProjectItem) => {
    if (!selectedSkill) return true;
    const normalized = selectedSkill.toLowerCase();
    return project.tags.some((tag) => tag.toLowerCase() === normalized);
  };

  const matchedCount = selectedSkill ? PROJECTS.filter(isMatch).length : PROJECTS.length;

  return (
    <section
      className="py-16 md:py-24 border-t border-outline-variant/20"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[12px] leading-[16px] font-medium text-secondary uppercase tracking-wider">
            03 / Selected Work
          </span>
          <h2
            id="projects-heading"
            className="font-display text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-semibold text-on-surface mt-2"
          >
            Projects
          </h2>
        </div>

        {selectedSkill && (
          <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-on-surface-variant" role="status" aria-live="polite">
            <span>
              {matchedCount > 0 ? (
                <>
                  Highlighting {matchedCount} project{matchedCount === 1 ? '' : 's'} using{' '}
                  <strong className="text-primary">{selectedSkill}</strong>
                </>
              ) : (
                <>
                  No featured projects tagged with{' '}
                  <strong className="text-primary">{selectedSkill}</strong>
                </>
              )}
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="text-secondary hover:text-primary underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1 py-0.5"
            >
              Show all
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => {
          const matched = isMatch(project);
          return (
            <article
              key={project.id}
              className={`group bg-surface-container rounded-xl p-5 sm:p-6 border transition-all duration-200 flex flex-col justify-between min-w-0 ${
                matched
                  ? 'border-outline-variant/20 hover:border-secondary/40 hover:-translate-y-0.5 opacity-100'
                  : 'border-outline-variant/10 opacity-45 hover:opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-secondary/10 text-secondary border border-secondary/20">
                    <ProjectIcon icon={project.icon} />
                  </div>
                  <div className="flex items-center gap-2">
                    {project.status && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-mono text-[11px] leading-[16px] tracking-[0.04em] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                        <span>{project.status}</span>
                      </span>
                    )}
                    <a
                      aria-label={`${project.title} GitHub repository`}
                      className="p-2 rounded-lg text-on-surface-variant hover:text-primary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      href={project.githubUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Github className="w-5 h-5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {project.category && (
                  <p className="font-mono text-[11px] leading-[16px] tracking-[0.03em] text-primary mb-1">
                    {project.category}
                  </p>
                )}

                <h3 className="font-display text-[20px] leading-[28px] tracking-[-0.01em] font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors duration-200">
                  {project.title}
                </h3>

                <p className={`font-body text-[14px] leading-[22px] text-on-surface-variant ${project.showFeaturesOnCard ? 'mb-4' : 'mb-6'}`}>
                  {project.shortDescription}
                </p>

                {project.showFeaturesOnCard && project.highlights.length > 0 && (
                  <div className="mb-6 pt-3 border-t border-outline-variant/20">
                    <p className="font-mono text-[11px] leading-[16px] tracking-[0.04em] uppercase text-secondary mb-2">
                      Key Features
                    </p>
                    <ul className="space-y-1.5">
                      {project.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="font-body text-[13px] leading-[20px] text-on-surface-variant flex items-start gap-2"
                        >
                          <span className="text-secondary mt-0.5 shrink-0" aria-hidden="true">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                {project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 font-mono text-[11px] leading-[16px] tracking-[0.04em] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-primary hover:text-secondary transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1 py-1"
                    href={project.githubUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </a>

                  {project.hasInteractiveDemo !== false && (
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium text-on-surface-variant hover:text-primary transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1.5 py-1"
                    >
                      Interactive Demo
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
