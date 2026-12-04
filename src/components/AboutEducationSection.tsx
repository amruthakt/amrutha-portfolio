import { GraduationCap, BookOpen } from 'lucide-react';
import { ABOUT_PARAGRAPHS, EDUCATION_LIST } from '../data/portfolioData';

export default function AboutEducationSection() {
  return (
    <>
      {/* About Me Section */}
      <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-violet-300">Background</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                About Me
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-slate-300 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
                <span>Web Development</span>
                <span aria-hidden="true">·</span>
                <span>Programming</span>
                <span aria-hidden="true">·</span>
                <span>Problem-Solving</span>
                <span aria-hidden="true">·</span>
                <span>Artificial Intelligence &amp; Machine Learning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-300">Academic Path</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Education
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION_LIST.map((edu, index) => (
              <article
                key={edu.id}
                className="surface-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      {index === 0 ? (
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {edu.track}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-300">
                    <span className="font-medium text-violet-200">{edu.institution}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="text-slate-300">{edu.detail}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
