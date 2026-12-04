import { PROFILE } from '../data/portfolioData';

export interface ResumeCheckResult {
  status: 'downloaded' | 'missing' | 'error';
  message: string;
}

/**
 * Checks whether /resume.pdf exists in public/ as a real PDF before triggering download.
 * Prevents Vite's SPA fallback from silently downloading index.html as a corrupt PDF.
 */
export async function handleResumeDownload(): Promise<ResumeCheckResult> {
  try {
    const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || !contentType.toLowerCase().includes('application/pdf')) {
      return {
        status: 'missing',
        message:
          'Resume PDF is not uploaded yet. Add a resume.pdf file to the public/ folder to enable direct download.',
      };
    }

    const link = document.createElement('a');
    link.href = PROFILE.resumePath;
    link.download = PROFILE.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return {
      status: 'downloaded',
      message: 'Resume download started.',
    };
  } catch {
    return {
      status: 'error',
      message:
        'Unable to verify resume.pdf right now. Ensure resume.pdf is placed inside the public/ folder.',
    };
  }
}
