import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music, Sliders, Upload, Check } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState<string>('');
  const [uploadedFileName, setUploadedFileName] = useState<string>('');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthCtxRef = useRef<AudioContext | null>(null);
  const synthGainRef = useRef<GainNode | null>(null);
  const synthTimerRef = useRef<number | null>(null);

  // Web Audio Synth for warm ambient chords (breezy nostalgic mood)
  const startAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!synthCtxRef.current) {
        synthCtxRef.current = new AudioCtx();
      }

      const ctx = synthCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : volume * 0.15, ctx.currentTime);
      masterGain.connect(ctx.destination);
      synthGainRef.current = masterGain;

      // Chord progression inspired by sunny breezy warmth: Dm7 - G - Cmaj7 - Am
      const chords = [
        [146.83, 220.00, 261.63, 349.23], // Dm7
        [196.00, 246.94, 293.66, 392.00], // G
        [130.81, 196.00, 261.63, 329.63], // Cmaj7
        [110.00, 164.81, 220.00, 261.63]  // Am
      ];

      let chordIndex = 0;

      const playChord = () => {
        if (!synthCtxRef.current || !isPlaying) return;
        const currentChord = chords[chordIndex];
        const now = ctx.currentTime;

        currentChord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(750, now);

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.04, now + 0.8);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 3.8);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(masterGain);

          osc.start(now);
          osc.stop(now + 4.0);
        });

        chordIndex = (chordIndex + 1) % chords.length;
      };

      playChord();
      const interval = window.setInterval(playChord, 3800);
      synthTimerRef.current = interval;
    } catch (err) {
      console.warn('Audio synthesis fallback notice:', err);
    }
  };

  const stopAmbientSynth = () => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  };

  const togglePlay = () => {
    if (customAudioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else {
      if (isPlaying) {
        stopAmbientSynth();
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
        startAmbientSynth();
      }
    }
  };

  useEffect(() => {
    if (synthGainRef.current && synthCtxRef.current) {
      const now = synthCtxRef.current.currentTime;
      synthGainRef.current.gain.setValueAtTime(isMuted ? 0 : volume * 0.15, now);
    }
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      stopAmbientSynth();
      if (synthCtxRef.current) {
        synthCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomAudioUrl(url);
      setUploadedFileName(file.name);
      stopAmbientSynth();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative group/music z-40">
      {/* Hidden audio element for user provided track */}
      {customAudioUrl && (
        <audio
          ref={audioRef}
          src={customAudioUrl}
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      <div className="flex items-center gap-2.5 px-3 py-1.5 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] text-[#1A1A1A] transition-all">
        {/* Equalizer Wave / Music Icon */}
        <button
          onClick={togglePlay}
          id="music-play-toggle-button"
          aria-label={isPlaying ? 'Pause background audio' : 'Play background audio'}
          className="flex items-center gap-2 focus:outline-none"
        >
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-3.5 w-4">
              <span className="w-[2px] bg-[#1A1A1A] animate-[pulse_0.7s_infinite] h-3"></span>
              <span className="w-[2px] bg-[#1A1A1A] animate-[pulse_1.1s_infinite] h-2"></span>
              <span className="w-[2px] bg-[#1A1A1A] animate-[pulse_0.9s_infinite] h-3.5"></span>
              <span className="w-[2px] bg-[#1A1A1A] animate-[pulse_1.3s_infinite] h-2.5"></span>
            </div>
          ) : (
            <Music className="w-3.5 h-3.5 text-[#1A1A1A]" />
          )}

          <div className="text-left leading-none">
            <span className="block text-[8px] tracking-wider opacity-60 font-mono uppercase font-bold">
              {isPlaying ? 'NOW PLAYING' : 'MOOD AUDIO'}
            </span>
            <span className="block text-[11px] font-mono font-bold text-[#1A1A1A] truncate max-w-[120px] sm:max-w-[150px]">
              {uploadedFileName || 'Styles — Summer Vibe'}
            </span>
          </div>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          id="music-toggle-action-btn"
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="p-1 text-[#1A1A1A] hover:opacity-60 transition-opacity"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>

        {/* Mute toggle */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          id="music-mute-button"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          className="p-1 text-[#1A1A1A] hover:opacity-60 transition-opacity"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-600" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        {/* Mini Volume Slider */}
        <div className="hidden sm:flex items-center w-12">
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            aria-label="Volume"
            className="w-full h-1 bg-[#E0E0E0] appearance-none cursor-pointer accent-[#1A1A1A]"
          />
        </div>

        {/* Dropdown for audio source */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          id="music-settings-toggle"
          aria-label="Audio settings"
          className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A] transition-colors"
        >
          <Sliders className="w-3 h-3" />
        </button>
      </div>

      {/* Audio Customization Popover */}
      {showSettings && (
        <div className="absolute right-0 top-full mt-2 w-72 p-4 bg-[#FFFFFF] border-2 border-[#1A1A1A] shadow-[8px_8px_0px_#1A1A1A] text-left text-xs z-50 text-[#1A1A1A]">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#1A1A1A]">
            <span className="font-mono font-bold tracking-wider text-[10px] uppercase">
              Audio Atmosphere Settings
            </span>
            <button
              onClick={() => setShowSettings(false)}
              className="text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
            >
              ✕
            </button>
          </div>

          <p className="text-[#1A1A1A]/70 text-[11px] mb-3 leading-relaxed font-sans">
            Inspired by warm summer cinematic vibes. Currently running procedural warm synth chords. You can drop in any local audio file:
          </p>

          <label className="flex items-center justify-center gap-2 p-2 border-2 border-dashed border-[#1A1A1A] bg-[#F2F2F2] hover:bg-[#E5E5E5] cursor-pointer text-[#1A1A1A] text-[11px] font-mono font-bold transition-colors mb-2">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadedFileName ? 'Change Audio File' : 'Upload Your Audio File'}</span>
            <input
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>

          {uploadedFileName && (
            <div className="flex items-center gap-1.5 text-[10px] text-[#1A1A1A] mb-2 font-mono font-bold">
              <Check className="w-3 h-3 text-green-600" />
              <span className="truncate">{uploadedFileName}</span>
            </div>
          )}

          <div className="text-[10px] text-[#1A1A1A]/50 mt-1 font-mono">
            *Audio requires user click to satisfy browser autoplay security.
          </div>
        </div>
      )}
    </div>
  );
}
