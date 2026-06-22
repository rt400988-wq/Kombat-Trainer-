import React from "react";
import { WorkoutHistoryItem } from "../types";
import { Activity, Trash2, Calendar, Flame, Zap } from "lucide-react";

interface WorkoutHistoryPanelProps {
  history: WorkoutHistoryItem[];
  onClear: () => void;
}

export default function WorkoutHistoryPanel({ history, onClear }: WorkoutHistoryPanelProps) {
  // Calculate average calories / max score
  const maxCalories = history.reduce((max, cur) => (cur.calories > max ? cur.calories : max), 20);

  return (
    <div className="bg-white border border-zinc-200/80 p-4 rounded-2xl shadow-sm space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xs font-black text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-[#00F0FF]" />
            <span>KOMBAT STATS TRENDS</span>
          </h3>
          <p className="text-[9px] text-zinc-400 font-mono">Dojo Workout Chronology</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="text-zinc-350 hover:text-red-500 transition-colors p-1"
            title="Clear Log History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-4 bg-zinc-50 border border-zinc-100 border-dashed rounded-xl">
          <p className="text-[9px] text-zinc-400">No battle logs registered on this terminal.</p>
        </div>
      ) : (
        <div className="space-y-4">
          
          {/* Custom Trend Graph */}
          <div className="bg-zinc-50/50 p-2 border border-zinc-100 rounded-xl space-y-2">
            <span className="text-[8px] text-zinc-400 uppercase font-black tracking-wide block">Energy Burn Trend (Kcal)</span>
            
            <div className="h-16 flex items-end gap-1 px-1 pt-2">
              {history.map((h, i) => {
                const heightPercent = Math.max(12, Math.min(100, (h.calories / maxCalories) * 100));
                return (
                  <div key={h.id} className="flex-1 flex flex-col items-center group relative">
                    <div 
                      className="w-full bg-gradient-to-t from-[#8B5CF6] to-[#00F0FF] rounded-t-sm transition-all duration-300 hover:opacity-90 cursor-pointer"
                      style={{ height: `${heightPercent}%` }}
                    >
                      {/* Tooltip */}
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 hidden group-hover:block bg-zinc-900 text-white text-[7px] font-black scale-95 p-1 rounded-md mb-1 z-30 shadow-md transition-all whitespace-nowrap">
                        {h.calories} Kcal / {h.strikes} Strikes
                      </span>
                    </div>
                    <span className="text-[6.5px] text-zinc-400 mt-1 font-mono">{h.date.split("/")[1] || i}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Micro Logs List */}
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {history.map((item) => (
              <div 
                key={item.id} 
                className="flex items-center justify-between p-2 rounded-lg bg-zinc-50/50 border border-zinc-100/60 text-[9px]"
              >
                <div className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#FF007A]" />
                  <div>
                    <p className="font-extrabold text-zinc-800 uppercase leading-none">{item.exercise}</p>
                    <p className="text-[7.5px] text-zinc-400 font-mono mt-0.5 flex items-center gap-1">
                      <Calendar className="w-2 h-2" /> {item.date} • {item.duration}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-black text-zinc-800 leading-none">{item.strikes} Hits</p>
                  <p className="text-[7.5px] text-[#00F0FF] font-black mt-0.5">+{item.xpEarned} XP</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
