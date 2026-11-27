import { isSafeApkDownloadUrl } from '../config/env';

export type DownloadState = 'idle' | 'preparing' | 'started' | 'error';

export function buildSafeFilename(title: string, extension = 'apk'): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'application'}.${extension}`;
}

/**
 * Initiates a safe browser download for a validated HTTPS `.apk` or `/downloads/*.apk` URL.
 * Never fabricates a download when no URL exists.
 */
export function startSafeDownload(
  url: string | undefined,
  filename: string
): boolean {
  if (!isSafeApkDownloadUrl(url)) {
    return false;
  }

  try {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.rel = 'noopener noreferrer';
    if (url.startsWith('http://') || url.startsWith('https://')) {
      anchor.target = '_blank';
    }
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    return true;
  } catch {
    return false;
  }
}
