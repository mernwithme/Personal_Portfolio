import { useState } from 'react';
import { Download } from 'lucide-react';
import { RESUME_ASSET_PATH } from '../data/portfolio';

interface ResumeButtonProps {
  variant?: 'secondary' | 'outline';
  className?: string;
}

export function ResumeButton({ variant = 'secondary', className = '' }: ResumeButtonProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  const handleDownload = async () => {
    setNotice(null);
    setChecking(true);
    try {
      const response = await fetch(RESUME_ASSET_PATH, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.toLowerCase().includes('pdf')) {
        setNotice(
          'Resume PDF not found yet. Place your PDF at public/Nithish_Kumar_FSD.pdf to enable direct download.'
        );
        return;
      }

      const link = document.createElement('a');
      link.href = RESUME_ASSET_PATH;
      link.download = 'Nithish_Kumar_FSD.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setNotice('Unable to verify resume PDF asset. Check public/Nithish_Kumar_FSD.pdf.');
    } finally {
      setChecking(false);
    }
  };

  const baseStyles =
    variant === 'secondary'
      ? 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
      : 'border border-[var(--border-subtle)] bg-transparent text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)]';

  return (
    <div className="inline-flex flex-col items-start">
      <button
        type="button"
        onClick={handleDownload}
        disabled={checking}
        className={`hover-btn inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md text-sm font-medium cursor-pointer disabled:opacity-60 ${baseStyles} ${className}`}
      >
        <Download className="h-4 w-4 hover-icon-down" />
        <span>{checking ? 'Checking PDF...' : 'Download Resume'}</span>
      </button>
      {notice && (
        <p role="status" className="mt-2 text-xs font-mono text-[var(--text-secondary)] max-w-sm">
          {notice}
        </p>
      )}
    </div>
  );
}
