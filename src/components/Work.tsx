import React, { useState, useMemo, useEffect, useRef } from 'react';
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

const CATEGORIES: Exclude<ProjectCategory, 'ALL'>[] = [
  'REELS',
  'FILMMAKING',
  'EDITING',
  'CINEMATIC',
  'SOCIAL MEDIA'
];

function ProjectCard({ project, onOpen }: { key?: React.Key; project: Project; onOpen: (p: Project) => void }) {
  const isVertical = project.aspectRatio === '9:16';
  const isWidescreen = project.aspectRatio === '16:9';

  return (
    <div
      data-cursor="PLAY"
      className={`group relative bg-white border border-[#e0e0e0] rounded-[18px] overflow-hidden hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between h-full ${
        project.highlight && isWidescreen ? 'lg:col-span-2' : 'col-span-1'
      }`}
    >
      {/* Media Container (Exact 9:16 or 16:9 Aspect Ratio) */}
      <div
        className={`relative w-full overflow-hidden bg-[#000000] cursor-pointer border-b border-[#e0e0e0] ${
          isVertical ? 'aspect-[9/16]' : 'aspect-[16/9]'
        }`}
        onClick={() => onOpen(project)}
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter contrast-[1.05] brightness-[0.95] transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Hidden 'View Details' Overlay revealed on hover */}
        <div className="absolute inset-0 z-20 flex-col items-center justify-center bg-[#1d1d1f]/70 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out p-6 pointer-events-none hidden sm:flex sm:pointer-events-auto">
          <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 ease-out flex flex-col items-center gap-3">
            <div className="px-5 py-3 bg-[#0066cc] text-white rounded-full flex items-center gap-2.5 text-xs font-mono font-semibold tracking-[0.15em] uppercase active:scale-95 transition-all">
              <Eye className="w-4 h-4" />
              <span>PLAY &amp; INSPECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#ffffff] uppercase font-semibold bg-[#1d1d1f] px-2.5 py-0.5 border border-[#ffffff]/40">
              {isVertical ? '9:16 VERTICAL REEL' : '16:9 WIDESCREEN'}
            </span>
          </div>
        </div>

        {/* Mobile tap target: whole card opens via button below, plus media tap */}
        <div
          className="absolute inset-0 z-20 sm:hidden"
          onClick={() => onOpen(project)}
          aria-hidden="true"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <span className={`px-2.5 py-1 font-mono text-[9px] tracking-wider uppercase font-bold border ${
            isVertical
              ? 'bg-[#EAB308] text-black border-black'
              : 'bg-[#1d1d1f] text-[#ffffff] border-[#ffffff]/40'
          }`}>
            {isVertical ? '9:16 REEL' : '16:9 WIDE'}
          </span>
          <span className="px-2 py-1 bg-[#1d1d1f]/90 border border-[#ffffff]/30 font-mono text-[9px] text-[#ffffff] flex items-center gap-1 font-bold">
            <Clock className="w-3 h-3 text-[#ffffff]" />
            {project.duration}
          </span>
        </div>

        {/* Bottom Meta Overlay */}
        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between pointer-events-none bg-[#1d1d1f]/90 backdrop-blur-sm px-2.5 py-1 text-[#ffffff] z-10 border border-white/20">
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
            <h3 className="text-xl font-bold uppercase tracking-tight text-[#1d1d1f] group-hover:opacity-75 transition-opacity">
              {project.title}
            </h3>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#1d1d1f]/70 leading-relaxed mb-4 line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#f5f5f7] text-[10px] font-mono text-[#1d1d1f] rounded-full border border-[#e0e0e0]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#1d1d1f]/60 uppercase tracking-widest">
            {project.client || 'CREATIVE SPEC'}
          </span>

          <button
            onClick={() => onOpen(project)}
            className="text-xs font-mono text-[#0066cc] hover:text-[#0071e3] tracking-wider uppercase font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>VIEW DETAILS</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
}

function OwnerPostCard({ onOpenPost }: { onOpenPost: () => void }) {
  return (
    <div
      onClick={onOpenPost}
      className="border border-dashed border-[#e0e0e0] rounded-[18px] bg-white/70 hover:bg-white p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all min-h-[280px] md:min-h-[360px]"
    >
      <div className="w-14 h-14 bg-[#0066cc] text-white rounded-full flex items-center justify-center mb-4">
        <Upload className="w-6 h-6" />
      </div>
      <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-[#1d1d1f] mb-1">
        + Post New Reel / Video
      </h3>
      <p className="font-sans text-xs text-[#1d1d1f]/60 max-w-xs mb-4">
        Fast direct video file upload or instant preset sample reel.
      </p>
      <span className="px-4 py-2 bg-[#1d1d1f] text-[#ffffff] font-mono text-[11px] font-bold uppercase tracking-wider">
        Open Creator Post Studio
      </span>
    </div>
  );
}

export default function Work({
  projects,
  onUpdateProject,
  onAddNewProject,
  onDeleteProject,
  isOwner = false
}: WorkProps) {
  const [selectedCategory, setSelectedCategory] = useState<Exclude<ProjectCategory, 'ALL'>>('REELS');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const [railIndex, setRailIndex] = useState(0);

  const [selectedFormat, setSelectedFormat] = useState<'ALL' | '9:16' | '16:9'>('ALL');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === 'REELS'
          ? p.category === 'REELS' || p.aspectRatio === '9:16'
          : p.category === selectedCategory;

      const matchesFormat =
        selectedFormat === 'ALL' ? true : p.aspectRatio === selectedFormat;

      return matchesCategory && matchesFormat;
    });
  }, [projects, selectedCategory, selectedFormat]);

  const reelProjects = filteredProjects.filter((p) => p.aspectRatio === '9:16');
  const wideProjects = filteredProjects.filter((p) => p.aspectRatio !== '9:16');

  const resetFilters = () => {
    setSelectedCategory('REELS');
    setSelectedFormat('ALL');
  };

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el || reelProjects.length < 2) return;
    const max = el.scrollWidth - el.clientWidth;
    const idx = max > 0 ? Math.round((el.scrollLeft / max) * (reelProjects.length - 1)) : 0;
    setRailIndex(idx);
  };

  // Recalculate GSAP ScrollTrigger positions when filter changes height
  useEffect(() => {
    ScrollTrigger.refresh();
    railRef.current?.scrollTo({ left: 0 });
    setRailIndex(0);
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
      className="relative w-full py-24 sm:py-32 bg-[#ffffff] text-[#1d1d1f] overflow-hidden border-t border-[#e0e0e0] gsap-section-reveal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-[#e0e0e0]">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
                03 // SELECTED ARCHIVE
              </span>
              <span className="font-mono text-xs opacity-40">[{projects.length} PROJECTS ONLINE]</span>
            </div>

            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-[#1d1d1f] leading-[0.9]">
              <span className="block uppercase">
                SELECTED
              </span>
              <span className="font-serif-display italic block font-light text-[#1d1d1f]/80">
                WORK
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="font-sans text-xs sm:text-sm text-[#1d1d1f]/70 max-w-xs font-normal">
              Reels cut to hold attention. Films cut to hold feeling.
            </p>
            {isOwner && (
              <button
                onClick={() => setIsPostModalOpen(true)}
                id="post-work-btn"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#e0e0e0] bg-[#1d1d1f] text-[#ffffff] text-xs font-mono font-bold tracking-wider uppercase hover:bg-transparent hover:text-[#1d1d1f] transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>POST WORK / REEL</span>
              </button>
            )}
          </div>
        </div>

        {/* Category & Format Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-[#e0e0e0]">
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
                  className={`px-4 py-1.5 text-xs font-mono tracking-wider uppercase whitespace-nowrap rounded-full border transition-all duration-200 active:scale-95 ${
                    isActive
                      ? 'bg-[#0066cc] text-white border-[#0066cc] font-bold'
                      : 'bg-white text-[#1d1d1f] border-[#e0e0e0] hover:bg-[#f5f5f7]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Ratio Format Switcher (9:16 Reels vs 16:9 Widescreen) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#1d1d1f]/60 mr-1">
              RATIO:
            </span>
            <button
              onClick={() => setSelectedFormat('ALL')}
              className={`px-3 py-1 text-[11px] font-mono font-bold uppercase rounded-full border transition-all active:scale-95 ${
                selectedFormat === 'ALL'
                  ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]'
                  : 'bg-white text-[#1d1d1f] border-[#e0e0e0] hover:bg-[#f5f5f7]'
              }`}
            >
              ALL
            </button>
            <button
              onClick={() => setSelectedFormat('9:16')}
              className={`px-3 py-1 text-[11px] font-mono font-bold uppercase rounded-full border transition-all active:scale-95 flex items-center gap-1 ${
                selectedFormat === '9:16'
                  ? 'bg-[#0066cc] text-white border-[#0066cc] font-extrabold'
                  : 'bg-white text-[#1d1d1f] border-[#e0e0e0] hover:bg-[#f5f5f7]'
              }`}
            >
              <span className="w-1.5 h-1.5 bg-black rounded-full" />
              <span>9:16 REELS</span>
            </button>
            <button
              onClick={() => setSelectedFormat('16:9')}
              className={`px-3 py-1 text-[11px] font-mono font-bold uppercase rounded-full border transition-all active:scale-95 flex items-center gap-1 ${
                selectedFormat === '16:9'
                  ? 'bg-[#1d1d1f] text-white border-[#1d1d1f] font-extrabold'
                  : 'bg-white text-[#1d1d1f] border-[#e0e0e0] hover:bg-[#f5f5f7]'
              }`}
            >
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              <span>16:9 WIDE</span>
            </button>
          </div>
        </div>

        {/* Mobile: swipeable reels rail + stacked widescreen */}
        <div className="md:hidden">
          {reelProjects.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-[#1d1d1f]/60">
                  Swipe the reels
                </span>
                <span className="font-mono text-[11px] text-[#1d1d1f]/40">
                  {reelProjects.length} {reelProjects.length === 1 ? 'reel' : 'reels'}
                </span>
              </div>
              <div
                ref={railRef}
                onScroll={handleRailScroll}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2"
              >
                {reelProjects.map((p) => (
                  <div key={p.id} className="snap-center shrink-0 w-[74vw] max-w-[300px]">
                    <ProjectCard project={p} onOpen={setActiveModalProject} />
                  </div>
                ))}
              </div>
              {reelProjects.length > 1 && (
                <div className="flex justify-center gap-1.5 mt-4" aria-hidden="true">
                  {reelProjects.map((p, i) => (
                    <span
                      key={p.id}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === railIndex ? 'w-5 bg-[#0066cc]' : 'w-1.5 bg-[#e0e0e0]'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {wideProjects.length > 0 && (
            <div className="flex flex-col gap-6">
              {wideProjects.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={setActiveModalProject} />
              ))}
            </div>
          )}

          {isOwner && (
            <div className="mt-6">
              <OwnerPostCard onOpenPost={() => setIsPostModalOpen(true)} />
            </div>
          )}
        </div>

        {/* Desktop: project grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setActiveModalProject} />
          ))}

          {/* Quick Post Card in the Grid (OWNER ACCESS ONLY) */}
          {isOwner && <OwnerPostCard onOpenPost={() => setIsPostModalOpen(true)} />}
        </div>

        {/* Empty state: no match for this filter mix */}
        {filteredProjects.length === 0 && (
          <div className="border border-dashed border-[#e0e0e0] rounded-[18px] p-10 text-center">
            <p className="font-semibold text-lg mb-1">Nothing matches this mix.</p>
            <p className="text-sm text-[#1d1d1f]/60 mb-5">Try a different category or clear the ratio filter.</p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#0066cc] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#0071e3] active:scale-95 transition-all"
            >
              Show reels
            </button>
          </div>
        )}

        {/* Note on playing footage */}
        <div className="mt-12 p-4 bg-[#f5f5f7] border border-[#e0e0e0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#1d1d1f]">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-[#1d1d1f]" />
            <span>
              Open any card for playback, grade notes, sound design, and specs.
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
