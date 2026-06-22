import React from "react";
import { Trophy, Flame, Zap, Award, Share2, CornerDownLeft } from "lucide-react";

interface BragCardProps {
  strikes: number;
  maxCombo: number;
  calories: number;
  rank: string;
  xp: number;
  onClose: () => void;
}

export default function BragCard({
  strikes,
  maxCombo,
  calories,
  rank,
  xp,
  onClose,
}: BragCardProps) {
  return (
    <div className="fixed inset-0 bg-white/95 backdrop-blur-md flex items-center justify-center z-[100] p-4 text-zinc-850 overflow-y-auto">
      <div className="relative flex flex-col items-center max-h-full py-6">
        
        {/* Exit link */}
        <button
          onClick={onClose}
          id="btn-brag-exit"
          className="mb-4 bg-zinc-900 text-white hover:bg-black uppercase text-[10px] tracking-wider font-extrabold py-2.5 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
        >
          <CornerDownLeft className="w-4 h-4" />
          <span>Back to Arena</span>
        </button>

        {/* Instantly captureable 9:16 athletic summary card */}
        <div
          id="brag-card-insta-capture"
          className="w-[340px] h-[580px] bg-[#FAF8F5] border border-zinc-200/80 rounded-[2.2rem] p-6 relative overflow-hidden flex flex-col justify-between shadow-[0_24px_80px_rgba(30,15,30,0.08)] font-sans"
        >
          {/* Subtle top decoration */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#8B5CF6] via-[#FF007A] to-[#00F0FF]" />

          {/* Central gradients */}
          <div className="absolute -left-16 -top-16 w-36 h-36 bg-[#8B5CF6]/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -right-16 -bottom-16 w-36 h-36 bg-[#FF007A]/5 rounded-full blur-2xl pointer-events-none" />

          {/* Header */}
          <div className="text-center mt-3 z-20">
            <div className="inline-block bg-gradient-to-r from-[#8B5CF6]/10 to-[#FF007A]/10 border border-[#FF007A]/20 px-3 py-1 rounded text-[8px] text-[#FF007A] font-black tracking-widest uppercase">
              WORKOUT ANALYTICS COMPLETE
            </div>
            <h2 className="text-lg font-black text-zinc-900 tracking-tight mt-2.5 text-center uppercase">
              KOMBAT TRAINER <span className="text-[#FF007A]">V4</span>
            </h2>
            <div className="w-12 h-1 bg-[#8B5CF6] mx-auto mt-1.5 rounded" />
          </div>

          {/* Core Level Ring Badge */}
          <div className="my-auto flex flex-col items-center z-20 relative">
            <div className="relative w-24 h-24 flex items-center justify-center bg-white border border-zinc-150 rounded-3xl shadow-[0_12px_40px_rgba(255,0,122,0.06)]">
              <Award className="w-12 h-12 text-[#FF007A]" />
              
              <div className="absolute -bottom-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#FF007A] text-white text-[8px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-md">
                {rank}
              </div>
            </div>

            <div className="text-center mt-6">
              <span className="text-[9px] text-zinc-400 uppercase tracking-widest font-black block">
                TOTAL POWER RATING
              </span>
              <span className="text-3xl font-black text-zinc-900 mt-1 tracking-tight inline-flex items-center gap-1">
                {xp.toLocaleString()}
                <span className="text-[#FF007A] text-xs font-black">XP</span>
              </span>
            </div>
          </div>

          {/* Statistics Dashboard card overlay */}
          <div className="bg-white border border-zinc-150 p-4 rounded-2xl relative z-20 space-y-3 shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-indigo-50 rounded-xl">
                  <Zap className="w-4 h-4 text-[#8B5CF6]" />
                </div>
                <div>
                  <p className="text-[8px] text-zinc-450 uppercase tracking-wider font-extrabold">STRIKES</p>
                  <p className="text-sm font-black text-zinc-8 text-indigo-900">{strikes}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-pink-50 rounded-xl">
                  <Trophy className="w-4 h-4 text-[#FF007A]" />
                </div>
                <div>
                  <p className="text-[8px] text-zinc-450 uppercase tracking-wider font-extrabold font-sans">MAX COMBO</p>
                  <p className="text-sm font-black text-zinc-8 text-pink-900">{maxCombo}x</p>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-3 flex items-center space-x-2.5">
              <div className="p-2 bg-red-50 rounded-xl">
                <Flame className="w-4 h-4 text-rose-500" />
              </div>
              <div>
                <p className="text-[8px] text-zinc-450 uppercase tracking-wider font-extrabold">ENERGY EXPENDED</p>
                <p className="text-sm font-black text-zinc-805">{calories} <span className="text-zinc-400 text-[10px] font-semibold">Kcal</span></p>
              </div>
            </div>
          </div>

          {/* Sharing hint */}
          <div className="text-center mb-3">
            <div className="flex items-center justify-center space-x-1.5 text-[9px] text-[#8B5CF6] font-extrabold tracking-widest uppercase mb-1">
              <Share2 className="w-3.5 h-3.5" />
              <span>Screenshot to share summary</span>
            </div>
            <p className="text-[7px] text-zinc-400 font-medium uppercase tracking-wider">
              Kombat Pro Tracker • Live Verified Session
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
