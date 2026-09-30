import React, { useState, useRef } from 'react';
import { Project, ProjectCategory } from '../types';
import { SAMPLE_REEL_PRESETS, SampleReelPreset } from '../data/sampleReels';
import { uploadMediaFile } from '../utils/api';
import {
  X,
  Upload,
  Film,
  Sparkles,
  Check,
  Play,
  Clock,
  Layers,
  FileVideo,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';

interface PostWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProjectAdded: (project: Project) => void;
  nextSlotNumber: number;
}

type TabType = 'upload' | 'preset';

export default function PostWorkModal({
  isOpen,
  onClose,
  onProjectAdded,
  nextSlotNumber
}: PostWorkModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>('upload');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Tab 1: Direct File Upload State
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string>('');
  const [selectedThumbFile, setSelectedThumbFile] = useState<File | null>(null);
  const [thumbPreviewUrl, setThumbPreviewUrl] = useState<string>('');
  const [title, setTitle] = useState(`PROJECT 0${nextSlotNumber} — NEW REEL`);
  const [category, setCategory] = useState<Exclude<ProjectCategory, 'ALL'>>('REELS');
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('9:16');
  const [duration, setDuration] = useState('00:30');
  const [client, setClient] = useState('@cinemawithsakshamm');
  const [description, setDescription] = useState(
    'Dynamic vertical short-form edit with frame-accurate pacing, color grade, and sound design.'
  );
  const [tagsInput, setTagsInput] = useState('Reel, Speed Ramp, Color Grade');

  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const hiddenVideoRef = useRef<HTMLVideoElement>(null);

  if (!isOpen) return null;

  // Handle local video selection
  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedVideoFile(file);
      const objectUrl = URL.createObjectURL(file);
      setVideoPreviewUrl(objectUrl);

      // Auto-detect duration and dimensions
      const tempVideo = document.createElement('video');
      tempVideo.src = objectUrl;
      tempVideo.onloadedmetadata = () => {
        const isVertical = tempVideo.videoHeight > tempVideo.videoWidth;
        setAspectRatio(isVertical ? '9:16' : '16:9');
        if (isVertical) {
          setCategory('REELS');
        }

        const mins = Math.floor(tempVideo.duration / 60);
        const secs = Math.floor(tempVideo.duration % 60);
        const formattedDuration = `0${mins}:${secs < 10 ? '0' : ''}${secs}`;
        if (!isNaN(tempVideo.duration) && tempVideo.duration > 0) {
          setDuration(formattedDuration);
        }

        // Try generating automatic thumbnail from frame 1
        setTimeout(() => {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = tempVideo.videoWidth || 720;
            canvas.height = tempVideo.videoHeight || 1280;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              ctx.drawImage(tempVideo, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
              if (!thumbPreviewUrl) {
                setThumbPreviewUrl(dataUrl);
              }
            }
          } catch (err) {
            console.warn('Canvas snapshot skipped', err);
          }
        }, 500);
      };
    }
  };

  // Handle local thumbnail selection
  const handleThumbSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedThumbFile(file);
      const objectUrl = URL.createObjectURL(file);
      setThumbPreviewUrl(objectUrl);
    }
  };

  // Submit direct file upload
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setUploadProgress(0);
    setUploadPhase('Preparing file transfer...');

    try {
      let finalVideoUrl = videoPreviewUrl;
      let finalThumbUrl = thumbPreviewUrl;

      // 1. Upload video file to backend with real progress
      if (selectedVideoFile) {
        setUploadPhase(`Uploading video (${Math.round(selectedVideoFile.size / (1024 * 1024))} MB)...`);
        const uploadedVideo = await uploadMediaFile(selectedVideoFile, (pct) => {
          setUploadProgress(pct);
          setUploadPhase(`Uploading video... ${pct}%`);
        });
        if (uploadedVideo) {
          finalVideoUrl = uploadedVideo.url;
        }
      }

      // 2. Upload thumbnail file to backend
      if (selectedThumbFile) {
        setUploadPhase('Uploading cover photo...');
        const uploadedThumb = await uploadMediaFile(selectedThumbFile);
        if (uploadedThumb) {
          finalThumbUrl = uploadedThumb.url;
        }
      } else if (!finalThumbUrl) {
        finalThumbUrl =
          aspectRatio === '9:16'
            ? 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?q=80&w=900&auto=format&fit=crop'
            : 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1200&auto=format&fit=crop';
      }

      setUploadPhase('Finalizing post...');

      const tags = tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const newProject: Project = {
        id: `proj-${Date.now()}`,
        title: title.trim() || `PROJECT 0${nextSlotNumber} — REEL`,
        category,
        year: new Date().getFullYear().toString(),
        duration: duration || '00:30',
        client: client || '@cinemawithsakshamm',
        aspectRatio,
        thumbnail: finalThumbUrl,
        videoUrl: finalVideoUrl,
        description: description || 'New video edit uploaded to archive.',
        tags: tags.length > 0 ? tags : ['Reel', 'Video Edit'],
        colorGradingNote: 'Color graded for high visual retention and impact',
        soundDesignNote: 'Synchronized audio mix with punchy acoustic hits'
      };

      onProjectAdded(newProject);
      setSuccessMessage('Video successfully posted to your archive!');
      setTimeout(() => {
        setSuccessMessage('');
        onClose();
      }, 1200);
    } catch (err) {
      console.error('Error posting video', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Instant 1-Click Preset Selection
  const handleSelectPreset = (preset: SampleReelPreset) => {
    setIsSubmitting(true);
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: `PROJECT 0${nextSlotNumber} — ${preset.name.toUpperCase()}`,
      category: preset.category,
      year: new Date().getFullYear().toString(),
      duration: preset.duration,
      client: preset.client,
      aspectRatio: preset.aspectRatio,
      thumbnail: preset.thumbnail,
      videoUrl: preset.videoUrl,
      description: preset.description,
      tags: preset.tags,
      colorGradingNote: preset.colorGradingNote,
      soundDesignNote: preset.soundDesignNote
    };

    onProjectAdded(newProject);
    setSuccessMessage(`Posted "${preset.name}" to archive!`);
    setTimeout(() => {
      setSuccessMessage('');
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1A1A1A]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[12px_12px_0px_#1A1A1A] overflow-hidden my-auto text-[#1A1A1A]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-[#1A1A1A] bg-[#F2F2F2]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center font-mono text-xs font-bold">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase opacity-60 font-bold">
                  CREATOR STUDIO PIPELINE
                </span>
                <span className="px-2 py-0.2 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-[9px] font-bold">
                  EASY POST
                </span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-[#1A1A1A]">
                POST NEW WORK &amp; VIDEO
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Success Alert Banner */}
        {successMessage && (
          <div className="p-3 bg-[#1A1A1A] text-[#F2F2F2] text-xs font-mono flex items-center justify-center gap-2 border-b border-[#1A1A1A]">
            <Check className="w-4 h-4 text-green-400" />
            <span className="font-bold tracking-wider uppercase">{successMessage}</span>
          </div>
        )}

        {/* Method Selector Tabs */}
        <div className="flex border-b-2 border-[#1A1A1A] bg-[#EBEBEB]">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-3 px-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 border-r border-[#1A1A1A] transition-all ${
              activeTab === 'upload'
                ? 'bg-[#FFFFFF] text-[#1A1A1A] shadow-inner border-b-2 border-b-transparent -mb-[2px]'
                : 'bg-[#F2F2F2] text-[#1A1A1A]/70 hover:bg-[#E0E0E0]'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>1. Upload Video File</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('preset')}
            className={`flex-1 py-3 px-4 text-xs font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all ${
              activeTab === 'preset'
                ? 'bg-[#FFFFFF] text-[#1A1A1A] shadow-inner border-b-2 border-b-transparent -mb-[2px]'
                : 'bg-[#F2F2F2] text-[#1A1A1A]/70 hover:bg-[#E0E0E0]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>2. Instant Reel Presets</span>
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 max-h-[72vh] overflow-y-auto">

          {/* ======================================================== */}
          {/* TAB 1: DIRECT VIDEO UPLOAD (PHONE / COMPUTER MP4 / MOV) */}
          {/* ======================================================== */}
          {activeTab === 'upload' && (
            <form onSubmit={handleUploadSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Left: Video Dropzone & Live Preview */}
                <div className="md:col-span-6 flex flex-col gap-4">
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#1A1A1A]">
                    A. CHOOSE VIDEO OR REEL FILE
                  </span>

                  <input
                    ref={videoInputRef}
                    type="file"
                    accept="video/mp4,video/quicktime,video/webm,video/*"
                    onChange={handleVideoSelect}
                    className="hidden"
                  />

                  {videoPreviewUrl ? (
                    <div className="flex justify-center w-full">
                      <div
                        className={`relative border-2 border-[#1A1A1A] bg-[#0A0A0A] overflow-hidden flex items-center justify-center ${
                          aspectRatio === '9:16'
                            ? 'w-full max-w-[240px] aspect-[9/16] max-h-[420px]'
                            : 'w-full aspect-[16/9] max-h-[320px]'
                        }`}
                      >
                        <video
                          src={videoPreviewUrl}
                          controls
                          playsInline
                          className={`w-full h-full ${
                            aspectRatio === '9:16' ? 'object-cover' : 'object-contain'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => videoInputRef.current?.click()}
                          className="absolute top-2 right-2 px-2.5 py-1 bg-[#1A1A1A]/90 text-[#F2F2F2] border border-[#F2F2F2]/50 text-[10px] font-mono hover:bg-[#1A1A1A] transition-colors z-10"
                        >
                          Change Video
                        </button>
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#1A1A1A]/90 text-[#F2F2F2] border border-white/20 text-[9px] font-mono font-bold z-10">
                          {aspectRatio === '9:16' ? '9:16 REEL PREVIEW' : '16:9 WIDE PREVIEW'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => videoInputRef.current?.click()}
                      className="border-2 border-dashed border-[#1A1A1A] hover:bg-[#F2F2F2] cursor-pointer p-8 flex flex-col items-center justify-center text-center transition-colors min-h-[220px]"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center mb-3">
                        <Upload className="w-5 h-5" />
                      </div>
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-1">
                        Click To Select Video / Reel
                      </p>
                      <p className="font-sans text-[11px] text-[#1A1A1A]/60 max-w-xs leading-normal">
                        Supports MP4, MOV, WebM directly from your phone or laptop.
                      </p>
                    </div>
                  )}

                  {/* Thumbnail / Cover Selection */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#1A1A1A]">
                        B. COVER PHOTO (OPTIONAL)
                      </span>
                      {thumbPreviewUrl && (
                        <span className="text-[10px] font-mono text-green-700 font-bold">
                          ✓ Cover Attached
                        </span>
                      )}
                    </div>

                    <input
                      ref={thumbInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleThumbSelect}
                      className="hidden"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => thumbInputRef.current?.click()}
                        className="flex-1 py-2 px-3 border border-[#1A1A1A] text-xs font-mono uppercase font-bold hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors flex items-center justify-center gap-2"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>{thumbPreviewUrl ? 'Replace Cover Image' : 'Pick Cover Image'}</span>
                      </button>
                      {thumbPreviewUrl && (
                        <img
                          src={thumbPreviewUrl}
                          alt="Cover preview"
                          className="w-12 h-12 object-cover border border-[#1A1A1A]"
                        />
                      )}
                    </div>
                  </div>

                </div>

                {/* Right: Project Information Fields */}
                <div className="md:col-span-6 space-y-4">
                  <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#1A1A1A]">
                    C. PROJECT SPECIFICATIONS
                  </span>

                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                      Project Title
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A] focus:outline-none focus:ring-1 focus:ring-[#1A1A1A]"
                      placeholder="e.g. PROJECT 07 — GOLDEN HOUR REEL"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A] focus:outline-none"
                      >
                        <option value="REELS">REELS (Vertical)</option>
                        <option value="FILMMAKING">FILMMAKING</option>
                        <option value="EDITING">EDITING</option>
                        <option value="CINEMATIC">CINEMATIC</option>
                        <option value="SOCIAL MEDIA">SOCIAL MEDIA</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                        Format / Aspect
                      </label>
                      <select
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value as any)}
                        className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A] focus:outline-none"
                      >
                        <option value="9:16">9:16 (Vertical Reel)</option>
                        <option value="16:9">16:9 (Cinematic Widescreen)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="00:30"
                        className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                        Client / Handle
                      </label>
                      <input
                        type="text"
                        value={client}
                        onChange={(e) => setClient(e.target.value)}
                        placeholder="@cinemawithsakshamm"
                        className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                      Creative Description
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief note about the edit, visual pacing, color grading..."
                      className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-sans text-[#1A1A1A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase text-[#1A1A1A]/80 mb-1">
                      Tags (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={tagsInput}
                      onChange={(e) => setTagsInput(e.target.value)}
                      placeholder="Reel, Speed Ramp, Color Grade"
                      className="w-full px-3 py-2 bg-[#F9F9F9] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A]"
                    />
                  </div>

                </div>

              </div>

              {/* Upload Progress Bar if submitting */}
              {isSubmitting && (
                <div className="p-4 bg-[#F2F2F2] border-2 border-[#1A1A1A] space-y-2 font-mono">
                  <div className="flex items-center justify-between text-xs font-bold text-[#1A1A1A]">
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1A1A1A]" />
                      <span>{uploadPhase || 'Fast uploading to server...'}</span>
                    </span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-[#E0E0E0] border border-[#1A1A1A] overflow-hidden">
                    <div
                      className="h-full bg-[#1A1A1A] transition-all duration-150"
                      style={{ width: `${Math.max(5, uploadProgress)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Bottom Action Button */}
              <div className="pt-4 border-t-2 border-[#1A1A1A] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#1A1A1A]/60">
                  {selectedVideoFile ? `File: ${selectedVideoFile.name}` : 'Ready to post directly'}
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs font-bold uppercase tracking-wider hover:bg-transparent hover:text-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] transition-all flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Uploading &amp; Posting... {uploadProgress > 0 ? `${uploadProgress}%` : ''}</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 text-green-400" />
                      <span>Post Video to Portfolio</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

          {/* ======================================================== */}
          {/* TAB 2: INSTANT 1-CLICK PRESET REELS                      */}
          {/* ======================================================== */}
          {activeTab === 'preset' && (
            <div className="space-y-4">
              <div className="p-3 bg-[#F2F2F2] border border-[#1A1A1A] text-xs font-mono text-[#1A1A1A]/80">
                <span className="font-bold text-[#1A1A1A]">Instant Mode: </span>
                Click any reel preset below to instantly post working footage, complete with thumbnail, audio sync notes, and specs.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {SAMPLE_REEL_PRESETS.map((preset) => (
                  <div
                    key={preset.id}
                    className="border-2 border-[#1A1A1A] bg-[#FFFFFF] shadow-[4px_4px_0px_#1A1A1A] flex flex-col justify-between overflow-hidden group"
                  >
                    <div
                      className={`relative bg-[#0A0A0A] overflow-hidden ${
                        preset.aspectRatio === '9:16' ? 'aspect-[9/16]' : 'aspect-[16/9]'
                      }`}
                    >
                      <img
                        src={preset.thumbnail}
                        alt={preset.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-[9px] font-bold border border-white/20">
                        {preset.aspectRatio === '9:16' ? '9:16 REEL' : '16:9 WIDE'}
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#1A1A1A]/90 text-[#F2F2F2] font-mono text-[9px] border border-white/20">
                        {preset.duration}
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-mono text-xs font-bold uppercase tracking-tight text-[#1A1A1A] mb-1">
                          {preset.name}
                        </h4>
                        <p className="font-sans text-[11px] text-[#1A1A1A]/70 line-clamp-2 mb-3">
                          {preset.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className="w-full py-2 bg-[#1A1A1A] text-[#F2F2F2] hover:bg-transparent hover:text-[#1A1A1A] border border-[#1A1A1A] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>Post This Reel (1-Click)</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
