import React, { useState, useMemo, useEffect } from 'react';
import { Project, ProjectCategory } from '../types';
import { Play, Plus, Clock, Film, Eye, ArrowUpRight, Upload, Sparkles } from 'lucide-react';
import ProjectModal from './ProjectModal';
import PostWorkModal from './PostWorkModal';
import { ScrollTrigger } from '../hooks/useGsapScrollTrigger';

interface WorkProps {
  projects: Project[];
  onUpdateProject: (updated: Project) => void;
  onAddNewProject: (project: Project) => void;
  onDeleteProject?: (id: string) => void;
  isOwner?: boolean;
}

const CATEGORIES: ProjectCategory[] = [
  'ALL',
  'REELS',
  'FILMMAKING',
  'EDITING',
  'CINEMATIC',
  'SOCIAL MEDIA'
];

export default function Work({
  projects,
  onUpdateProject,
  onAddNewProject,
  onDeleteProject,
  isOwner = false
}: WorkProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('ALL');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const [selectedFormat, setSelectedFormat] = useState<'ALL' | '9:16' | '16:9'>('ALL');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === 'ALL'
          ? true
          : selectedCategory === 'REELS'
          ? p.category === 'REELS' || p.aspectRatio === '9:16'
          : p.category === selectedCategory;

      const matchesFormat =
        selectedFormat === 'ALL' ? true : p.aspectRatio === selectedFormat;

      return matchesCategory && matchesFormat;
    });
  }, [projects, selectedCategory, selectedFormat]);

  // Recalculate GSAP ScrollTrigger positions when filter changes height
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [selectedCategory, selectedFormat, projects]);

  // Support opening post work modal from Owner status bar
  useEffect(() => {
    const handleOpenPost = () => setIsPostModalOpen(true);
    window.addEventListener('saksham_open_post_modal', handleOpenPost);
    return () => window.removeEventListener('saksham_open_post_modal', handleOpenPost);
  }, []);

  return (
    <section
      id="work"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b-2 border-[#1A1A1A]">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
                03 // SELECTED ARCHIVE
              </span>
              <span className="font-mono text-xs opacity-40">[{projects.length} PROJECTS ONLINE]</span>
            </div>

            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9]">
              <span className="block uppercase">
                SELECTED
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                WORK
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/70 max-w-xs font-normal">
              High-retention vertical reels, cinematic explorations, and frame-accurate editing.
            </p>
            {isOwner && (
              <button
                onClick={() => setIsPostModalOpen(true)}
                id="post-work-btn"
                className="inline-flex items-center gap-2 px-5 py-3 border-2 border-[#1A1A1A] bg-[#1A1A1A] text-[#F2F2F2] text-xs font-mono font-bold tracking-wider uppercase hover:bg-transparent hover:text-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>POST WORK / REEL</span>
              </button>
            )}
          </div>
        </div>

        {/* Category & Format Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-[#1A1A1A]">
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar" role="tablist">
            <span className="text-xs font-mono font-bold tracking-widest uppercase opacity-40 mr-1 hidden md:inline">
              CATEGORY:
            </span>
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  role="tab"
                  aria-selected={isActive}
                  className={`px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase whitespace-nowrap border-2 border-[#1A1A1A] transition-all duration-200 ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#F2F2F2] font-bold shadow-[2px_2px_0px_#1A1A1A]'
                      : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Ratio Format Switcher (9:16 Reels vs 16:9 Widescreen) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#1A1A1A]/60 mr-1">
              RATIO:
            </span>
            <button
              onClick={() => setSelectedFormat('ALL')}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border border-[#1A1A1A] transition-colors ${
                selectedFormat === 'ALL'
                  ? 'bg-[#1A1A1A] text-[#F2F2F2]'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#E5E5E5]'
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setSelectedFormat('9:16')}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border border-[#1A1A1A] transition-colors flex items-center gap-1 ${
                selectedFormat === '9:16'
                  ? 'bg-[#EAB308] text-black font-extrabold shadow-[2px_2px_0px_#1A1A1A]'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#E5E5E5]'
              }`}
            >
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              <span>9:16 REELS</span>
            </button>
            <button
              onClick={() => setSelectedFormat('16:9')}
              className={`px-2.5 py-1 text-[11px] font-mono font-bold uppercase border border-[#1A1A1A] transition-colors flex items-center gap-1 ${
                selectedFormat === '16:9'
                  ? 'bg-[#1A1A1A] text-[#F2F2F2] font-extrabold shadow-[2px_2px_0px_#1A1A1A]'
                  : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#E5E5E5]'
              }`}
            >
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              <span>16:9 WIDE</span>
            </button>
          </div>
        </div>

        {/* Project Grid with Items-Start to preserve crisp vertical and widescreen aspects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {filteredProjects.map((project) => {
            const isHovered = hoveredProjectId === project.id;
            const isVertical = project.aspectRatio === '9:16';
            const isWidescreen = project.aspectRatio === '16:9';

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                data-cursor="PLAY"
                className={`group relative bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[6px_6px_0px_#1A1A1A] hover:shadow-[10px_10px_0px_#1A1A1A] hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between ${
                  project.highlight && isWidescreen ? 'lg:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Media Container (Exact 9:16 or 16:9 Aspect Ratio) */}
                <div
                  className={`relative w-full overflow-hidden bg-[#0A0A0A] cursor-pointer border-b-2 border-[#1A1A1A] ${
                    isVertical ? 'aspect-[9/16]' : 'aspect-[16/9]'
                  }`}
                  onClick={() => setActiveModalProject(project)}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[0.95] transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Corner drafting brackets styling */}
                  <div className="absolute top-0 right-0 w-10 h-10 border-l-2 border-b-2 border-[#F2F2F2] opacity-40 group-hover:w-14 group-hover:h-14 group-hover:opacity-90 transition-all duration-300 pointer-events-none z-10" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-r-2 border-t-2 border-[#F2F2F2] opacity-0 group-hover:w-12 group-hover:h-12 group-hover:opacity-80 transition-all duration-300 pointer-events-none z-10" />

                  {/* Hidden 'View Details' Overlay revealed on hover */}
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1A1A1A]/70 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out p-6 pointer-events-none sm:pointer-events-auto">
                    <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out flex flex-col items-center gap-3">
                      <div className="px-5 py-3 bg-[#F2F2F2] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] flex items-center gap-2.5 text-xs font-mono font-bold tracking-[0.2em] uppercase group-hover:shadow-[6px_6px_0px_#1A1A1A] transition-all">
                        <Eye className="w-4 h-4" />
                        <span>PLAY &amp; INSPECT</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-mono text-[9px] tracking-[0.25em] text-[#F2F2F2] uppercase font-semibold bg-[#1A1A1A] px-2.5 py-0.5 border border-[#F2F2F2]/40">
                        {isVertical ? '9:16 VERTICAL REEL' : '16:9 WIDESCREEN'}
                      </span>
                    </div>
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                    <span className={`px-2.5 py-1 font-mono text-[9px] tracking-wider uppercase font-bold border ${
                      isVertical
                        ? 'bg-[#EAB308] text-black border-black shadow-[2px_2px_0px_#1A1A1A]'
                        : 'bg-[#1A1A1A] text-[#F2F2F2] border-[#F2F2F2]/40'
                    }`}>
                      {isVertical ? '9:16 REEL' : '16:9 WIDE'}
                    </span>
                    <span className="px-2 py-1 bg-[#1A1A1A]/90 border border-[#F2F2F2]/30 font-mono text-[9px] text-[#F2F2F2] flex items-center gap-1 font-bold">
                      <Clock className="w-3 h-3 text-[#F2F2F2]" />
                      {project.duration}
                    </span>
                  </div>

                  {/* Bottom Meta Overlay */}
                  <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between pointer-events-none bg-[#1A1A1A]/90 backdrop-blur-sm px-2.5 py-1 text-[#F2F2F2] z-10 border border-white/20">
                    <span className="font-mono text-[9px] tracking-widest uppercase font-bold flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${isVertical ? 'bg-amber-400 animate-pulse' : 'bg-blue-400'}`} />
                      {isVertical ? '9:16 VERTICAL RATIO' : '16:9 WIDESCREEN'}
                    </span>
                    <span className="font-mono text-[9px] opacity-75">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Content Info Card */}
                <div className="p-6 flex flex-col justify-between flex-1 bg-[#FFFFFF]">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold uppercase tracking-tight text-[#1A1A1A] group-hover:opacity-75 transition-opacity">
                        {project.title}
                      </h3>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/70 leading-relaxed mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#F2F2F2] text-[10px] font-mono text-[#1A1A1A] border border-[#1A1A1A]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1A1A1A] flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#1A1A1A]/60 uppercase tracking-widest">
                      {project.client || 'CREATIVE SPEC'}
                    </span>

                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="text-xs font-mono text-[#1A1A1A] hover:opacity-60 tracking-wider uppercase font-bold flex items-center gap-1.5 transition-opacity"
                    >
                      <span>VIEW DETAILS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}

          {/* Quick Post Card in the Grid (OWNER ACCESS ONLY) */}
          {isOwner && (
            <div
              onClick={() => setIsPostModalOpen(true)}
              className="border-2 border-dashed border-[#1A1A1A] bg-[#FFFFFF]/70 hover:bg-[#FFFFFF] p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:shadow-[6px_6px_0px_#1A1A1A] min-h-[360px]"
            >
              <div className="w-14 h-14 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center mb-4 shadow-[4px_4px_0px_#1A1A1A]">
                <Upload className="w-6 h-6" />
              </div>
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                + Post New Reel / Video
              </h3>
              <p className="font-sans text-xs text-[#1A1A1A]/60 max-w-xs mb-4">
                Fast direct video file upload or instant preset sample reel.
              </p>
              <span className="px-4 py-2 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-[11px] font-bold uppercase tracking-wider">
                Open Creator Post Studio
              </span>
            </div>
          )}
        </div>

        {/* Note on playing footage */}
        <div className="mt-12 p-4 bg-[#E0E0E0] border border-[#1A1A1A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#1A1A1A]">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-[#1A1A1A]" />
            <span>
              Click any project card to inspect playback, color grading notes, audio design, and technical specs.
            </span>
          </div>
          <span className="font-bold tracking-widest uppercase">
            {filteredProjects.length} PROJECTS DISPLAYED
          </span>
        </div>

      </div>

      {/* Project Playback & Inspection Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          isOwner={isOwner}
          onClose={() => setActiveModalProject(null)}
          onUpdateProject={(updated) => {
            onUpdateProject(updated);
            setActiveModalProject(updated);
          }}
          onDeleteProject={(id) => {
            if (onDeleteProject) {
              onDeleteProject(id);
            }
            setActiveModalProject(null);
          }}
        />
      )}

      {/* Easy Posting Modal */}
      <PostWorkModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onProjectAdded={onAddNewProject}
        nextSlotNumber={projects.length + 1}
      />
    </section>
  );
}
