import { useState } from 'react';
import { ArrowRight, Download, Terminal, AlertCircle, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleResumeDownload, type ResumeCheckResult } from '../utils/resumeDownload';

export default function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);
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
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typography, Intro & Dual CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-sm font-medium tracking-wide text-violet-300">
              {PROFILE.role}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-lg btn-primary-gradient px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B16]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                onClick={onDownloadClick}
                aria-busy={checkingResume}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700/90 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-violet-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>{checkingResume ? 'Checking Resume...' : 'Download Resume'}</span>
              </a>
            </div>

            {resumeStatus && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm max-w-xl ${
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

          {/* Right Column: Editorial Profile Illustration */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-square overflow-hidden rounded-2xl surface-card p-3">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#0B1120]">
                {!imgFailed ? (
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.profileImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#131D3B] to-[#1E1B4B] p-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                      <Terminal className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      Web Development &amp; AI/ML
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
