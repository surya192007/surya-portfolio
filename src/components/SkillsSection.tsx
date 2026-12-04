import { BrainCircuit, Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  switch (icon) {
    case 'code':
      return <Code2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
    case 'database':
      return <Database className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />;
  }
}

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  return (
    <section
      className="py-16 md:py-24 border-t border-outline-variant/20"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[12px] leading-[16px] font-medium text-secondary uppercase tracking-wider">
            02 / Capabilities
          </span>
          <h2
            id="skills-heading"
            className="font-display text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-semibold text-on-surface mt-2"
          >
            Technical Skills
          </h2>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="self-start sm:self-auto font-mono text-[12px] text-primary hover:text-secondary underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded px-1 py-1"
          >
            Filtering projects by &ldquo;{selectedSkill}&rdquo; — Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className={`${category.colSpan ?? ''} bg-surface-container rounded-xl p-5 sm:p-6 border border-outline-variant/20 hover:border-secondary/40 hover:-translate-y-0.5 transition-all duration-200 min-w-0`}
          >
            <div className="flex items-center gap-3 mb-4">
              <CategoryIcon icon={category.icon} />
              <h3 className="font-body text-[18px] leading-[26px] font-medium text-on-surface">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const normalizedSkill = skill.includes('Artificial Intelligence') ? 'AI / ML' : skill;
                const isSelected = selectedSkill === normalizedSkill;
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectSkill(isSelected ? null : normalizedSkill)}
                    title={`Highlight projects related to ${normalizedSkill}`}
                    className={`px-3 py-1.5 rounded-full font-mono text-[12px] leading-[16px] tracking-[0.03em] font-medium border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary text-left ${
                      isSelected
                        ? 'bg-primary-container text-on-primary-container border-primary-container'
                        : 'bg-secondary/10 text-secondary border-secondary/20 hover:bg-secondary/20 hover:border-secondary/40'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
