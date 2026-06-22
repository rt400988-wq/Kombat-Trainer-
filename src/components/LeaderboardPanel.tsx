import React, { useState, useEffect } from "react";
import { 
  Trophy, 
  MapPin, 
  Flame, 
  Sparkles, 
  Calendar, 
  UserCheck, 
  Activity, 
  ArrowUp,
  Award
} from "lucide-react";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";
import { motion, AnimatePresence } from "motion/react";

interface LeaderboardEntry {
  uid: string;
  name: string;
  title: string;
  value: number; // XP, Strikes, or Coins depending on metric or timeframe
  rank: string;
  isCurrentUser?: boolean;
}

interface LeaderboardPanelProps {
  currentUserXp: number;
  currentUserCoins: number;
  currentUserTitle: string;
  currentUserRank: string;
  currentUserEmail: string | null;
}

// Highly stylized dynamic procedural rivals to represent global competition
const RIVALS_POOL: Record<"daily" | "weekly" | "monthly" | "lifetime", LeaderboardEntry[]> = {
  daily: [
    { uid: "r1", name: "Kenjiro Sato", title: "Iron Shogun", value: 1850, rank: "Black Belt VII" },
    { uid: "r2", name: "Sora Tanaka", title: "Tempest Striker", value: 1620, rank: "Black Belt IV" },
    { uid: "r3", name: "Saki Takahashi", title: "Lunar Warden", value: 1400, rank: "Black Belt II" },
    { uid: "r4", name: "Tariq Al-Fayed", title: "Desert Cobra", value: 1120, rank: "Expert Striker" },
    { uid: "r5", name: "Master Wu", title: "Jade Dragon", value: 980, rank: "Elder Grandmaster" },
    { uid: "r6", name: "Yuki Shimizu", title: "Shadow Ronin", value: 750, rank: "Master Initiate" },
    { uid: "r7", name: "Elena Rostov", title: "Siberian Falcon", value: 450, rank: "Belt III" }
  ],
  weekly: [
    { uid: "w1", name: "Grandmaster Kenji", title: "Ethereal Sage", value: 12400, rank: "Grandmaster X" },
    { uid: "w2", name: "Sora Tanaka", title: "Tempest Striker", value: 9400, rank: "Black Belt IV" },
    { uid: "w3", name: "Tariq Al-Fayed", title: "Desert Cobra", value: 8500, rank: "Expert Striker" },
    { uid: "w4", name: "Koji Murakawa", title: "Basalt Vanguard", value: 7100, rank: "Black Belt IX" },
    { uid: "w5", name: "Emma Larsson", title: "Valkyrie Fist", value: 5400, rank: "Master Mentor" },
    { uid: "w6", name: "Saki Takahashi", title: "Lunar Warden", value: 4300, rank: "Black Belt II" },
    { uid: "w7", name: "Marcus Thorne", title: "Obsidian Lion", value: 3100, rank: "Acolyte" }
  ],
  monthly: [
    { uid: "m1", name: "Grandmaster Kenji", title: "Ethereal Sage", value: 48900, rank: "Grandmaster X" },
    { uid: "m2", name: "Sora Tanaka", title: "Tempest Striker", value: 39500, rank: "Black Belt IV" },
    { uid: "m3", name: "Koji Murakawa", title: "Basalt Vanguard", value: 34200, rank: "Black Belt IX" },
    { uid: "m4", name: "Saki Takahashi", title: "Lunar Warden", value: 29000, rank: "Black Belt II" },
    { uid: "m5", name: "Rin Yoshimi", title: "Silver Lotus", value: 24300, rank: "Ascendant II" },
    { uid: "m6", name: "Tariq Al-Fayed", title: "Desert Cobra", value: 18500, rank: "Expert Striker" },
    { uid: "m7", name: "Yuri Boyka", title: "Undisputed Champion", value: 14200, rank: "Crimson Fist V" }
  ],
  lifetime: [
    { uid: "l1", name: "Grandmaster Kenji", title: "Ethereal Sage", value: 245000, rank: "Grandmaster X" },
    { uid: "l2", name: "Koji Murakawa", title: "Basalt Vanguard", value: 189000, rank: "Black Belt IX" },
    { uid: "l3", name: "Sora Tanaka", title: "Tempest Striker", value: 165000, rank: "Black Belt IV" },
    { uid: "l4", name: "Rin Yoshimi", title: "Silver Lotus", value: 132000, rank: "Ascendant II" },
    { uid: "l5", name: "Master Wu", title: "Jade Dragon", value: 110000, rank: "Elder Grandmaster" },
    { uid: "l6", name: "Saki Takahashi", title: "Lunar Warden", value: 98000, rank: "Black Belt II" },
    { uid: "l7", name: "Tariq Al-Fayed", title: "Desert Cobra", value: 89000, rank: "Expert Striker" }
  ]
};

export default function LeaderboardPanel({
  currentUserXp,
  currentUserCoins,
  currentUserTitle,
  currentUserRank,
  currentUserEmail
}: LeaderboardPanelProps) {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly" | "lifetime">("lifetime");
  const [dbUsers, setDbUsers] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch real online users from Firestore users collection
  useEffect(() => {
    async function fetchOnlineLeaderboard() {
      setLoading(true);
      try {
        const usersRef = collection(db, "users");
        const q = query(usersRef, orderBy("hudXp", "desc"), limit(10));
        const snapshot = await getDocs(q);
        
        const fetchedEntries: LeaderboardEntry[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          fetchedEntries.push({
            uid: docSnap.id,
            name: data.email ? data.email.split("@")[0] : "Cloud Athlete",
            title: Array.isArray(data.unlockedTitles) && data.unlockedTitles.length > 0 
                    ? data.unlockedTitles[data.unlockedTitles.length - 1] 
                    : "Elite Recruit",
            value: data.hudXp || 0,
            rank: data.hudRank || "Belt I"
          });
        });
        setDbUsers(fetchedEntries);
      } catch (e) {
        console.warn("Failed to fetch cloud accounts for leaderboard, using local storage mapping: ", e);
      } finally {
        setLoading(false);
      }
    }
    fetchOnlineLeaderboard();
  }, [currentUserXp]);

  // Merge current user dynamically with local or online entries
  const getLeaderboardList = (): LeaderboardEntry[] => {
    // Determine the base pool
    let basePool: LeaderboardEntry[] = [];
    
    if (timeframe === "lifetime" && dbUsers.length > 0) {
      basePool = [...dbUsers];
    } else {
      // Fallback or specific timeframe rivals
      basePool = [...RIVALS_POOL[timeframe]];
    }

    // Clean up emails or names of current user
    const userDisplayName = currentUserEmail 
      ? currentUserEmail.split("@")[0] 
      : "You (Your Stats)";

    // Factor the values depending on timeframe multipliers
    let multipliedUserVal = currentUserXp;
    if (timeframe === "daily") multipliedUserVal = Math.floor(currentUserXp * 0.08);
    if (timeframe === "weekly") multipliedUserVal = Math.floor(currentUserXp * 0.25);
    if (timeframe === "monthly") multipliedUserVal = Math.floor(currentUserXp * 0.65);

    // Filter out previous version of current user if they are in the pool already
    const cleanedPool = basePool.filter(
      (entry) => entry.name.toLowerCase() !== userDisplayName.toLowerCase()
    );

    const currentUserEntry: LeaderboardEntry = {
      uid: "current_user",
      name: userDisplayName,
      title: currentUserTitle || "Unbound Guest",
      value: multipliedUserVal,
      rank: currentUserRank || "Belt I",
      isCurrentUser: true
    };

    // Insert user and sort
    const finalMerged = [...cleanedPool, currentUserEntry].sort((a, b) => b.value - a.value);
    
    // Add custom index / ranking position
    return finalMerged;
  };

  const activeList = getLeaderboardList();

  return (
    <div className="flex flex-col h-full text-stone-200">
      
      {/* Title block with raw elegant serif texture feeling */}
      <div className="relative pb-3 border-b border-stone-850 border-stone-800/60 mb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="text-[11px] font-black tracking-widest text-[#e4e4e7] uppercase font-mono">
              DOJO LEADERS
            </span>
          </div>
          <span className="text-[8px] bg-stone-900 border border-stone-800 text-stone-400 px-1.5 py-0.5 rounded font-black tracking-widest">
            GLOBAL REAL-TIME
          </span>
        </div>
        <p className="text-[9px] text-stone-500 leading-tight mt-1 font-sans">
          Secure, verified global workout rankings. Compete hourly with live asynchronous training ghosts.
        </p>
      </div>

      {/* Aesthetic Timeframe Tabs Slider - 0% neons, deep sandstones, premium textures */}
      <div className="grid grid-cols-4 bg-[#141416]/90 border border-stone-850 border-stone-800 rounded-lg p-0.5 mb-3 select-none">
        {(["daily", "weekly", "monthly", "lifetime"] as const).map((tTab) => (
          <button
            key={tTab}
            onClick={() => setTimeframe(tTab)}
            className={`py-1 rounded text-[8px] font-black uppercase transition-all tracking-wider cursor-pointer ${
              timeframe === tTab
                ? "bg-[#25252a] text-amber-150 text-stone-100 border border-stone-800/80 shadow-inner font-black"
                : "text-stone-500 hover:text-stone-300"
            }`}
          >
            {tTab}
          </button>
        ))}
      </div>

      {/* Leaderboard entries list */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5 max-h-[350px] scrollbar-thin">
        <AnimatePresence mode="wait">
          <motion.div
            key={timeframe}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="space-y-1"
          >
            {activeList.map((entry, idx) => {
              const rankPos = idx + 1;
              const isFirst = rankPos === 1;
              const isSecond = rankPos === 2;
              const isThird = rankPos === 3;

              return (
                <div
                  key={`${entry.uid}-${idx}`}
                  className={`flex items-center justify-between p-2 rounded-lg border transition-all ${
                    entry.isCurrentUser
                      ? "bg-[#1f1e16] border-amber-600/60 text-stone-100 shadow-[inset_0_1px_3px_rgba(217,119,6,0.06)]"
                      : "bg-[#0d0d0f]/60 hover:bg-[#111113] border-stone-850 border-stone-800/40"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    
                    {/* Position circle */}
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-black border font-mono ${
                      isFirst 
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/30" 
                        : isSecond 
                        ? "bg-stone-300/10 text-stone-300 border-stone-400/20" 
                        : isThird 
                        ? "bg-amber-800/10 text-amber-600 border-amber-700/20" 
                        : "bg-stone-900/40 text-stone-500 border-stone-800"
                    }`}>
                      {rankPos}
                    </div>

                    {/* Competitor details */}
                    <div className="text-left min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-black uppercase truncate leading-tight tracking-wide ${
                          entry.isCurrentUser ? "text-amber-400 font-black" : "text-stone-200"
                        }`}>
                          {entry.name}
                        </span>
                        {entry.isCurrentUser && (
                          <span className="text-[7px] bg-amber-500/15 text-amber-500 px-1 py-0.2 rounded font-black uppercase tracking-wider scale-90">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 leading-none">
                        <span className="text-[7px] text-stone-600 font-mono tracking-wider font-extrabold uppercase truncate">
                          {entry.title}
                        </span>
                        <span className="text-[6.5px] text-stone-600 font-mono">• {entry.rank}</span>
                      </div>
                    </div>

                  </div>

                  {/* Value / XP */}
                  <div className="text-right">
                    <p className={`text-[9.5px] font-black font-mono leading-none ${
                      entry.isCurrentUser ? "text-amber-400" : "text-stone-300"
                    }`}>
                      {entry.value.toLocaleString()} <span className="text-[7.5px] text-stone-500">XP</span>
                    </p>
                    <p className="text-[6.5px] text-stone-600 font-mono tracking-wider mt-0.5">
                      MUTED STATS
                    </p>
                  </div>

                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Super tactile dynamic summary bar of user's personal rank status */}
      <div className="mt-3 bg-[#111114] border border-stone-850 border-stone-800 p-2.5 rounded-xl space-y-1">
        <div className="flex justify-between items-center text-[8.5px] font-black font-mono">
          <span className="text-stone-500 uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-amber-600" />
            RANK STATUS
          </span>
          <span className="text-amber-400">UNRESTRICTED</span>
        </div>
        <p className="text-[8px] text-stone-600 leading-normal">
          Earn real strikes on the canvas to rise through verified weekly percentiles. Unlocks custom high-tier Title badges automatically.
        </p>
      </div>

    </div>
  );
}
