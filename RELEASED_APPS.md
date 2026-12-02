# Released Apps

Central release registry for APKs distributed through the portfolio website.

## Released

### Devil's Smartroom

- App Name: Devil's Smartroom
- Version: 1.1.0
- Version Code: 2
- Release Date: 2026-11-26
- APK File: `public/released-apps/devil-smartroom/devil-smartroom.apk`
- Website Download URL: `/released-apps/devil-smartroom/devil-smartroom.apk`
- Status: Released
- Release Notes: Initial public release build (v1.1.0+2) signed for Android

### V A A N I

- App Name: V A A N I
- Version: 1.0.0
- Version Code: 1
- Release Date: 2026-11-27
- APK File: `public/released-apps/vaani/vaani.apk`
- Website Download URL: `/released-apps/vaani/vaani.apk`
- Status: Released
- Release Notes: Initial public release (v1.0.0, versionCode 1, 90.5 MB)

### FlatMaates (Production — Main Release)

- App Name: FlatMaates
- Channel: Production
- Package ID: `com.flatmaates.flatmaates`
- Version: 1.0.0
- Version Code: 2
- Release Date: 2026-12-02
- APK File: `public/released-apps/flatmaates/flatmaates-production.apk`
- Website Download URL: `/released-apps/flatmaates/flatmaates-production.apk`
- Production URL: `https://devantpal.in/released-apps/flatmaates/flatmaates-production.apk`
- Status: Released
- Size: 69.7 MB (73,054,139 bytes)
- SHA-256: `BC21366308257C32975AA862A53DAB7EC4E466710007C84E355B170ED938AF49`
- Release Notes: Production release (v1.0.0, versionCode 2, 69.7 MB)

### FlatMaates (Beta / Testing)

- App Name: FlatMaates Test
- Channel: Beta / Testing
- Package ID: `com.flatmaates.flatmaates.test`
- Version: 1.0.0
- Version Code: 2
- Release Date: 2026-12-02
- APK File: `public/released-apps/flatmaates/flatmaates-testing.apk`
- Website Download URL: `/released-apps/flatmaates/flatmaates-testing.apk`
- Production URL: `https://devantpal.in/released-apps/flatmaates/flatmaates-testing.apk`
- Status: Released (Beta Testing)
- Size: 69.7 MB (73,053,995 bytes)
- SHA-256: `FA92CB37F4B7856BBF0ED4AE7C6CE54C4B08418724FE96613D2B127B6814F4BF`
- Release Notes: Beta testing APK build (v1.0.0, versionCode 2, 69.7 MB)

## Coming Soon / In Development

### Aarvi AI

- App Name: DEV Assistant / Aarvi AI
- Status: In Development
- APK Status: APK Coming Soon (no active release APK yet)

## Version History

| App | Channel | Version | Version Code | Release Date | Status | Notes |
|---|---|---:|---:|---|---|---|
| Devil's Smartroom | Production | 1.1.0 | 2 | 2026-11-26 | Released | Initial public release build |
| V A A N I | Production | 1.0.0 | 1 | 2026-11-27 | Released | Initial public release (90.5 MB) |
| FlatMaates | Production | 1.0.0 | 2 | 2026-12-02 | Released | Production APK (69.7 MB) |
| FlatMaates Test | Beta Testing | 1.0.0 | 2 | 2026-12-02 | Released (Beta) | Testing APK (69.7 MB) |

## How to Update an App

1. Build the new release APK outside this portfolio repository.
2. Verify the APK.
3. Replace the existing APK in:
   `public/released-apps/<app-name>/`
4. Keep the same production filename.
5. Update the version, version code, release date, and release notes in `RELEASED_APPS.md`.
6. Update the centralized release metadata if required (`src/data/appReleases.ts`).
7. Run the portfolio tests and production build.
8. Commit and push the changes.
9. Deploy the portfolio to Vercel.
10. Verify the APK download URL from the live website.

## Important

Do not commit debug APKs.

Only place the intended release APK in the `released-apps` directory.

Do not store API keys, signing keys, passwords, or other secrets in this repository.
