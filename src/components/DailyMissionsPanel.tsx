import React from "react";
import { DailyMission } from "../types";
import { CheckCircle, Circle, Award, RotateCw, ShieldCheck } from "lucide-react";

interface DailyMissionsPanelProps {
  missions: DailyMission[];
  onClaim: (missionId: string) => void;
  onRefresh: () => void;
}

export default function DailyMissionsPanel({ missions, onClaim, onRefresh }: DailyMissionsPanelProps) {
  return (
    <div className="bg-white border border-zinc-200/80 p-4 rounded-2xl shadow-sm space-y-3">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xs font-black text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#FF007A]" />
            <span>DAILY MISSIONS</span>
          </h3>
          <p className="text-[9px] text-zinc-400 font-mono">Resets daily • Boost retention</p>
        </div>
        <button
          onClick={onRefresh}
          title="Randomize Goals"
          className="p-1.5 bg-zinc-50 hover:bg-zinc-100 rounded-lg text-zinc-500 hover:text-zinc-700 transition-colors cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-2">
        {missions.map((m) => {
          const percent = Math.min(100, Math.round((m.current / m.target) * 100));
          return (
            <div
              key={m.id}
              className={`p-2.5 rounded-xl border transition-all ${
                m.completed
                  ? "bg-emerald-50/40 border-emerald-100/80"
                  : "bg-zinc-50/50 border-zinc-100/80"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex gap-2">
                  <div className="mt-0.5 shrink-0">
                    {m.completed ? (
                      <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-100/50" />
                    ) : (
                      <Circle className="w-4 h-4 text-zinc-350" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-[11px] font-extrabold text-zinc-800 leading-tight uppercase flex items-center gap-1">
                      {m.title}
                      {m.claimed && (
                        <span className="text-[7px] bg-emerald-500 text-white font-black px-1 rounded uppercase">
                          Claimed
                        </span>
                      )}
                    </h4>
                    <p className="text-[9px] text-zinc-400 mt-0.5 leading-tight">{m.description}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[9px] font-black text-[#8B5CF6]">+{m.xpReward} XP</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-2.5 space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-zinc-400">
                  <span>
                    Progress: {m.current} / {m.target}
                  </span>
                  <span>{percent}%</span>
                </div>
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      m.completed ? "bg-emerald-500" : "bg-gradient-to-r from-[#8B5CF6] to-[#FF007A]"
                    }`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>

              {/* Reward claim button */}
              {m.completed && !m.claimed && (
                <button
                  onClick={() => onClaim(m.id)}
                  className="w-full mt-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-[9px] py-1.5 px-3 rounded-lg hover:opacity-90 active:scale-95 transition-all text-center uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>Claim Arena Rewards</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
