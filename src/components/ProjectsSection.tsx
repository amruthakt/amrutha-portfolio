import { useState } from 'react';
import { Github, Check, FolderGit2, ExternalLink } from 'lucide-react';
import { PROJECTS_LIST, type ProjectItem } from '../data/portfolioData';

function ProjectCard({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="surface-card-interactive rounded-2xl overflow-hidden flex flex-col">
      {/* 16:9 Project Visual Preview */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#0B1120]">
        {!imgFailed ? (
          <img
            src={project.imageSrc}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131D3B] to-[#1E1B4B] p-6 text-center">
            <FolderGit2 className="h-9 w-9 text-violet-300" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-white">
              {project.title}
            </p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1122]/85 via-transparent to-transparent"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-xs font-medium text-violet-300">{project.category}</p>

        <h3 className="mt-2 font-display text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.description}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Key Features
          </h4>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-slate-200"
              >
                <Check
                  className="h-4 w-4 shrink-0 mt-0.5 text-violet-400"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer row with unboxed tech summary & GitHub CTA */}
        <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            {project.techFocus.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={
              project.isPlaceholderUrl
                ? 'Placeholder GitHub link pointing to Amrutha K.T GitHub profile until dedicated repository URL is published'
                : 'View source code on GitHub'
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-violet-400/35 bg-violet-500/10 px-4 py-2.5 text-sm font-semibold text-violet-100 transition-colors duration-150 hover:border-violet-400/70 hover:bg-violet-500/20 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Selected Work</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Practical web applications focused on clean organization, intuitive navigation, and reliable record management.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 items-stretch">
          {PROJECTS_LIST.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
