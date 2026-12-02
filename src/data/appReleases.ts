export type AppReleaseId = 'devils-smartroom' | 'vaani' | 'flatmaates';

export interface AppReleaseChannel {
  label: string;
  packageId?: string;
  version: string;
  versionCode: number;
  releaseDate: string;
  size: string;
  buildType: string;
  apkPath: string;
  productionUrl: string;
  sha256?: string;
  status: 'Released' | 'Pending Release';
  notes: string;
}

export interface AppReleaseInfo {
  id: AppReleaseId;
  projectId: string;
  appName: string;
  platform: string;
  format: 'APK';
  packageId?: string;
  version: string;
  versionCode: number;
  releaseDate: string;
  size: string;
  buildType: string;
  apkPath: string;
  productionUrl: string;
  sha256?: string;
  status: 'Released' | 'Pending Release';
  releaseNotes: string;
  notes: string;
  betaTesting?: AppReleaseChannel;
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
    packageId: 'com.flatmaates.flatmaates',
    version: '1.0.0',
    versionCode: 2,
    releaseDate: '2026-12-02',
    size: '69.7 MB',
    buildType: 'Production APK',
    apkPath: '/released-apps/flatmaates/flatmaates-production.apk',
    productionUrl: 'https://devantpal.in/released-apps/flatmaates/flatmaates-production.apk',
    sha256: 'BC21366308257C32975AA862A53DAB7EC4E466710007C84E355B170ED938AF49',
    status: isReleaseApkPresent('/released-apps/flatmaates/flatmaates-production.apk')
      ? 'Released'
      : 'Pending Release',
    releaseNotes: 'Production release (v1.0.0, versionCode 2) alongside Beta Testing channel.',
    notes: 'Main Production APK hosted via /released-apps/flatmaates/flatmaates-production.apk.',
    betaTesting: {
      label: 'Beta Testing',
      packageId: 'com.flatmaates.flatmaates.test',
      version: '1.0.0',
      versionCode: 2,
      releaseDate: '2026-12-02',
      size: '69.7 MB',
      buildType: 'Beta Testing APK',
      apkPath: '/released-apps/flatmaates/flatmaates-testing.apk',
      productionUrl: 'https://devantpal.in/released-apps/flatmaates/flatmaates-testing.apk',
      sha256: 'FA92CB37F4B7856BBF0ED4AE7C6CE54C4B08418724FE96613D2B127B6814F4BF',
      status: isReleaseApkPresent('/released-apps/flatmaates/flatmaates-testing.apk')
        ? 'Released'
        : 'Pending Release',
      notes: 'Beta Testing APK (com.flatmaates.flatmaates.test) hosted via /released-apps/flatmaates/flatmaates-testing.apk.',
    },
  },
};

export const appReleasesList: AppReleaseInfo[] = Object.values(appReleases);
