import React, { useState } from 'react';
import { Lock, Unlock, X, Check, AlertCircle, Key, ShieldCheck } from 'lucide-react';

interface OwnerAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  isOwner: boolean;
  onSetOwner: (status: boolean) => void;
}

const VALID_PASSCODES = ['saksham2026', '6262680497', 'admin', 'saksham'];

export default function OwnerAccessModal({
  isOpen,
  onClose,
  isOwner,
  onSetOwner
}: OwnerAccessModalProps) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = passcode.trim().toLowerCase();

    if (VALID_PASSCODES.includes(clean)) {
      setErrorMsg('');
      setSuccessMsg('Access Granted! Creator & Edit Studio Unlocked.');
      onSetOwner(true);
      localStorage.setItem('saksham_portfolio_owner', 'true');
      setTimeout(() => {
        setSuccessMsg('');
        setPasscode('');
        onClose();
      }, 1000);
    } else {
      setErrorMsg('Incorrect owner passcode. Please check your credentials.');
      setPasscode('');
    }
  };

  const handleLogout = () => {
    onSetOwner(false);
    localStorage.removeItem('saksham_portfolio_owner');
    setSuccessMsg('Logged out. Public visitor view restored.');
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/85 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] text-[#1A1A1A] p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#1A1A1A] pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#1A1A1A] text-[#F2F2F2] flex items-center justify-center">
              {isOwner ? <ShieldCheck className="w-4 h-4 text-green-400" /> : <Lock className="w-4 h-4" />}
            </div>
            <div>
              <span className="font-mono text-[9px] tracking-[0.25em] uppercase opacity-60 block font-bold">
                SECURITY VERIFICATION
              </span>
              <h3 className="font-mono text-sm sm:text-base font-black uppercase tracking-tight text-[#1A1A1A]">
                {isOwner ? 'OWNER ACCESS ACTIVE' : 'CREATOR OWNER ACCESS'}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close owner access modal"
            className="p-1.5 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F2F2F2] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Notifications */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-100 border border-red-500 text-red-900 text-xs font-mono flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 bg-green-100 border border-green-600 text-green-900 text-xs font-mono flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0 text-green-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {isOwner ? (
          <div className="space-y-5">
            <div className="p-4 bg-[#F2F2F2] border border-[#1A1A1A] text-xs font-mono space-y-2">
              <div className="flex items-center gap-2 text-green-700 font-bold">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>Verified as Saksham Tiwari (Owner)</span>
              </div>
              <p className="text-[#1A1A1A]/70 text-[11px] leading-relaxed">
                You currently have full owner access to upload videos, configure portfolio portraits, and edit footage.
              </p>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 bg-[#1A1A1A] text-[#F2F2F2] font-mono text-xs font-bold uppercase tracking-wider hover:bg-transparent hover:text-[#1A1A1A] border-2 border-[#1A1A1A] transition-colors"
              >
                Continue In Owner Mode
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 bg-transparent text-red-700 font-mono text-xs font-bold uppercase tracking-wider hover:bg-red-50 border border-red-300 transition-colors"
              >
                Lock Portfolio &amp; Exit Owner Mode
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-sans text-xs text-[#1A1A1A]/70 leading-relaxed">
              Editing reels, configuring portrait photographs, and posting new work is restricted to the site owner. Enter your passcode below to unlock:
            </p>

            <div>
              <label className="block text-[10px] font-mono font-bold tracking-widest uppercase mb-1 text-[#1A1A1A]">
                OWNER PASSCODE / PIN
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  autoFocus
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode..."
                  className="w-full px-3.5 py-2.5 bg-[#F9F9F9] border-2 border-[#1A1A1A] font-mono text-xs tracking-wider text-[#1A1A1A] focus:outline-none focus:bg-[#FFFFFF]"
                />
                <Key className="w-4 h-4 absolute right-3 top-3 text-[#1A1A1A]/40 pointer-events-none" />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-transparent text-[#1A1A1A] border border-[#1A1A1A] font-mono text-xs uppercase font-bold hover:bg-[#E5E5E5] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#1A1A1A] text-[#F2F2F2] border-2 border-[#1A1A1A] font-mono text-xs uppercase font-bold tracking-wider hover:bg-transparent hover:text-[#1A1A1A] transition-colors shadow-[2px_2px_0px_#1A1A1A] flex items-center gap-2"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Unlock Owner Studio</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
