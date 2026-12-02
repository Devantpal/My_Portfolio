import { appReleases, isReleaseApkPresent } from '../data/appReleases';

const ALLOWED_PROTOCOLS = new Set(['https:', 'http:']);

function isPrivateOrLocalHostname(rawHost: string): boolean {
  const host = rawHost.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }

  // IPv6 ULA / link-local
  if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80:')) {
    return true;
  }

  // IPv4 private / loopback / link-local ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, aStr, bStr] = ipv4Match;
    const a = Number(aStr);
    const b = Number(bStr);
    if (a === 127 || a === 10 || a === 0) return true;
    if (a === 192 && b === 168) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
  }

  return false;
}

/**
 * Validates external URLs and same-origin asset paths before rendering links.
 */
export function isSafeExternalUrl(rawUrl?: string | null): rawUrl is string {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/downloads/') || trimmed.startsWith('/released-apps/') || trimmed.startsWith('/')) {
    return !trimmed.startsWith('//');
  }
  try {
    const parsed = new URL(trimmed);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Validates public APK download URLs: permits public HTTPS `.apk` URLs
 * (rejecting localhost, loopback, LAN/private IP addresses, and `.local`/`.internal` hosts)
 * or same-origin `/released-apps/*.apk` and `/downloads/*.apk` paths.
 */
export function isSafeApkDownloadUrl(rawUrl?: string | null): rawUrl is string {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  if (trimmed.startsWith('/downloads/') || trimmed.startsWith('/released-apps/')) {
    return (
      !trimmed.startsWith('//') &&
      !trimmed.includes('..') &&
      trimmed.toLowerCase().endsWith('.apk')
    );
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    if (isPrivateOrLocalHostname(parsed.hostname)) return false;
    return parsed.pathname.toLowerCase().endsWith('.apk');
  } catch {
    return false;
  }
}

/**
 * Resolves an app's APK download URL from env override or local `/released-apps/` directory.
 * Same-origin `/released-apps/` paths are activated only when the APK file is physically present.
 */
function resolveApkDownloadUrl(envUrl: string | undefined, defaultLocalPath: string): string | undefined {
  const candidate = envUrl?.trim();
  if (candidate) {
    if (!isSafeApkDownloadUrl(candidate)) return undefined;
    if (candidate.startsWith('/released-apps/')) {
      return isReleaseApkPresent(candidate) ? candidate : undefined;
    }
    return candidate;
  }

  return isReleaseApkPresent(defaultLocalPath) ? defaultLocalPath : undefined;
}

export const publicConfig = {
  emailJs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_3juy25u',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_vhpgxze',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '-mVsUdT78_BjuSYzr',
  },
  apkUrls: {
    vaani: resolveApkDownloadUrl(
      import.meta.env.VITE_VAANI_APK_URL,
      appReleases.vaani.apkPath
    ),
    devilsRoom: resolveApkDownloadUrl(
      import.meta.env.VITE_DEVILS_ROOM_APK_URL,
      appReleases['devils-smartroom'].apkPath
    ),
    flatmaatesProduction: resolveApkDownloadUrl(
      import.meta.env.VITE_FLATMAATES_PRODUCTION_APK_URL || import.meta.env.VITE_FLATMAATES_APK_URL,
      appReleases.flatmaates.apkPath
    ),
    flatmaatesTesting: resolveApkDownloadUrl(
      import.meta.env.VITE_FLATMAATES_TESTING_APK_URL,
      appReleases.flatmaates.betaTesting!.apkPath
    ),
  },
} as const;
