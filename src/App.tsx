/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WorkLines from './components/WorkLines';
import ProjectsAndResearch from './components/ProjectsAndResearch';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// Generated asset import
// @ts-ignore
import heroImage from './assets/images/innoedumat_hero_m_1784317172785.jpg';

export default function App() {
  const [showJoinDirectly, setShowJoinDirectly] = useState(false);

  // Smooth scroll handler to target elements by ID
  const handleScrollTo = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Quick join callback from Navbar or Hero CTA
  const handleJoinGroupClick = () => {
    setShowJoinDirectly(true);
    handleScrollTo('contacto');
  };

  const handleLearnLinesClick = () => {
    handleScrollTo('lineas');
  };

  const handleProjectsClick = () => {
    handleScrollTo('proyectos-y-recursos');
  };

  // Callback when clicking the 4 screenshot pillars
  const handlePillarCardClick = (targetId: string) => {
    handleScrollTo(targetId);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] selection:bg-brand-teal selection:text-white">
      
      {/* 1. Header/Navbar */}
      <Navbar onJoinClick={handleJoinGroupClick} />

      {/* 2. Hero Section */}
      <Hero 
        onLearnMoreClick={handleLearnLinesClick}
        onProjectsClick={handleProjectsClick}
        heroImageSrc={heroImage}
      />

      {/* 3. Core Structural Row from Screenshot (4 Cards: Quiénes somos, Líneas, Proyectos, Publicaciones) */}
      <div className="py-8 relative z-10">
        <WorkLines onCardClick={handlePillarCardClick} />
      </div>

      {/* 4. Statistics Ribbon Block */}
      <Stats />

      {/* 5. Filterable Projects, Resources and Publications Catalog */}
      <ProjectsAndResearch />

      {/* 6. Members Directory & Registration Form */}
      <ContactForm showDirectJoinForm={showJoinDirectly} />

      {/* 7. Footer */}
      <Footer />

    </div>
  );
}
