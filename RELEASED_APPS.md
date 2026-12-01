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

### FlatMaates

- App Name: FlatMaates
- Version: 1.0.0
- Version Code: 1
- Release Date: 2026-12-01
- APK File: `public/released-apps/flatmaates/flatmaates.apk`
- Website Download URL: `/released-apps/flatmaates/flatmaates.apk`
- Status: Released
- Size: 69.0 MB (72,365,299 bytes)
- Release Notes: Initial public release (v1.0.0, versionCode 1, 69.0 MB)

## Coming Soon / In Development

### Aarvi AI

- App Name: DEV Assistant / Aarvi AI
- Status: In Development
- APK Status: APK Coming Soon (no active release APK yet)

## Version History

| App | Version | Version Code | Release Date | Status | Notes |
|---|---:|---:|---|---|---|
| Devil's Smartroom | 1.1.0 | 2 | 2026-11-26 | Released | Initial public release build |
| V A A N I | 1.0.0 | 1 | 2026-11-27 | Released | Initial public release (90.5 MB) |
| FlatMaates | 1.0.0 | 1 | 2026-12-01 | Released | Initial public release (69.0 MB) |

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
