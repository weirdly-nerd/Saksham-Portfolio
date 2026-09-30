import React from 'react';
import { Plus, Camera, LogOut, ShieldCheck } from 'lucide-react';

interface OwnerStatusBarProps {
  isOwner: boolean;
  onOpenPostWork: () => void;
  onOpenAssetManager: () => void;
  onLogout: () => void;
}

export default function OwnerStatusBar({
  isOwner,
  onOpenPostWork,
  onOpenAssetManager,
  onLogout
}: OwnerStatusBarProps) {
  if (!isOwner) return null;

  return (
    <aside
      aria-label="Owner Studio Controls"
      className="fixed bottom-4 left-4 z-40 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] shadow-[4px_4px_0px_#FFFFFF] p-1.5 flex items-center gap-2 font-mono text-[11px] animate-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-center gap-1.5 px-2 py-1 bg-green-950/80 border border-green-500/40 text-green-400 font-bold uppercase tracking-wider">
        <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
        <span className="hidden sm:inline">OWNER ACCESS</span>
      </div>

      <button
        type="button"
        onClick={onOpenPostWork}
        className="px-2.5 py-1 bg-[#F2F2F2] text-[#1A1A1A] hover:bg-white font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
      >
        <Plus className="w-3 h-3" />
        <span>Post Work</span>
      </button>

      <button
        type="button"
        onClick={onOpenAssetManager}
        className="px-2.5 py-1 bg-[#2A2A2A] text-[#F2F2F2] hover:bg-[#3A3A3A] font-bold uppercase tracking-wider flex items-center gap-1 transition-colors hidden sm:flex"
      >
        <Camera className="w-3 h-3" />
        <span>Photos</span>
      </button>

      <button
        type="button"
        onClick={onLogout}
        title="Lock portfolio and exit owner mode"
        className="px-2 py-1 bg-transparent text-red-400 hover:text-red-300 hover:bg-red-950/30 font-bold uppercase tracking-wider flex items-center gap-1 transition-colors border border-red-500/30"
      >
        <LogOut className="w-3 h-3" />
        <span className="hidden md:inline">Lock / Exit</span>
      </button>
    </aside>
  );
}
