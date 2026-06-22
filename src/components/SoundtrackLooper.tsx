import React, { useEffect, useState } from "react";
import { startSoundtrackLoop, stopSoundtrackLoop } from "../lib/audio-synth";
import { Music, Play, Square, Volume2, VolumeX } from "lucide-react";

interface SoundtrackLooperProps {
  muteSound: boolean;
  isPlayingSession: boolean; // Is workout active?
}

export default function SoundtrackLooper({ muteSound, isPlayingSession }: SoundtrackLooperProps) {
  const [trackIndex, setTrackIndex] = useState<number>(0);
  const [bpm, setBpm] = useState<number>(128);
  const [isPlayingSynth, setIsPlayingSynth] = useState<boolean>(false);
  const [metroTick, setMetroTick] = useState<boolean>(false);

  const tracks = [
    { name: "⚡ NEON CYBER STRIKE", bpm: 125, desc: "High intensity kick + snare & acid bassline" },
    { name: "⛩️ RETRO DOJO PULSE", bpm: 135, desc: "Fast tempo organic percussion & E-sub beats" },
    { name: "🌀 ZEN FLOW CHILL", bpm: 112, desc: "Slow tempo soothing pentatonic sine droplets" },
  ];

  // Auto trigger soundtrack loop on workout play if not muted
  useEffect(() => {
    if (isPlayingSession && isPlayingSynth && !muteSound) {
      startSoundtrackLoop(trackIndex, bpm, false);
    } else {
      stopSoundtrackLoop();
    }
    return () => {
      stopSoundtrackLoop();
    };
  }, [isPlayingSession, isPlayingSynth, trackIndex, bpm, muteSound]);

  // Metronome pulsing animation on bpm rate
  useEffect(() => {
    let interval: any = null;
    if (isPlayingSynth && isPlayingSession && !muteSound) {
      const ms = 60000 / bpm;
      interval = setInterval(() => {
        setMetroTick((prev) => !prev);
      }, ms);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingSynth, isPlayingSession, bpm, muteSound]);

  const handleTogglePlay = () => {
    setIsPlayingSynth(!isPlayingSynth);
  };

  return (
    <div className="bg-white border border-zinc-200/80 p-4 rounded-2xl shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xs font-black text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
            <Music className="w-4 h-4 text-violet-500" />
            <span>KOMBAT LOOPER BEATS</span>
          </h3>
          <p className="text-[9px] text-zinc-400 font-mono">Procedural sound synthesis soundtracks</p>
        </div>
        
        {/* Metronome visually blinking */}
        {isPlayingSynth && isPlayingSession && !muteSound && (
          <div className="flex items-center gap-1 bg-violet-50 text-violet-600 px-1.5 py-0.5 rounded text-[8px] font-black animate-pulse">
            <span className={`w-1.5 h-1.5 rounded-full ${metroTick ? "bg-red-500 shadow-md shadow-red-500/50" : "bg-violet-400"}`}></span>
            <span>BEAT SYNC</span>
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        {tracks.map((t, idx) => (
          <div
            key={idx}
            onClick={() => {
              setTrackIndex(idx);
              setBpm(t.bpm);
            }}
            className={`p-2 rounded-xl text-left border transition-all cursor-pointer ${
              trackIndex === idx
                ? "bg-violet-50/50 border-violet-500/50 text-violet-950"
                : "bg-zinc-50/40 border-transparent text-zinc-500 hover:bg-zinc-50 hover:border-zinc-150"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black tracking-tight">{t.name}</span>
              <span className="text-[8px] font-mono bg-zinc-100 text-zinc-500 px-1 rounded font-bold">{t.bpm} BPM</span>
            </div>
            <p className="text-[8px] text-zinc-400 mt-0.5 font-sans leading-none">{t.desc}</p>
          </div>
        ))}
      </div>

      {/* Controller Block */}
      <div className="pt-1.5 flex gap-2 items-center">
        <button
          onClick={handleTogglePlay}
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-3 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer hover:opacity-95 ${
            isPlayingSynth
              ? "bg-red-500 text-white shadow-sm"
              : "bg-indigo-600 text-white shadow-sm shadow-indigo-500/15"
          }`}
        >
          {isPlayingSynth ? (
            <>
              <Square className="w-2.5 h-2.5 fill-white" /> Stop Sound Beat
            </>
          ) : (
            <>
              <Play className="w-2.5 h-2.5 fill-white" /> Core Synth Beat
            </>
          )}
        </button>

        <div className="bg-zinc-50 border border-zinc-150 px-2 py-1 rounded-lg text-center font-mono text-[8px] text-zinc-400 flex items-center gap-1 shrink-0">
          {muteSound ? <VolumeX className="w-3 h-3 text-red-500" /> : <Volume2 className="w-3 h-3 text-indigo-500 animate-pulse" />}
          <span>{muteSound ? "OFF" : "ON"}</span>
        </div>
      </div>
    </div>
  );
}
