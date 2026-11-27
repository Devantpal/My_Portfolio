import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/hero/HeroSection';
import { ProjectsShowcase } from '../components/projects/ProjectsShowcase';
import { AboutSection } from '../components/sections/AboutSection';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { DownloadsSection } from '../components/sections/DownloadsSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { pageVariants } from '../lib/motion';

export const HomePage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Devant Pal — IT Operations, Cloud Infrastructure & Security';
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsShowcase showFeaturedSpotlight />
      <DownloadsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </motion.div>
  );
};
