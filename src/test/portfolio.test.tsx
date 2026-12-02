import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectsShowcase } from '../components/projects/ProjectsShowcase';
import { ContactSection } from '../components/sections/ContactSection';
import { DownloadsSection } from '../components/sections/DownloadsSection';
import { DownloadButton } from '../components/ui/DownloadButton';
import { isSafeApkDownloadUrl, isSafeExternalUrl } from '../config/env';
import { appReleases, appReleasesList, isReleaseApkPresent } from '../data/appReleases';
import { profileData, skillGroups } from '../data/profile';
import { projectsData } from '../data/projects';
import { buildSafeFilename } from '../lib/downloads';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProjectDetailPage } from '../pages/ProjectDetailPage';

const RETIRED_PROJECT_TITLES = [
  'HeartSight',
  'PMMVY Smart Register System',
  'ParlezPro',
  'ASTARRA',
  'Pixcell Digital',
  'Aarviskye',
  'Rooh Interiors',
  'Trek on Rock',
  'Rajlakshmi Consultancy',
];

describe('Career positioning & public projects audit', () => {
  it('exposes 8 public projects (4 featured, 4 additional including FlatMaates) and zero retired projects', () => {
    expect(projectsData).toHaveLength(8);

    const featured = projectsData.filter((p) => p.featured);
    const more = projectsData.filter((p) => !p.featured);
    expect(featured).toHaveLength(4);
    expect(more).toHaveLength(4);

    const ids = projectsData.map((p) => p.id);
    expect(new Set(ids).size).toBe(8);
    expect(ids).toEqual([
      'enterprise-cloudshield',
      'cloud-secure-wallet',
      'heartlyf',
      'aarvi-ai',
      'aerosaffron',
      'devils-smartroom',
      'vaani',
      'flatmaates',
    ]);

    const titles = projectsData.map((p) => p.title);
    for (const expected of [
      'Enterprise CloudShield',
      'Cloud Based Secure Wallet',
      'HeartLyf',
      'DEV Assistant / Aarvi AI',
      'AeroSaffron',
      "Devil's Smartroom",
      'V A A N I',
      'FlatMaates',
    ]) {
      expect(titles).toContain(expected);
    }

    for (const retired of RETIRED_PROJECT_TITLES) {
      expect(titles).not.toContain(retired);
    }

    for (const p of projectsData) {
      if (p.liveUrl) expect(isSafeExternalUrl(p.liveUrl)).toBe(true);
      if (p.githubUrl) expect(isSafeExternalUrl(p.githubUrl)).toBe(true);
      if (p.docsUrl) expect(isSafeExternalUrl(p.docsUrl)).toBe(true);
      expect(p.screenshots).toBeDefined();
      expect(p.screenshots!.length).toBeGreaterThanOrEqual(1);
      expect(p.screenshots![0]).toMatch(/^\/images\/projects\/.+\.jpg$/);
    }

    const expectedLogos: Record<string, string> = {
      'enterprise-cloudshield': '/images/projects/enterprise-cloudshield.jpg',
      'cloud-secure-wallet': '/images/projects/cloud-secure-wallet.jpg',
      heartlyf: '/images/projects/heartlyf.jpg',
      'aarvi-ai': '/images/projects/aarvi-ai.jpg',
      aerosaffron: '/images/projects/aerosaffron.jpg',
      'devils-smartroom': '/images/projects/devils-smartroom.jpg',
      vaani: '/images/projects/vaani.jpg',
      flatmaates: '/images/projects/flatmaates.jpg',
    };
    for (const p of projectsData) {
      expect(p.screenshots?.[0]).toBe(expectedLogos[p.id]);
    }
  });

  it('uses devantpall@gmail.com and removes Flutter from personal positioning', () => {
    expect(profileData.email).toBe('devantpall@gmail.com');
    expect(JSON.stringify(profileData).toLowerCase()).not.toContain('devantpaal');
    expect(JSON.stringify(profileData).toLowerCase()).not.toContain('flutter');
    expect(JSON.stringify(skillGroups).toLowerCase()).not.toContain('flutter');
  });

  it('renders Hero with minimal IT Operations & Cloud positioning and primary CTAs', () => {
    render(
      <MemoryRouter>
        <HeroSection />
      </MemoryRouter>
    );

    expect(screen.getByText('IT Operations • Cloud • Infrastructure')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Hi, I'm Devant Pal\./i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Projects/i })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: /Contact Me/i })).toHaveAttribute('href', '#contact');
    expect(screen.queryByText('16')).not.toBeInTheDocument();
  });

  it('validates public HTTPS, /released-apps/, and /downloads/ APK URLs while rejecting localhost, LAN IPs, and insecure HTTP', () => {
    expect(
      isSafeApkDownloadUrl('https://github.com/Devantpal/Portfolio/releases/download/v1.0.0/devils-room.apk')
    ).toBe(true);
    expect(isSafeApkDownloadUrl('/released-apps/devil-smartroom/devil-smartroom.apk')).toBe(true);
    expect(isSafeApkDownloadUrl('/released-apps/vaani/vaani.apk')).toBe(true);
    expect(isSafeApkDownloadUrl('/released-apps/flatmaates/flatmaates-production.apk')).toBe(true);
    expect(isSafeApkDownloadUrl('/released-apps/flatmaates/flatmaates-testing.apk')).toBe(true);
    expect(isSafeApkDownloadUrl('/released-apps/../secret.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('/downloads/vaani-v1.0.0.apk')).toBe(true);
    expect(isSafeApkDownloadUrl('http://example.com/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://localhost:3000/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://127.0.0.1/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://192.168.1.50/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://10.0.0.12/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://172.16.4.2/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://169.254.1.10/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://server.local/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://server.internal/app.apk')).toBe(false);
    expect(isSafeApkDownloadUrl('https://example.com/not-an-apk.html')).toBe(false);
    expect(isSafeApkDownloadUrl('')).toBe(false);
  });

  it('has valid centralized release metadata for the 3 active APK apps (Devil\'s Smartroom, V A A N I & FlatMaates)', () => {
    expect(appReleasesList).toHaveLength(3);
    expect(appReleases['devils-smartroom'].apkPath).toBe(
      '/released-apps/devil-smartroom/devil-smartroom.apk'
    );
    expect(appReleases.vaani.apkPath).toBe('/released-apps/vaani/vaani.apk');
    expect(appReleases.flatmaates.apkPath).toBe('/released-apps/flatmaates/flatmaates-production.apk');
    expect(isReleaseApkPresent(appReleases.flatmaates.apkPath)).toBe(true);
    expect(appReleases.flatmaates.betaTesting?.apkPath).toBe(
      '/released-apps/flatmaates/flatmaates-testing.apk'
    );
    expect(isReleaseApkPresent(appReleases.flatmaates.betaTesting!.apkPath)).toBe(true);

    for (const release of appReleasesList) {
      expect(release.apkPath.endsWith('.apk')).toBe(true);
      expect(isSafeApkDownloadUrl(release.apkPath)).toBe(true);
      expect(release.appName.length).toBeGreaterThan(0);
      expect(release.version.length).toBeGreaterThan(0);
    }
  });

  it('sanitizes download filenames safely', () => {
    expect(buildSafeFilename("Devil's Smartroom-1.0.0", 'apk')).toBe('devil-s-smartroom-1-0-0.apk');
  });
});

describe('ProjectsShowcase filtering & search across 8 projects', () => {
  it('renders unified 8-project grid in order and filters/searches cleanly', async () => {
    render(
      <MemoryRouter>
        <ProjectsShowcase showFeaturedSpotlight={false} />
      </MemoryRouter>
    );

    const headings = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual([
      'Enterprise CloudShield',
      'Cloud Based Secure Wallet',
      'HeartLyf',
      'DEV Assistant / Aarvi AI',
      'AeroSaffron',
      "Devil's Smartroom",
      'V A A N I',
      'FlatMaates',
    ]);
    expect(screen.queryByText(/Main Infrastructure Showcase/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/More Projects/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /SECURITY/i }));
    expect(screen.getByText('Enterprise CloudShield')).toBeInTheDocument();
    expect(screen.getByText('Cloud Based Secure Wallet')).toBeInTheDocument();
    expect(screen.getByText("Devil's Smartroom")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('V A A N I')).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('tab', { name: /ALL/i }));
    const searchInput = screen.getByLabelText('Search projects');

    for (const query of ['CloudShield', 'Wallet', 'HeartLyf', 'Aarvi', 'AeroSaffron', 'Smartroom', 'V A A N I', 'FlatMaates']) {
      fireEvent.change(searchInput, { target: { value: query } });
      expect(screen.getByText(new RegExp(query, 'i'))).toBeInTheDocument();
    }

    fireEvent.change(searchInput, { target: { value: 'ASTARRA' } });
    expect(screen.getByText(/No matching projects found/i)).toBeInTheDocument();
  });
});

describe('DownloadButton & Apps section', () => {
  it('renders 3 active APK releases (Devil\'s Smartroom, V A A N I & FlatMaates) and keeps Aarvi AI as Coming Soon', () => {
    render(
      <MemoryRouter>
        <DownloadsSection />
      </MemoryRouter>
    );

    expect(screen.getByText("Devil's Smartroom")).toBeInTheDocument();
    expect(screen.getByText('V A A N I')).toBeInTheDocument();
    expect(screen.getByText('FlatMaates')).toBeInTheDocument();
    expect(screen.getByText('DEV Assistant / Aarvi AI')).toBeInTheDocument();
    expect(screen.getAllByText('APK Coming Soon')).toHaveLength(1);
    expect(screen.getByText('56.4 MB')).toBeInTheDocument();
    expect(screen.getByText('90.5 MB')).toBeInTheDocument();
    expect(screen.getByText('69.7 MB')).toBeInTheDocument();
    expect(screen.getByText('Production')).toBeInTheDocument();
    expect(screen.getByText('Beta Testing')).toBeInTheDocument();

    const expectedActiveCount = appReleasesList.filter((r) => isReleaseApkPresent(r.apkPath)).length;
    expect(expectedActiveCount).toBe(3);

    const activeButtons = screen.queryAllByRole('button', { name: /Download APK/i });
    expect(activeButtons).toHaveLength(4);
    activeButtons.forEach((btn) => expect(btn).toBeEnabled());
  });

  it('transitions Ready -> Preparing -> Download started when a valid APK URL is configured', async () => {
    render(
      <DownloadButton
        title="V A A N I"
        download={{
          platform: 'Android',
          format: 'APK',
          url: '/downloads/vaani-v1.0.0.apk',
          version: '1.0.0+1',
          size: '42.0 MB',
          buildType: 'Release APK',
        }}
      />
    );

    const btn = screen.getByRole('button', { name: /Download APK/i });
    expect(btn).toBeEnabled();
    fireEvent.click(btn);

    expect(await screen.findByText(/Preparing\.\.\./i)).toBeInTheDocument();
    expect(await screen.findByText(/Download started/i)).toBeInTheDocument();
  });
});

describe('ProjectDetailPage routing', () => {
  it('renders project architecture and links for Enterprise CloudShield and HeartLyf', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/projects/enterprise-cloudshield']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Enterprise CloudShield' })).toBeInTheDocument();
    expect(screen.getByText('System Architecture Flow')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Source/i })).toHaveAttribute(
      'href',
      'https://github.com/Devantpal/Cloud_Security_labs'
    );
    unmount();

    render(
      <MemoryRouter initialEntries={['/projects/heartlyf']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'HeartLyf' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Live Website/i })).toHaveAttribute(
      'href',
      'https://heartlyf.in'
    );
  });

  it('renders Aarvi AI as IN DEVELOPMENT (APK Coming Soon) and FlatMaates as COMPLETED with active Download APK', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/projects/aarvi-ai']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'DEV Assistant / Aarvi AI' })).toBeInTheDocument();
    expect(screen.getByText('IN DEVELOPMENT')).toBeInTheDocument();
    expect(screen.getByText('APK Coming Soon')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Download APK/i })).not.toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/projects/flatmaates']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'FlatMaates' })).toBeInTheDocument();
    expect(screen.getByText('COMPLETED')).toBeInTheDocument();
    const mainDlButtons = screen.getAllByRole('button', { name: /Download Main APK/i });
    const testingDlButtons = screen.getAllByRole('button', { name: /Download Testing APK/i });
    expect(mainDlButtons.length).toBeGreaterThanOrEqual(2);
    expect(testingDlButtons.length).toBeGreaterThanOrEqual(2);
    [...mainDlButtons, ...testingDlButtons].forEach((btn) => expect(btn).toBeEnabled());
    expect(screen.queryByText('APK Coming Soon')).not.toBeInTheDocument();
  });

  it('renders graceful not-found state for retired or unknown project ids and unknown routes', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/projects/astarra']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Project Not Found/i })).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/unknown-route-123']}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /Page Not Found/i })).toBeInTheDocument();
  });
});

describe('ContactSection validation', () => {
  it('shows validation error when required fields are empty or message is too short', () => {
    render(<ContactSection />);

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/fill in your name, email, and message/i);

    fireEvent.change(screen.getByLabelText(/^Name/i), { target: { value: 'Recruiter' } });
    fireEvent.change(screen.getByLabelText(/^Email/i), { target: { value: 'recruiter@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Message/i), { target: { value: 'Hi' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/at least 10 characters/i);
  });
});
