import { Code2, Layout, Palette, Database, Cpu, GitBranch } from 'lucide-react';
import { SKILLS_LIST, type SkillItem } from '../data/portfolioData';

function SkillIcon({ name }: { name: SkillItem['iconName'] }) {
  const iconClass = 'h-5 w-5 text-violet-300';
  switch (name) {
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'layout':
      return <Layout className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={iconClass} aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Core Capabilities</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Foundational languages, web technologies, database design, and version control tools used across academic and personal projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS_LIST.map((skill) => (
            <article
              key={skill.id}
              className="surface-card-interactive rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10">
                    <SkillIcon name={skill.iconName} />
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {skill.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {skill.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                {skill.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
