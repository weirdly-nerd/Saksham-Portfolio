import React, { useState } from 'react';
import { ExperienceItem, AssetMap } from '../types';
import { Plus, Mic } from 'lucide-react';

interface ExperienceProps {
  experience: ExperienceItem[];
  assets: AssetMap;
  onAddExperienceItem: (item: ExperienceItem) => void;
  isOwner?: boolean;
}

export default function Experience({
  experience,
  assets,
  onAddExperienceItem,
  isOwner = false
}: ExperienceProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState<Partial<ExperienceItem>>({
    year: '2026',
    title: '',
    focus: '',
    description: '',
    type: 'Creative & Video'
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;
    const item: ExperienceItem = {
      id: `exp-${Date.now()}`,
      year: newItem.year || '2026',
      title: newItem.title,
      focus: newItem.focus || 'Editing • Filmmaking',
      description: newItem.description || 'Independent creative production and editing.',
      type: (newItem.type as ExperienceItem['type']) || 'Freelance'
    };
    onAddExperienceItem(item);
    setShowAddForm(false);
    setNewItem({
      year: '2026',
      title: '',
      focus: '',
      description: '',
      type: 'Creative & Video'
    });
  };

  return (
    <section
      id="experience"
      className="relative w-full py-24 sm:py-32 bg-[#F2F2F2] text-[#1A1A1A] overflow-hidden border-t-2 border-[#1A1A1A] gsap-section-reveal"
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-10 pb-4 border-b border-[#1A1A1A]">
          <span className="font-mono text-xs tracking-[0.3em] uppercase opacity-50 font-bold">
            04 // CHRONOLOGY &amp; LAB
          </span>
          <span className="font-mono text-xs opacity-40">[STRUCTURAL TRAJECTORY]</span>
        </div>

        {/* Section Layout: Podium Portrait + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading + Podium Photo (IMAGE 3) */}
          <div className="lg:col-span-5 flex flex-col">
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-[#1A1A1A] leading-[0.9] select-none mb-8">
              <span className="block uppercase">
                EXPERIENCE
              </span>
              <span className="font-serif-display italic block font-light text-[#1A1A1A]/80">
                THAT SHAPED
              </span>
              <span className="block uppercase">
                THE WORK
              </span>
            </h2>

            {/* Podium Portrait Card (IMAGE 3) */}
            <div className="relative group overflow-hidden border-2 border-[#1A1A1A] bg-[#1A1A1A] p-2 shadow-[6px_6px_0px_#1A1A1A] max-w-md">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1A1A]">
                <img
                  src={assets.experiencePodium}
                  alt="Saksham Tiwari speaking at a podium in a navy blue suit and white shirt"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Corner bracket */}
                <div className="absolute top-0 right-0 w-12 h-12 border-l border-b border-[#F2F2F2] opacity-40 pointer-events-none" />

                {/* Viewfinder metadata overlay */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono text-[#F2F2F2] tracking-widest pointer-events-none bg-[#1A1A1A]/80 px-2 py-1">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Mic className="w-3 h-3 text-[#F2F2F2]" />
                    SPEAKER // PRESENTER
                  </span>
                  <span>STAGE COLLABORATION</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-3 bg-[#1A1A1A]/90 text-[#F2F2F2] pointer-events-none">
                  <span className="block text-[8px] font-mono tracking-[0.25em] text-[#F2F2F2]/60 uppercase">
                    LEADERSHIP &amp; VOICE
                  </span>
                  <p className="font-serif-display italic text-sm text-[#F2F2F2]">
                    Communicating vision clearly to clients, teams &amp; audiences.
                  </p>
                </div>
              </div>
            </div>

            {/* Disciplines notice */}
            <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-mono">
              <span className="px-3 py-1 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]">
                • FREELANCE PROJECTS
              </span>
              <span className="px-3 py-1 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]">
                • CLIENT COLLABORATIONS
              </span>
              <span className="px-3 py-1 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]">
                • COLLEGE &amp; EVENTS
              </span>
            </div>
          </div>

          {/* Right Column: Editable Timeline */}
          <div className="lg:col-span-7 flex flex-col lg:border-l-2 lg:border-[#1A1A1A] lg:pl-10">
            
            <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-[#1A1A1A]">
              <span className="font-mono text-xs tracking-widest uppercase font-bold text-[#1A1A1A]">
                CHRONOLOGICAL MILESTONES
              </span>
              {isOwner && (
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border-2 border-[#1A1A1A] bg-[#1A1A1A] text-[#F2F2F2] hover:bg-transparent hover:text-[#1A1A1A] text-xs font-mono font-bold uppercase transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddForm ? 'Cancel' : 'Add Milestone Slot'}</span>
                </button>
              )}
            </div>

            {/* Quick Add Form (Owner Only) */}
            {isOwner && showAddForm && (
              <form
                onSubmit={handleAddSubmit}
                className="mb-8 p-6 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] space-y-3 text-xs"
              >
                <h4 className="font-mono text-xs tracking-widest uppercase font-bold text-[#1A1A1A]">
                  Add Milestone / Experience
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[#1A1A1A]/70 mb-1 font-mono">Year</label>
                    <input
                      type="text"
                      value={newItem.year}
                      onChange={(e) => setNewItem({ ...newItem, year: e.target.value })}
                      className="w-full px-3 py-2 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A] font-mono"
                      placeholder="2026"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[#1A1A1A]/70 mb-1 font-mono">Title / Project</label>
                    <input
                      type="text"
                      value={newItem.title}
                      onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                      className="w-full px-3 py-2 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A]"
                      placeholder="Commercial Video Project"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#1A1A1A]/70 mb-1 font-mono">Focus / Roles</label>
                    <input
                      type="text"
                      value={newItem.focus}
                      onChange={(e) => setNewItem({ ...newItem, focus: e.target.value })}
                      className="w-full px-3 py-2 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A]"
                      placeholder="Editing • Sound • Color"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1A1A1A]/70 mb-1 font-mono">Category Type</label>
                    <select
                      value={newItem.type}
                      onChange={(e) => setNewItem({ ...newItem, type: e.target.value as ExperienceItem['type'] })}
                      className="w-full px-3 py-2 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A]"
                    >
                      <option value="Creative & Video">Creative &amp; Video</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Collab / Event">Collab / Event</option>
                      <option value="Exploration">Exploration</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/70 mb-1 font-mono">Description</label>
                  <textarea
                    rows={2}
                    value={newItem.description}
                    onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                    className="w-full px-3 py-2 bg-[#F2F2F2] border border-[#1A1A1A] text-[#1A1A1A]"
                    placeholder="Brief description of the work and results..."
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#1A1A1A] text-[#F2F2F2] border border-[#1A1A1A] font-mono font-bold text-xs uppercase hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
                >
                  Save to Timeline
                </button>
              </form>
            )}

            {/* Timeline Stream (Geometric Balance) */}
            <div className="relative pl-6 space-y-10 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#1A1A1A]">
              {experience.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Geometric 45-deg diamond marker */}
                  <div className="absolute -left-[30px] top-1.5 w-3 h-3 bg-[#1A1A1A] rotate-45 border-2 border-[#F2F2F2] group-hover:scale-125 transition-transform" />

                  {/* Year & Badge */}
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-mono text-2xl font-bold text-[#1A1A1A]">
                      {item.year}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#FFFFFF] border border-[#1A1A1A] text-[10px] font-mono font-bold uppercase">
                      {item.type}
                    </span>
                  </div>

                  {/* Title & Focus */}
                  <h3 className="text-xl font-bold uppercase tracking-tight text-[#1A1A1A] group-hover:opacity-70 transition-opacity">
                    {item.title}
                  </h3>
                  <div className="text-xs font-mono font-bold text-[#1A1A1A]/70 mb-2">
                    {item.focus}
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
