import React, { useState } from 'react';
import { AssetMap } from '../types';
import { saveCustomAssets, DEFAULT_ASSETS } from '../data/assets';
import { uploadMediaFile } from '../utils/api';
import { X, Upload, Check, RefreshCw, Image as ImageIcon, Loader2 } from 'lucide-react';

interface AssetManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentAssets: AssetMap;
  onAssetsUpdated: (newAssets: AssetMap) => void;
}

interface SlotConfig {
  key: keyof AssetMap;
  label: string;
  section: string;
  description: string;
  photoPromptReference: string;
}

const ASSET_SLOTS: SlotConfig[] = [
  {
    key: 'heroGoldenHour',
    label: 'Hero Portrait',
    section: 'Hero Section (Image 2)',
    description: 'Saksham wearing a white jacket and sunglasses against warm golden-hour city background.',
    photoPromptReference: 'IMAGE 2: White Jacket & Sunglasses at Golden Hour'
  },
  {
    key: 'aboutSweater',
    label: 'Studio Portrait',
    section: 'Who I Am / About (Image 4)',
    description: 'Saksham wearing a cream/off-white quarter-zip sweater in warm studio lighting.',
    photoPromptReference: 'IMAGE 4: Cream Sweater Studio Portrait'
  },
  {
    key: 'experiencePodium',
    label: 'Podium / Stage Portrait',
    section: 'Experience Section (Image 3)',
    description: 'Saksham wearing a dark blue suit and white shirt standing at a podium/microphone.',
    photoPromptReference: 'IMAGE 3: Navy Suit at Podium / Microphone'
  },
  {
    key: 'identityBlazer',
    label: 'Blazer Portrait',
    section: 'Behind The Edit Section (Image 5)',
    description: 'Saksham wearing a blazer and black shirt in a warm cinematic portrait.',
    photoPromptReference: 'IMAGE 5: Blazer & Black Shirt Portrait'
  },
  {
    key: 'skylineEvening',
    label: 'City Skyline Visual',
    section: 'Background & Atmosphere (Image 1)',
    description: 'Cinematic city skyline with buildings illuminated in red during a dark evening.',
    photoPromptReference: 'IMAGE 1: City Skyline with Red Illuminations'
  }
];

export default function AssetManagerModal({
  isOpen,
  onClose,
  currentAssets,
  onAssetsUpdated
}: AssetManagerModalProps) {
  const [editingAssets, setEditingAssets] = useState<AssetMap>(currentAssets);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleFileUpload = async (key: keyof AssetMap, file: File) => {
    setUploadingSlot(key);
    try {
      const res = await uploadMediaFile(file);
      if (res && res.url) {
        const updated = { ...editingAssets, [key]: res.url };
        setEditingAssets(updated);
        saveCustomAssets({ [key]: res.url });
        onAssetsUpdated(updated);
        setSuccessMsg(`Updated ${key} photograph successfully!`);
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      console.error('Failed to upload image', err);
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSaveAll = () => {
    saveCustomAssets(editingAssets);
    onAssetsUpdated(editingAssets);
    setSuccessMsg('All portraits and assets saved to your portfolio!');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1200);
  };

  const handleResetDefaults = () => {
    setEditingAssets(DEFAULT_ASSETS);
    saveCustomAssets(DEFAULT_ASSETS);
    onAssetsUpdated(DEFAULT_ASSETS);
    setSuccessMsg('Reset to default cinematic photographs.');
    setTimeout(() => setSuccessMsg(''), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1A1A1A]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[12px_12px_0px_#1A1A1A] overflow-hidden my-auto text-[#1A1A1A]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-[#1A1A1A] bg-[#F2F2F2]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[#1A1A1A]">
                PORTFOLIO PHOTOGRAPHS &amp; ASSETS
              </h3>
              <p className="font-mono text-[10px] uppercase tracking-wider opacity-60 font-bold">
                5 DESIGNATED PHOTOGRAPHIC SLOTS (OWNER ACCESS ONLY)
              </p>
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

        {/* Success Alert */}
        {successMsg && (
          <div className="mx-6 mt-4 p-3 bg-[#1A1A1A] text-[#F2F2F2] text-xs font-mono flex items-center gap-2">
            <Check className="w-4 h-4 text-green-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Content list */}
        <div className="p-6 max-h-[65vh] overflow-y-auto space-y-6">
          <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed">
            Saksham, you can replace any photographic slot below with your local photograph directly from your computer or phone. Uploads are stored on your server and immediately reflected across your portfolio.
          </p>

          <div className="space-y-4">
            {ASSET_SLOTS.map((slot) => {
              const currentSrc = editingAssets[slot.key];
              const isSlotUploading = uploadingSlot === slot.key;

              return (
                <div
                  key={slot.key}
                  className="p-4 bg-[#F2F2F2] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                >
                  {/* Thumbnail preview */}
                  <div className="sm:col-span-3">
                    <div className="relative aspect-[4/3] overflow-hidden border border-[#1A1A1A] bg-black">
                      <img
                        src={currentSrc}
                        alt={slot.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black text-[8px] font-mono text-white font-bold">
                        ACTIVE PHOTO
                      </span>
                    </div>
                  </div>

                  {/* Slot Details & Upload */}
                  <div className="sm:col-span-9 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-tight text-[#1A1A1A]">
                        {slot.label}
                      </h4>
                      <span className="font-mono text-[10px] opacity-60 font-bold">
                        {slot.section}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#1A1A1A]/70 font-sans leading-tight">
                      {slot.description}
                    </p>

                    <div className="pt-2">
                      <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1A1A1A] text-[#F2F2F2] text-xs font-mono font-bold cursor-pointer hover:bg-transparent hover:text-[#1A1A1A] border-2 border-[#1A1A1A] transition-colors shadow-[2px_2px_0px_#1A1A1A]">
                        {isSlotUploading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Uploading photo...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-3.5 h-3.5" />
                            <span>Choose &amp; Upload New Photo</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isSlotUploading}
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFileUpload(slot.key, file);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t-2 border-[#1A1A1A] bg-[#F2F2F2] flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#1A1A1A]/60 hover:text-red-600 font-bold transition-colors uppercase"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#1A1A1A] text-xs font-mono font-bold uppercase hover:bg-[#E5E5E5]"
            >
              Close
            </button>
            <button
              onClick={handleSaveAll}
              className="px-5 py-2 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-transparent hover:text-[#1A1A1A] transition-colors"
            >
              Save All Changes
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
