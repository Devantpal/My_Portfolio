export type AppReleaseId = 'devils-smartroom' | 'vaani' | 'flatmaates';

export interface AppReleaseInfo {
  id: AppReleaseId;
  projectId: string;
  appName: string;
  platform: string;
  format: 'APK';
  version: string;
  versionCode: number;
  releaseDate: string;
  size: string;
  buildType: string;
  apkPath: string;
  productionUrl: string;
  status: 'Released' | 'Pending Release';
  releaseNotes: string;
  notes: string;
}

const availableReleaseApks: readonly string[] =
  typeof __AVAILABLE_RELEASE_APKS__ !== 'undefined' ? __AVAILABLE_RELEASE_APKS__ : [];

export function isReleaseApkPresent(apkPath: string): boolean {
  return availableReleaseApks.includes(apkPath);
}

export const appReleases: Record<AppReleaseId, AppReleaseInfo> = {
  'devils-smartroom': {
    id: 'devils-smartroom',
    projectId: 'devils-smartroom',
    appName: "Devil's Smartroom",
    platform: 'Android',
    format: 'APK',
    version: '1.1.0',
    versionCode: 2,
    releaseDate: '2026-11-26',
    size: '56.4 MB',
    buildType: 'Release APK',
    apkPath: '/released-apps/devil-smartroom/devil-smartroom.apk',
    productionUrl: 'https://devantpal.in/released-apps/devil-smartroom/devil-smartroom.apk',
    status: isReleaseApkPresent('/released-apps/devil-smartroom/devil-smartroom.apk')
      ? 'Released'
      : 'Pending Release',
    releaseNotes: 'Initial public release build (v1.1.0+2) signed for Android.',
    notes: 'Signed Android Release APK hosted via /released-apps/devil-smartroom/devil-smartroom.apk.',
  },
  vaani: {
    id: 'vaani',
    projectId: 'vaani',
    appName: 'V A A N I',
    platform: 'Android',
    format: 'APK',
    version: '1.0.0',
    versionCode: 1,
    releaseDate: '2026-11-27',
    size: '90.5 MB',
    buildType: 'Release APK',
    apkPath: '/released-apps/vaani/vaani.apk',
    productionUrl: 'https://devantpal.in/released-apps/vaani/vaani.apk',
    status: isReleaseApkPresent('/released-apps/vaani/vaani.apk')
      ? 'Released'
      : 'Pending Release',
    releaseNotes: 'Initial public release (v1.0.0, versionCode 1).',
    notes: 'Signed Android Release APK hosted via /released-apps/vaani/vaani.apk.',
  },
  flatmaates: {
    id: 'flatmaates',
    projectId: 'flatmaates',
    appName: 'FlatMaates',
    platform: 'Android',
    format: 'APK',
    version: '1.0.0',
    versionCode: 1,
    releaseDate: '2026-12-01',
    size: '69.0 MB',
    buildType: 'Release APK',
    apkPath: '/released-apps/flatmaates/flatmaates.apk',
    productionUrl: 'https://devantpal.in/released-apps/flatmaates/flatmaates.apk',
    status: isReleaseApkPresent('/released-apps/flatmaates/flatmaates.apk')
      ? 'Released'
      : 'Pending Release',
    releaseNotes: 'Initial public release (v1.0.0, versionCode 1).',
    notes: 'Signed Android Release APK hosted via /released-apps/flatmaates/flatmaates.apk.',
  },
};

export const appReleasesList: AppReleaseInfo[] = Object.values(appReleases);
