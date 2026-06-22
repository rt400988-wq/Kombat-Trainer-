import React, { useState } from "react";
import { LearningSession } from "../types";
import { BookOpen, CheckCircle, ChevronDown, ChevronUp, GraduationCap, Play, Trophy } from "lucide-react";

interface MartialAcademyPanelProps {
  sessions: LearningSession[];
  activeSessionId: string | null;
  onSelectSession: (sessionId: string | null) => void;
  completedSessionIds: string[];
  sessionStrikesCount: number; // ongoing session strikes completed
  onGraduate: (sessionId: string) => void;
}

export default function MartialAcademyPanel({
  sessions,
  activeSessionId,
  onSelectSession,
  completedSessionIds,
  sessionStrikesCount,
  onGraduate,
}: MartialAcademyPanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white border border-zinc-200/80 p-4 rounded-2xl shadow-sm space-y-3">
      <div>
        <h3 className="text-xs font-black text-zinc-800 uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
          <GraduationCap className="w-4 h-4 text-[#8B5CF6]" />
          <span>KOMBAT ACADEMY</span>
        </h3>
        <p className="text-[9px] text-zinc-400 font-mono">5-10 Master Classes • Graduate &amp; Earn</p>
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {sessions.map((s) => {
          const isCompleted = completedSessionIds.includes(s.id);
          const isActive = activeSessionId === s.id;
          const isExpanded = expandedId === s.id;

          // calculate session progress
          const progressPercent = isActive
            ? Math.min(100, Math.round((sessionStrikesCount / s.targetStrikesNeeded) * 100))
            : isCompleted
            ? 100
            : 0;

          return (
            <div
              key={s.id}
              onClick={() => onSelectSession(isActive ? null : s.id)}
              className={`border rounded-xl p-2.5 transition-all text-left cursor-pointer hover:border-[#8B5CF6]/50 ${
                isActive
                  ? "border-[#8B5CF6] bg-[#8B5CF6]/5 ring-1 ring-[#8B5CF6]/30"
                  : isCompleted
                  ? "border-emerald-200 bg-emerald-50/20"
                  : "border-zinc-200 bg-zinc-50/30"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex gap-2">
                  <div className="w-6 h-6 rounded-lg bg-zinc-100 flex items-center justify-center text-xs shrink-0 font-bold">
                    {isCompleted ? "🏆" : "⛩️"}
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-zinc-800 uppercase leading-tight tracking-tight">
                      {s.title}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[7.5px] text-zinc-405 font-mono">
                        {s.duration}
                      </span>
                      <span className="text-[7.5px] text-zinc-350">•</span>
                      <span
                        className={`text-[7.5px] font-bold uppercase ${
                          s.difficulty === "Beginner"
                            ? "text-emerald-500"
                            : s.difficulty === "Intermediate"
                            ? "text-amber-500"
                            : "text-rose-500"
                        }`}
                      >
                        {s.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => toggleExpand(s.id, e)}
                    className="p-1 hover:bg-zinc-100 rounded text-zinc-400"
                  >
                    {isExpanded ? <ChevronUp className="w-3.1 h-3.1" /> : <ChevronDown className="w-3.1 h-3.1" />}
                  </button>
                </div>
              </div>

              {/* Expansion Details */}
              {isExpanded && (
                <div className="mt-2.5 pt-2 border-t border-dashed border-zinc-200/80 text-[9px] text-zinc-500 space-y-1.5">
                  <p className="font-medium text-zinc-650">{s.description}</p>
                  <p className="text-[8px] font-black text-zinc-700 uppercase tracking-wider">Lesson Sequence:</p>
                  <ol className="list-decimal pl-3.5 space-y-0.5 font-sans">
                    {s.instructions.map((inst, index) => (
                      <li key={index} className="text-[8.5px]">
                        {inst}
                      </li>
                    ))}
                  </ol>
                  <p className="text-[8px] italic text-indigo-500 font-medium">Tip: {s.tips}</p>
                </div>
              )}

              {/* Progress meter */}
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-[8px] font-mono text-zinc-400">
                  <span>Progress goals {isActive ? `(${sessionStrikesCount}/${s.targetStrikesNeeded})` : ""}</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted ? "bg-emerald-500" : "bg-[#8B5CF6]"
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Action buttons inside session */}
              <div className="mt-2 flex justify-between items-center gap-2">
                <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50/60 px-1 py-0.5 rounded uppercase">
                  {s.exerciseType}
                </span>

                {isActive && progressPercent >= 100 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onGraduate(s.id);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-[8px] font-black py-1 px-2.5 rounded-lg active:scale-95 transition-all uppercase cursor-pointer flex items-center gap-1 shadow-sm shadow-emerald-500/10"
                  >
                    <Trophy className="w-2.5 h-2.5" />
                    <span>Graduate Course</span>
                  </button>
                )}

                {!isActive && !isCompleted && (
                  <span className="text-[7.5px] text-zinc-400 italic">Tap to activate session</span>
                )}
                {isCompleted && (
                  <span className="text-[7.5px] text-emerald-500 font-extrabold flex items-center gap-0.5">
                    <CheckCircle className="w-2.5 h-2.5 fill-emerald-100/50" /> GRADUATED
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
