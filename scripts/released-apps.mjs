import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';

/**
 * Scans `public/released-apps/<app>/*.apk` and returns same-origin
 * `/released-apps/<app>/<file>.apk` paths for non-empty APK files.
 */
export function scanAvailableReleaseApks(rootDir = process.cwd()) {
  const releasedAppsDir = path.resolve(rootDir, 'public', 'released-apps');
  const available = [];

  try {
    const entries = readdirSync(releasedAppsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const appDir = path.join(releasedAppsDir, entry.name);
      const files = readdirSync(appDir, { withFileTypes: true });
      for (const file of files) {
        if (!file.isFile() || !file.name.toLowerCase().endsWith('.apk')) continue;
        const fullPath = path.join(appDir, file.name);
        const stats = statSync(fullPath);
        if (stats.size > 0) {
          available.push(`/released-apps/${entry.name}/${file.name}`);
        }
      }
    }
  } catch {
    return [];
  }

  return available.sort();
}
