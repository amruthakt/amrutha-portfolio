import { useState } from 'react';
import { Award, Download, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS_LIST, PROFILE } from '../data/portfolioData';
import { handleResumeDownload, type ResumeCheckResult } from '../utils/resumeDownload';

export default function CertificationsResumeSection() {
  const [resumeStatus, setResumeStatus] = useState<ResumeCheckResult | null>(null);
  const [checkingResume, setCheckingResume] = useState(false);

  const onDownloadClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setCheckingResume(true);
    const result = await handleResumeDownload();
    setResumeStatus(result);
    setCheckingResume(false);
  };

  return (
    <>
      {/* Certifications Section */}
      <section id="certifications" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-300">Credentials</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS_LIST.map((cert) => (
              <article
                key={cert.id}
                className="surface-card-interactive rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-400">
                      {cert.issuer}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {cert.title === 'Python' ? 'Python – Infosys' : cert.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {cert.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="border-b border-slate-800/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="surface-card rounded-2xl p-8 sm:p-10 lg:p-12 bg-gradient-to-br from-[#111936] via-[#0E1630] to-[#1A1438]">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-violet-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Curriculum Vitae</span>
                </div>

                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Resume
                </h2>

                <p className="mt-3 text-base leading-relaxed text-slate-300">
                  Download a complete copy of my academic background, technical skills, projects, and certifications in PDF format.
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end shrink-0">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  onClick={onDownloadClick}
                  aria-busy={checkingResume}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg btn-primary-gradient px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1122]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{checkingResume ? 'Checking Resume...' : 'Download Resume'}</span>
                </a>
                <span className="mt-2.5 text-xs text-slate-400 font-mono">
                  /public/resume.pdf
                </span>
              </div>
            </div>

            {resumeStatus && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-6 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                  resumeStatus.status === 'downloaded'
                    ? 'border-emerald-500/30 bg-emerald-950/30 text-emerald-200'
                    : 'border-amber-400/30 bg-amber-950/30 text-amber-200'
                }`}
              >
                {resumeStatus.status === 'downloaded' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" aria-hidden="true" />
                )}
                <span>{resumeStatus.message}</span>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
