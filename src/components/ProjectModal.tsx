import React, { useState, useRef } from 'react';
import { Project } from '../types';
import { SAMPLE_REEL_PRESETS } from '../data/sampleReels';
import { uploadMediaFile } from '../utils/api';
import {
  X,
  Volume2,
  VolumeX,
  Film,
  Upload,
  Sparkles,
  Trash2,
  Check,
  Loader2,
  Image as ImageIcon,
  Edit3
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onUpdateProject?: (updated: Project) => void;
  onDeleteProject?: (id: string) => void;
  isOwner?: boolean;
}

export default function ProjectModal({
  project,
  onClose,
  onUpdateProject,
  onDeleteProject,
  isOwner = false
}: ProjectModalProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Project>>({});
  const [isUploading, setIsUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const videoFileInputRef = useRef<HTMLInputElement>(null);
  const thumbFileInputRef = useRef<HTMLInputElement>(null);

  if (!project) return null;

  const currentForm = { ...project, ...editForm };

  const handleEditSave = () => {
    if (onUpdateProject) {
      onUpdateProject({ ...project, ...editForm });
    }
    setEditMode(false);
    setStatusMsg('Saved changes successfully!');
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to remove "${project.title}" from your archive?`)) {
      if (onDeleteProject) {
        onDeleteProject(project.id);
      }
      onClose();
    }
  };

  // Direct video file replacement
  const handleVideoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatusMsg('Uploading video file to server...');

    try {
      const res = await uploadMediaFile(file, (pct) => {
        setStatusMsg(`Fast uploading video... ${pct}%`);
      });
      if (res) {
        setEditForm((prev) => ({
          ...prev,
          videoUrl: res.url,
          isEmbed: false
        }));
        setStatusMsg('Video uploaded! Click "Save Changes" to finalize.');
      }
    } catch (err) {
      console.error('Failed to replace video', err);
      setStatusMsg('Video upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  // Direct thumbnail file replacement
  const handleThumbFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setStatusMsg('Uploading thumbnail image...');

    try {
      const res = await uploadMediaFile(file);
      if (res) {
        setEditForm((prev) => ({
          ...prev,
          thumbnail: res.url
        }));
        setStatusMsg('Thumbnail uploaded!');
      }
    } catch (err) {
      console.error('Failed to replace thumbnail', err);
    } finally {
      setIsUploading(false);
    }
  };

  // Quick preset replacement
  const handleApplyPreset = (presetId: string) => {
    const found = SAMPLE_REEL_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setEditForm((prev) => ({
        ...prev,
        videoUrl: found.videoUrl,
        thumbnail: found.thumbnail,
        duration: found.duration,
        aspectRatio: found.aspectRatio,
        category: found.category,
        colorGradingNote: found.colorGradingNote,
        soundDesignNote: found.soundDesignNote
      }));
      setStatusMsg(`Loaded ${found.name} preset!`);
    }
  };

  // Player link checks
  const activeVideoUrl = currentForm.videoUrl || '';
  const isYouTube =
    activeVideoUrl.includes('youtube.com') ||
    activeVideoUrl.includes('youtu.be') ||
    activeVideoUrl.includes('youtube-nocookie.com');
  const isVimeo = activeVideoUrl.includes('vimeo.com') || activeVideoUrl.includes('player.vimeo.com');
  const isInstagram = activeVideoUrl.includes('instagram.com');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1A1A1A]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[12px_12px_0px_#1A1A1A] overflow-hidden my-auto text-[#1A1A1A]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-[#1A1A1A] bg-[#F2F2F2]">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-[10px] tracking-wider uppercase font-bold">
              {project.category}
            </span>
            <span
              className={`px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase font-bold border border-[#1A1A1A] ${
                currentForm.aspectRatio === '9:16'
                  ? 'bg-[#EAB308] text-black font-extrabold shadow-[2px_2px_0px_#1A1A1A]'
                  : 'bg-[#1A1A1A] text-[#F2F2F2]'
              }`}
            >
              {currentForm.aspectRatio === '9:16' ? '9:16 REEL' : '16:9 WIDE'}
            </span>
            <span className="font-mono text-xs text-[#1A1A1A]/60 hidden sm:inline">
              {project.year} • {project.duration}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {isOwner && (
              <button
                onClick={() => {
                  setEditMode(!editMode);
                  setEditForm(project);
                }}
                className="px-3 py-1.5 text-xs font-mono font-bold uppercase border-2 border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors flex items-center gap-1.5"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{editMode ? 'Exit Editor' : 'Edit / Replace Video'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Close project modal"
              className="p-1.5 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Status Message Notification */}
        {statusMsg && (
          <div className="px-6 py-2 bg-[#1A1A1A] text-[#F2F2F2] text-xs font-mono flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-green-400" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          
          {/* Easy Video Editor Panel (Owner Only) */}
          {isOwner && editMode && (
            <div className="mb-6 p-5 bg-[#F2F2F2] border-2 border-[#1A1A1A] space-y-5 text-xs font-mono shadow-[4px_4px_0px_#1A1A1A]">
              <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  <h4 className="text-sm font-bold tracking-wider uppercase text-[#1A1A1A]">
                    WORKING EDIT SUITE — REPLACE FOOTAGE &amp; SPECS
                  </h4>
                </div>
                {onDeleteProject && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="text-red-700 hover:text-red-900 font-mono text-xs flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Project</span>
                  </button>
                )}
              </div>

              {/* Direct Buttons to replace media */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* 1. Upload Local Video Button */}
                <div>
                  <input
                    ref={videoFileInputRef}
                    type="file"
                    accept="video/*"
                    onChange={handleVideoFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => videoFileInputRef.current?.click()}
                    disabled={isUploading}
                    className="w-full py-3 px-3 bg-[#FFFFFF] border-2 border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors flex items-center justify-center gap-2 font-bold uppercase shadow-[2px_2px_0px_#1A1A1A]"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Video File</span>
                  </button>
                  <p className="text-[10px] text-[#1A1A1A]/60 mt-1 text-center">
                    Select MP4/MOV from device
                  </p>
                </div>

                {/* 2. Upload Local Thumbnail Button */}
                <div>
                  <input
                    ref={thumbFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleThumbFileChange}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => thumbFileInputRef.current?.click()}
                    disabled={isUploading}
                    className="w-full py-3 px-3 bg-[#FFFFFF] border-2 border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors flex items-center justify-center gap-2 font-bold uppercase shadow-[2px_2px_0px_#1A1A1A]"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Upload Cover Photo</span>
                  </button>
                  <p className="text-[10px] text-[#1A1A1A]/60 mt-1 text-center">
                    Custom thumbnail poster
                  </p>
                </div>

                {/* 3. Preset Selector */}
                <div>
                  <select
                    onChange={(e) => handleApplyPreset(e.target.value)}
                    defaultValue=""
                    className="w-full py-3 px-3 bg-[#FFFFFF] border-2 border-[#1A1A1A] font-bold uppercase shadow-[2px_2px_0px_#1A1A1A] text-xs font-mono text-[#1A1A1A]"
                  >
                    <option value="" disabled>
                      Load Sample Preset Reel...
                    </option>
                    {SAMPLE_REEL_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.aspectRatio})
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-[#1A1A1A]/60 mt-1 text-center">
                    1-Click sample footage
                  </p>
                </div>

              </div>

              {/* Title & Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[#1A1A1A]/70 mb-1">Project Title</label>
                  <input
                    type="text"
                    value={editForm.title ?? project.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/70 mb-1">Format</label>
                  <select
                    value={editForm.aspectRatio ?? project.aspectRatio}
                    onChange={(e) => setEditForm({ ...editForm, aspectRatio: e.target.value as any })}
                    className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]"
                  >
                    <option value="9:16">9:16 Vertical Reel</option>
                    <option value="16:9">16:9 Widescreen</option>
                    <option value="4:5">4:5 Portrait</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1A1A1A]/70 mb-1">Duration</label>
                  <input
                    type="text"
                    value={editForm.duration ?? project.duration}
                    onChange={(e) => setEditForm({ ...editForm, duration: e.target.value })}
                    placeholder="00:30"
                    className="w-full px-3 py-2 bg-[#FFFFFF] border border-[#1A1A1A] text-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-transparent text-[#1A1A1A] border border-[#1A1A1A] font-bold uppercase text-xs hover:bg-[#E5E5E5] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleEditSave}
                  disabled={isUploading}
                  className="px-6 py-2.5 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-bold text-xs uppercase hover:bg-transparent hover:text-[#1A1A1A] transition-colors shadow-[2px_2px_0px_#1A1A1A] flex items-center gap-1.5"
                >
                  {isUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  <span>Save All Changes</span>
                </button>
              </div>

            </div>
          )}

          {/* Video Player Area with Exact 9:16 or 16:9 Aspect Ratio */}
          {(() => {
            const isVertical = currentForm.aspectRatio === '9:16';

            return (
              <div className="w-full flex flex-col items-center justify-center p-3 sm:p-5 bg-[#EBEBEB] border-2 border-[#1A1A1A] mb-6 shadow-inner">
                {/* Ratio Header & Quick Toggle Bar */}
                <div className={`w-full flex items-center justify-between mb-3 px-1 text-xs font-mono font-bold ${
                  isVertical ? 'max-w-[360px]' : 'w-full'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isVertical ? 'bg-amber-500 animate-pulse' : 'bg-blue-500'}`} />
                    <span className="text-[#1A1A1A] uppercase tracking-wider text-[11px]">
                      {isVertical ? '9:16 Vertical Reel Player' : '16:9 Widescreen Cinema Player'}
                    </span>
                  </div>

                  {/* Ratio Switcher */}
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-[#1A1A1A]/50 uppercase mr-1 hidden sm:inline">Ratio:</span>
                    <button
                      type="button"
                      onClick={() => setEditForm((prev) => ({ ...prev, aspectRatio: '9:16' }))}
                      className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold border border-[#1A1A1A] transition-colors ${
                        isVertical
                          ? 'bg-[#EAB308] text-black font-extrabold shadow-[2px_2px_0px_#1A1A1A]'
                          : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#D5D5D5]'
                      }`}
                    >
                      9:16 REEL
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditForm((prev) => ({ ...prev, aspectRatio: '16:9' }))}
                      className={`px-2 py-0.5 text-[10px] font-mono uppercase font-bold border border-[#1A1A1A] transition-colors ${
                        !isVertical
                          ? 'bg-[#1A1A1A] text-[#F2F2F2] font-extrabold shadow-[2px_2px_0px_#1A1A1A]'
                          : 'bg-[#FFFFFF] text-[#1A1A1A] hover:bg-[#D5D5D5]'
                      }`}
                    >
                      16:9 WIDE
                    </button>
                  </div>
                </div>

                {/* Exact Aspect Ratio Player Box */}
                <div
                  className={`relative overflow-hidden bg-[#0A0A0A] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] flex items-center justify-center ${
                    isVertical
                      ? 'w-full max-w-[360px] aspect-[9/16] max-h-[72vh]'
                      : 'w-full aspect-[16/9] max-h-[68vh]'
                  }`}
                >
                  {activeVideoUrl ? (
                    isInstagram ? (
                      <iframe
                        src={
                          activeVideoUrl.includes('/embed')
                            ? activeVideoUrl
                            : `${activeVideoUrl.replace(/\/+$/, '')}/embed`
                        }
                        title={project.title}
                        className="w-full h-full border-none"
                        allowTransparency
                        allow="encrypted-media"
                      />
                    ) : isYouTube ? (
                      <iframe
                        src={activeVideoUrl}
                        title={project.title}
                        className="w-full h-full border-none"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : isVimeo ? (
                      <iframe
                        src={activeVideoUrl}
                        title={project.title}
                        className="w-full h-full border-none"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="relative w-full h-full flex items-center justify-center bg-black">
                        <video
                          src={activeVideoUrl}
                          poster={currentForm.thumbnail}
                          autoPlay
                          loop
                          muted={isMuted}
                          playsInline
                          controls
                          className={`w-full h-full ${isVertical ? 'object-cover' : 'object-contain'}`}
                        />
                        {/* Floating Audio Status Pill */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2 bg-[#1A1A1A]/90 backdrop-blur-sm border border-[#F2F2F2]/30 text-[#F2F2F2] text-xs font-mono pointer-events-auto">
                          <button
                            onClick={() => setIsMuted(!isMuted)}
                            className="p-1 hover:opacity-75 flex items-center gap-1.5"
                            aria-label={isMuted ? 'Unmute' : 'Mute'}
                          >
                            {isMuted ? (
                              <VolumeX className="w-4 h-4 text-red-400" />
                            ) : (
                              <Volume2 className="w-4 h-4 text-green-400" />
                            )}
                            <span className="text-[10px] font-bold">
                              {isMuted ? 'MUTED' : 'AUDIO ON'}
                            </span>
                          </button>
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-black/60 border border-white/20">
                            {isVertical ? '9:16 REEL' : '16:9 CINEMA'}
                          </span>
                        </div>
                      </div>
                    )
                  ) : (
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#1A1A1A] text-[#F2F2F2]">
                      <Film className="w-12 h-12 text-[#F2F2F2]/60 mb-3" />
                      <h4 className="text-xl font-bold uppercase tracking-tight mb-1">
                        {project.title}
                      </h4>
                      <p className="text-xs text-[#F2F2F2]/60 max-w-sm mb-4 font-mono">
                        No video attached yet. Click below to upload a video file or pick a preset reel.
                      </p>
                      <button
                        onClick={() => setEditMode(true)}
                        className="px-5 py-2.5 bg-[#F2F2F2] text-[#1A1A1A] font-mono text-xs uppercase font-bold border border-[#F2F2F2] hover:bg-transparent hover:text-[#F2F2F2] transition-colors"
                      >
                        Attach Video File Now
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* Project Details Below Video */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <h3 className="text-2xl font-black uppercase tracking-tight text-[#1A1A1A] mb-2">
                {currentForm.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-normal mb-4">
                {currentForm.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {currentForm.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#F2F2F2] border border-[#1A1A1A] text-[10px] font-mono text-[#1A1A1A]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Post-Production Specs */}
            <div className="lg:col-span-4 p-4 bg-[#F2F2F2] border-2 border-[#1A1A1A] space-y-3 text-xs font-mono">
              <span className="text-[10px] tracking-widest uppercase block font-bold opacity-60">
                POST-PRODUCTION SPECS
              </span>

              {currentForm.colorGradingNote && (
                <div>
                  <span className="text-[10px] opacity-50 uppercase block">Color Grade</span>
                  <p className="text-[11px] leading-snug font-sans">{currentForm.colorGradingNote}</p>
                </div>
              )}

              {currentForm.soundDesignNote && (
                <div>
                  <span className="text-[10px] opacity-50 uppercase block">Sound Design</span>
                  <p className="text-[11px] leading-snug font-sans">{currentForm.soundDesignNote}</p>
                </div>
              )}

              <div className="pt-2 border-t border-[#1A1A1A] flex items-center justify-between text-[10px]">
                <span className="opacity-50">CLIENT / TYPE:</span>
                <span className="font-bold">{currentForm.client || 'Creative Spec'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
