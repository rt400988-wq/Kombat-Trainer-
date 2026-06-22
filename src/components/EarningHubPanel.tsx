import React, { useState } from "react";
import { Coins, Award, Zap, Flame, BookOpen, CheckCircle2, Circle, TrendingUp } from "lucide-react";

export interface EarningBounty {
  id: string;
  title: string;
  desc: string;
  category: "Strikes" | "Combos" | "Metabolism" | "Academy" | "Wealth";
  reqType: "STRIKES" | "COMBO" | "CALORIES" | "CLASSES" | "COINS";
  target: number;
  rewardCoins: number;
  rewardXp: number;
}

// Exactly 52 concrete earning achievements
export const BOUNTY_LIST: EarningBounty[] = [
  // Strikes Milestones (1 to 15)
  { id: "b_1", title: "First Jab", desc: "Land your very first strike overlay.", category: "Strikes", reqType: "STRIKES", target: 1, rewardCoins: 10, rewardXp: 20 },
  { id: "b_2", title: "Combat Warmup", desc: "Accumulate 5 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 5, rewardCoins: 15, rewardXp: 30 },
  { id: "b_3", title: "Heavy Striker", desc: "Accumulate 10 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 10, rewardCoins: 20, rewardXp: 40 },
  { id: "b_4", title: "Dojo Contender", desc: "Accumulate 15 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 15, rewardCoins: 25, rewardXp: 50 },
  { id: "b_5", title: "Iron Fist Apprentice", desc: "Accumulate 20 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 20, rewardCoins: 30, rewardXp: 60 },
  { id: "b_6", title: "Arena Legend", desc: "Accumulate 25 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 25, rewardCoins: 35, rewardXp: 70 },
  { id: "b_7", title: "Kombat Elite", desc: "Accumulate 30 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 30, rewardCoins: 40, rewardXp: 80 },
  { id: "b_8", title: "Double Crosser", desc: "Accumulate 35 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 35, rewardCoins: 45, rewardXp: 90 },
  { id: "b_9", title: "Striking Velocity", desc: "Accumulate 40 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 40, rewardCoins: 50, rewardXp: 100 },
  { id: "b_10", title: "Rhythm Vanguard", desc: "Accumulate 45 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 45, rewardCoins: 55, rewardXp: 110 },
  { id: "b_11", title: "Fists of Fury", desc: "Accumulate 50 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 50, rewardCoins: 60, rewardXp: 120 },
  { id: "b_12", title: "Stamina Gladiator", desc: "Accumulate 60 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 60, rewardCoins: 70, rewardXp: 140 },
  { id: "b_13", title: "Neon Overlord", desc: "Accumulate 75 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 75, rewardCoins: 80, rewardXp: 160 },
  { id: "b_14", title: "Apex Centurion", desc: "Accumulate 100 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 100, rewardCoins: 100, rewardXp: 200 },
  { id: "b_15", title: "Grand Champion", desc: "Accumulate 150 total motion strikes.", category: "Strikes", reqType: "STRIKES", target: 150, rewardCoins: 150, rewardXp: 300 },

  // Combos Milestones (16 to 25)
  { id: "b_16", title: "Double Action", desc: "Achieve a maximum combo response of 2x.", category: "Combos", reqType: "COMBO", target: 2, rewardCoins: 10, rewardXp: 25 },
  { id: "b_17", title: "Triple threat", desc: "Achieve a maximum combo response of 3x.", category: "Combos", reqType: "COMBO", target: 3, rewardCoins: 15, rewardXp: 35 },
  { id: "b_18", title: "Strike Linker", desc: "Achieve a maximum combo response of 5x.", category: "Combos", reqType: "COMBO", target: 5, rewardCoins: 25, rewardXp: 50 },
  { id: "b_19", title: "Momentum Machine", desc: "Achieve a maximum combo response of 7x.", category: "Combos", reqType: "COMBO", target: 7, rewardCoins: 35, rewardXp: 70 },
  { id: "b_20", title: "Adrenaline Cadet", desc: "Achieve a maximum combo response of 10x.", category: "Combos", reqType: "COMBO", target: 10, rewardCoins: 50, rewardXp: 100 },
  { id: "b_21", title: "Neon Synergy", desc: "Achieve a maximum combo response of 12x.", category: "Combos", reqType: "COMBO", target: 12, rewardCoins: 60, rewardXp: 120 },
  { id: "b_22", title: "Hyper Flow", desc: "Achieve a maximum combo response of 15x.", category: "Combos", reqType: "COMBO", target: 15, rewardCoins: 80, rewardXp: 160 },
  { id: "b_23", title: "Ultra Tempo", desc: "Achieve a maximum combo response of 18x.", category: "Combos", reqType: "COMBO", target: 18, rewardCoins: 100, rewardXp: 200 },
  { id: "b_24", title: "Overdrive Burst", desc: "Achieve a maximum combo response of 20x.", category: "Combos", reqType: "COMBO", target: 20, rewardCoins: 125, rewardXp: 250 },
  { id: "b_25", title: "FlowState God", desc: "Achieve an insane maximum combo response of 25x.", category: "Combos", reqType: "COMBO", target: 25, rewardCoins: 200, rewardXp: 400 },

  // Metabolism Goals (26 to 35)
  { id: "b_26", title: "Flicker Burn", desc: "Burn 1 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 1, rewardCoins: 10, rewardXp: 20 },
  { id: "b_27", title: "Spark Ignition", desc: "Burn 3 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 3, rewardCoins: 15, rewardXp: 30 },
  { id: "b_28", title: "Sweat Catalyst", desc: "Burn 5 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 5, rewardCoins: 25, rewardXp: 50 },
  { id: "b_29", title: "Thermidor", desc: "Burn 7 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 7, rewardCoins: 35, rewardXp: 70 },
  { id: "b_30", title: "Metabolic Strike", desc: "Burn 10 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 10, rewardCoins: 50, rewardXp: 100 },
  { id: "b_31", title: "Forge Furnace", desc: "Burn 12 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 12, rewardCoins: 60, rewardXp: 120 },
  { id: "b_32", title: "Kinetic Inferno", desc: "Burn 15 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 15, rewardCoins: 75, rewardXp: 150 },
  { id: "b_33", title: "Fat Decimator", desc: "Burn 20 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 20, rewardCoins: 100, rewardXp: 200 },
  { id: "b_34", title: "Cardio Emperor", desc: "Burn 30 Kcal energy through workout.", category: "Metabolism", reqType: "CALORIES", target: 30, rewardCoins: 150, rewardXp: 300 },
  { id: "b_35", title: "Volcanic Metabolism", desc: "Burn 50 Kcal energy through massive training.", category: "Metabolism", reqType: "CALORIES", target: 50, rewardCoins: 250, rewardXp: 500 },

  // Academy Courses (36 to 43)
  { id: "b_36", title: "First Class Ticket", desc: "Graduate 1 Certified Academy course.", category: "Academy", reqType: "CLASSES", target: 1, rewardCoins: 50, rewardXp: 100 },
  { id: "b_37", title: "Belt Progression", desc: "Graduate 2 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 2, rewardCoins: 75, rewardXp: 150 },
  { id: "b_38", title: "Acolyte Graduate", desc: "Graduate 3 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 3, rewardCoins: 100, rewardXp: 200 },
  { id: "b_39", title: "Elite Scholar", desc: "Graduate 4 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 4, rewardCoins: 125, rewardXp: 255 },
  { id: "b_40", title: "Combat Professor", desc: "Graduate 5 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 5, rewardCoins: 150, rewardXp: 300 },
  { id: "b_41", title: "Master Instructor", desc: "Graduate 6 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 6, rewardCoins: 200, rewardXp: 400 },
  { id: "b_42", title: "Grand Academician", desc: "Graduate 7 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 7, rewardCoins: 250, rewardXp: 500 },
  { id: "b_43", title: "Supreme Dean of Combat", desc: "Graduate all 8 Certified Academy courses.", category: "Academy", reqType: "CLASSES", target: 8, rewardCoins: 500, rewardXp: 1000 },

  // Dojo Wealth Level (44 to 52)
  { id: "b_44", title: "Coin Collector", desc: "Reach 400 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 400, rewardCoins: 25, rewardXp: 50 },
  { id: "b_45", title: "Silver Stacker", desc: "Reach 500 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 500, rewardCoins: 40, rewardXp: 80 },
  { id: "b_46", title: "Affluent Fighter", desc: "Reach 600 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 600, rewardCoins: 50, rewardXp: 100 },
  { id: "b_47", title: "Dojo Venture capitalist", desc: "Reach 700 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 700, rewardCoins: 60, rewardXp: 120 },
  { id: "b_48", title: "High Roller", desc: "Reach 800 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 800, rewardCoins: 75, rewardXp: 150 },
  { id: "b_49", title: "Dojo Sovereign", desc: "Reach 1,000 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 1000, rewardCoins: 100, rewardXp: 200 },
  { id: "b_50", title: "Coin Magnate", desc: "Reach 1,500 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 1500, rewardCoins: 150, rewardXp: 300 },
  { id: "b_51", title: "Arena Tycoon", desc: "Reach 2,000 total Dojo Coins in wallet.", category: "Wealth", reqType: "COINS", target: 2000, rewardCoins: 200, rewardXp: 400 },
  { id: "b_52", title: "Apex Capital Grandmaster", desc: "Reach 5,000 total Dojo Coins in wallet for maximum leverage.", category: "Wealth", reqType: "COINS", target: 5000, rewardCoins: 500, rewardXp: 1000 }
];

interface EarningHubPanelProps {
  currentStrikes: number;
  currentCombo: number;
  currentCalories: number;
  graduatedClassesCount: number;
  currentCoins: number;
  claimedBountyIds: string[];
  onClaimBounty: (id: string, coinsGift: number, xpGift: number) => void;
}

export default function EarningHubPanel({
  currentStrikes,
  currentCombo,
  currentCalories,
  graduatedClassesCount,
  currentCoins,
  claimedBountyIds,
  onClaimBounty
}: EarningHubPanelProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Strikes" | "Combos" | "Metabolism" | "Academy" | "Wealth">("All");
  const [searchQuery, setSearchQuery] = useState("");

  const getMetricValue = (reqType: EarningBounty["reqType"]) => {
    switch (reqType) {
      case "STRIKES":
        return currentStrikes;
      case "COMBO":
        return currentCombo;
      case "CALORIES":
        return currentCalories;
      case "CLASSES":
        return graduatedClassesCount;
      case "COINS":
        return currentCoins;
      default:
        return 0;
    }
  };

  const filteredBounties = BOUNTY_LIST.filter((b) => {
    const matchesTab = activeTab === "All" || b.category === activeTab;
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalsClaimed = BOUNTY_LIST.filter(b => claimedBountyIds.includes(b.id)).length;
  const totalCoinsEarnable = BOUNTY_LIST.reduce((sum, b) => sum + b.rewardCoins, 0);
  const coinsAlreadyClaimed = BOUNTY_LIST.filter(b => claimedBountyIds.includes(b.id)).reduce((sum, b) => sum + b.rewardCoins, 0);

  return (
    <div className="bg-white border border-zinc-200/80 p-5 rounded-3xl shadow-xs space-y-4 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-zinc-100 pb-4">
        <div>
          <h3 className="text-sm font-black text-zinc-950 uppercase tracking-wider flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-500 fill-amber-100 animate-spin" style={{ animationDuration: '4s' }} />
            <span>50+ Kombat Earning Milestones</span>
          </h3>
          <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
            Turn mechanical power into premium Dojo currency & status titles
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200/60 p-2 rounded-xl flex items-center gap-3 shrink-0">
          <div className="text-right">
            <p className="text-[8px] font-extrabold text-[#8B5CF6] uppercase tracking-wider">Unlocks Claimed</p>
            <p className="text-xs font-black text-zinc-800 font-mono">{totalsClaimed} / 52</p>
          </div>
          <div className="w-px h-6 bg-amber-250 shrink-0" />
          <div className="text-right">
            <p className="text-[8px] font-extrabold text-amber-600 uppercase tracking-wider">Passive Staking</p>
            <p className="text-xs font-black text-amber-600 font-mono">{coinsAlreadyClaimed} 🟡</p>
          </div>
        </div>
      </div>

      {/* Stats Quick Readout bar */}
      <div className="grid grid-cols-5 gap-1 text-center bg-zinc-50 p-2.5 rounded-2xl border border-zinc-100 text-[9px] font-mono">
        <div>
          <p className="text-[8px] text-zinc-400 font-bold uppercase">Strikes</p>
          <p className="font-extrabold text-zinc-700">{currentStrikes}</p>
        </div>
        <div>
          <p className="text-[8px] text-zinc-400 font-bold uppercase">MaxCombo</p>
          <p className="font-extrabold text-indigo-500">{currentCombo}x</p>
        </div>
        <div>
          <p className="text-[8px] text-zinc-400 font-bold uppercase">Kcal</p>
          <p className="font-extrabold text-rose-500">{currentCalories.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-[8px] text-zinc-400 font-bold uppercase">Classes</p>
          <p className="font-extrabold text-emerald-500">{graduatedClassesCount}</p>
        </div>
        <div>
          <p className="text-[8px] text-zinc-400 font-bold uppercase">Balance</p>
          <p className="font-extrabold text-amber-600">{currentCoins} 🟡</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
        {(["All", "Strikes", "Combos", "Metabolism", "Academy", "Wealth"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg whitespace-nowrap uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-[#8B5CF6] text-white shadow-xs"
                : "bg-zinc-50 hover:bg-zinc-100 text-zinc-500 border border-zinc-150"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search 50+ milestones (e.g. Gladiator, Fists, Sovereign)..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full text-[10px] font-medium border border-zinc-200 rounded-xl px-3 py-1.5 focus:outline-hidden focus:ring-1 focus:ring-[#8B5CF6]/40 bg-zinc-50/50"
      />

      {/* Live scroll list of bounties */}
      <div className="max-h-96 overflow-y-auto space-y-2 pr-1.5">
        {filteredBounties.map((b) => {
          const isClaimed = claimedBountyIds.includes(b.id);
          const currentValue = getMetricValue(b.reqType);
          const isEligible = currentValue >= b.target;
          const percent = Math.min(100, Math.round((currentValue / b.target) * 100));

          return (
            <div
              key={b.id}
              className={`p-3 rounded-2xl border transition-all ${
                isClaimed
                  ? "bg-zinc-50/80 border-dashed border-zinc-200 opacity-60"
                  : isEligible
                  ? "bg-amber-50/40 border-amber-200 relative shadow-[0_4px_12px_rgba(245,158,11,0.05)]"
                  : "bg-white border-zinc-200"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div className="space-y-0.5">
                  <span className={`text-[7px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider inline-block ${
                    b.category === "Strikes" ? "bg-blue-50 text-blue-600 border border-blue-100" :
                    b.category === "Combos" ? "bg-[#8B5CF6]/5 text-[#8B5CF6] border border-[#8B5CF6]/10" :
                    b.category === "Metabolism" ? "bg-rose-50 text-rose-600 border border-rose-100" :
                    b.category === "Academy" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                    "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}>
                    {b.category}
                  </span>
                  
                  <h4 className="text-[11.5px] font-black text-zinc-900 uppercase flex items-center gap-1.5">
                    {b.title}
                    {isClaimed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                  </h4>
                  <p className="text-[9.5px] text-zinc-500 leading-snug">{b.desc}</p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-[10px] font-black text-amber-600 font-mono flex items-center justify-end gap-0.5">
                    +{b.rewardCoins} 🟡
                  </p>
                  <p className="text-[8.5px] font-bold text-indigo-500 font-mono">
                    +{b.rewardXp} XP bonus
                  </p>
                </div>
              </div>

              {/* Progress stats */}
              {!isClaimed && (
                <div className="mt-2.5 space-y-1">
                  <div className="flex justify-between text-[8px] font-mono text-zinc-400">
                    <span>
                      Target: {currentValue.toFixed(0)} / {b.target} {b.reqType === "CALORIES" ? "Kcal" : b.reqType === "CLASSES" ? "Graduations" : "units"}
                    </span>
                    <span>{percent}%</span>
                  </div>
                  <div className="h-1 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isEligible ? "bg-amber-500" : "bg-[#8B5CF6]/70"
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Action */}
              {isEligible && !isClaimed && (
                <button
                  onClick={() => onClaimBounty(b.id, b.rewardCoins, b.rewardXp)}
                  className="w-full mt-2.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-black text-[9px] py-1.5 px-3 rounded-xl shadow-xs hover:shadow-md hover:opacity-95 active:scale-[0.98] transition-all text-center uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3 h-3 fill-white" />
                  <span>CLAIM {b.rewardCoins} DOJO COINS EARNED</span>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
