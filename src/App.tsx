import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Experience from './components/Experience';
import BehindTheEdit from './components/BehindTheEdit';
import Process from './components/Process';
import SocialJourney from './components/SocialJourney';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AssetManagerModal from './components/AssetManagerModal';
import OwnerAccessModal from './components/OwnerAccessModal';
import OwnerStatusBar from './components/OwnerStatusBar';

import { getStoredAssets, DEFAULT_ASSETS } from './data/assets';
import { INITIAL_PROJECTS } from './data/projects';
import { INITIAL_EXPERIENCE } from './data/experience';
import { AssetMap, Project, ExperienceItem } from './types';
import { fetchProjects, createProject, updateProject, deleteProject } from './utils/api';
import { useGsapScrollTrigger } from './hooks/useGsapScrollTrigger';

export default function App() {
  const [assets, setAssets] = useState<AssetMap>(DEFAULT_ASSETS);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [experience, setExperience] = useState<ExperienceItem[]>(INITIAL_EXPERIENCE);
  const [isAssetModalOpen, setIsAssetModalOpen] = useState(false);

  // Owner Access State (Defaults to false for public visitors)
  const [isOwner, setIsOwner] = useState<boolean>(() => {
    try {
      return localStorage.getItem('saksham_portfolio_owner') === 'true';
    } catch {
      return false;
    }
  });
  const [isOwnerModalOpen, setIsOwnerModalOpen] = useState(false);

  // Initialize GSAP ScrollTrigger 'fade-in-up' scroll reveal for all section containers
  useGsapScrollTrigger([projects, experience, assets], {
    selector: '.gsap-section-reveal',
    yOffset: 50,
    duration: 1.1,
    startThreshold: 'top 85%'
  });

  // Owner shortcut listener (Ctrl+Shift+O or Cmd+Shift+O)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'O' || e.key === 'o')) {
        e.preventDefault();
        setIsOwnerModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Load stored assets & fetch backend projects on mount
  useEffect(() => {
    setAssets(getStoredAssets());

    const handleAssetsUpdate = () => {
      setAssets(getStoredAssets());
    };

    window.addEventListener('saksham_assets_updated', handleAssetsUpdate);

    // Initial load from backend API
    fetchProjects().then((loaded) => {
      if (loaded && loaded.length > 0) {
        setProjects(loaded);
      }
    });

    return () => window.removeEventListener('saksham_assets_updated', handleAssetsUpdate);
  }, []);

  // Update project in UI and backend
  const handleUpdateProject = (updated: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    updateProject(updated.id, updated);
  };

  // Add new posted project to UI and backend
  const handleAddNewProject = (newProject: Project) => {
    setProjects((prev) => [newProject, ...prev]);
    createProject(newProject);
  };

  // Delete project from UI and backend
  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    deleteProject(id);
  };

  // Add an experience timeline item
  const handleAddExperienceItem = (item: ExperienceItem) => {
    setExperience((prev) => [item, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#1A1A1A] relative selection:bg-[#1A1A1A] selection:text-[#F2F2F2] font-sans">
      {/* Subtle architectural dot grid pattern */}
      <div className="fixed inset-0 grid-pattern pointer-events-none z-0" />

      {/* Custom Desktop Cinematic Cursor */}
      <CustomCursor />

      {/* Floating Minimal Navigation */}
      <Navbar
        onOpenAssetManager={() => {
          if (isOwner) setIsAssetModalOpen(true);
        }}
        isOwner={isOwner}
        onOpenOwnerLogin={() => setIsOwnerModalOpen(true)}
      />

      {/* 1. Hero Section (Golden hour portrait & oversized typography) */}
      <Hero
        assets={assets}
        onOpenAssetManager={() => {
          if (isOwner) setIsAssetModalOpen(true);
        }}
        isOwner={isOwner}
      />

      {/* 2. Who I Am Section (Editorial layout & cream sweater portrait) */}
      <About assets={assets} />

      {/* 3. What Can I Do Section (Large typography interactive capabilities) */}
      <Services />

      {/* 4. Selected Work Section (Cinematic video portfolio & filters) */}
      <Work
        projects={projects}
        onUpdateProject={handleUpdateProject}
        onAddNewProject={handleAddNewProject}
        onDeleteProject={handleDeleteProject}
        isOwner={isOwner}
      />

      {/* 5. Experience That Shaped The Work (Podium photograph & timeline) */}
      <Experience
        experience={experience}
        assets={assets}
        onAddExperienceItem={handleAddExperienceItem}
        isOwner={isOwner}
      />

      {/* 6. Behind The Edit Section (Blazer portrait & personal philosophy) */}
      <BehindTheEdit assets={assets} />

      {/* 7. Process Section (How I Work: 5-step timeline) */}
      <Process />

      {/* 8. Social Media Journey (@cinemawithsakshamm & @skywithsakshamm) */}
      <SocialJourney />

      {/* 9. Contact Section (Have A Story To Tell? form & direct phone/email) */}
      <Contact />

      {/* 10. Minimal Cinematic Footer */}
      <Footer
        isOwner={isOwner}
        onOpenOwnerLogin={() => setIsOwnerModalOpen(true)}
      />

      {/* Floating Owner Studio Status Bar (Owner Only) */}
      <OwnerStatusBar
        isOwner={isOwner}
        onOpenPostWork={() => {
          window.dispatchEvent(new CustomEvent('saksham_open_post_modal'));
        }}
        onOpenAssetManager={() => setIsAssetModalOpen(true)}
        onLogout={() => {
          setIsOwner(false);
          localStorage.removeItem('saksham_portfolio_owner');
        }}
      />

      {/* Owner Security Verification Modal */}
      <OwnerAccessModal
        isOpen={isOwnerModalOpen}
        onClose={() => setIsOwnerModalOpen(false)}
        isOwner={isOwner}
        onSetOwner={(status) => setIsOwner(status)}
      />

      {/* In-App Asset & Photograph Manager Modal (Owner Only) */}
      {isOwner && (
        <AssetManagerModal
          isOpen={isAssetModalOpen}
          onClose={() => setIsAssetModalOpen(false)}
          currentAssets={assets}
          onAssetsUpdated={(newAssets) => setAssets(newAssets)}
        />
      )}
    </div>
  );
}
