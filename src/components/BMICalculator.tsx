import React, { useState, useEffect } from "react";
import { Scale, Ruler, Activity, Info, RefreshCw } from "lucide-react";

interface BMICalculatorProps {
  userWeight: number; // weight in app preference (can be lbs or kg)
  userWeightUnit: "lbs" | "kg";
  onWeightChange?: (newWeight: number) => void;
}

export default function BMICalculator({
  userWeight,
  userWeightUnit,
  onWeightChange
}: BMICalculatorProps) {
  // Height state: keep in metric internally (cm) or separate based on preference
  const [heightCm, setHeightCm] = useState<number>(() => {
    const cached = localStorage.getItem("kombat_user_height_cm");
    return cached ? parseInt(cached) : 175; // default 175 cm (5'9")
  });

  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);

  // Sync feet/inches when heightCm changes (or keep dual mode)
  useEffect(() => {
    if (userWeightUnit === "lbs") {
      const totalInches = Math.round(heightCm / 2.54);
      const ft = Math.floor(totalInches / 12);
      const inch = totalInches % 12;
      setHeightFt(ft);
      setHeightIn(inch);
    }
  }, [userWeightUnit]);

  // Save selection
  const updateHeightCm = (val: number) => {
    const clean = Math.max(100, Math.min(250, val));
    setHeightCm(clean);
    localStorage.setItem("kombat_user_height_cm", String(clean));
  };

  const handleImperialHeightChange = (ft: number, inch: number) => {
    const totalInches = ft * 12 + inch;
    const cms = Math.round(totalInches * 2.54);
    setHeightCm(cms);
    localStorage.setItem("kombat_user_height_cm", String(cms));
  };

  // Convert weight to kg for standard formula, or execute in matching formula
  const weightKg = userWeightUnit === "kg" ? userWeight : userWeight * 0.45359237;
  const heightMeters = heightCm / 100;
  const bmiValue = heightMeters > 0 ? weightKg / (heightMeters * heightMeters) : 0;

  // Determine BMI category
  let category = "Normal";
  let colorClass = "text-emerald-400 bg-emerald-950/40 border-emerald-800/40";
  let progressPct = 50; // default middle
  let advisory = "Perfect balance. Stand strong in the arena.";

  if (bmiValue < 18.5) {
    category = "Underweight";
    colorClass = "text-amber-400 bg-amber-950/40 border-amber-800/40";
    progressPct = 20;
    advisory = "Consider caloric surpluses to build structural sparring power.";
  } else if (bmiValue >= 18.5 && bmiValue < 25) {
    category = "Healthy Weight";
    colorClass = "text-emerald-400 bg-emerald-950/40 border-emerald-800/50";
    progressPct = 45;
    advisory = "Perfect combat weight. High biomechanical strike efficiency!";
  } else if (bmiValue >= 25 && bmiValue < 30) {
    category = "Overweight";
    colorClass = "text-amber-500 bg-amber-950/30 border-amber-850/40";
    progressPct = 70;
    advisory = "Focus on aerobic speed-cutting drills to drop to lightweight class.";
  } else {
    category = "Obese Limit";
    colorClass = "text-red-400 bg-red-950/40 border-red-900/30";
    progressPct = 90;
    advisory = "High kinetic load detected. Perform low-impact defensive movements.";
  }

  return (
    <div className="bg-[#121215] border border-stone-850 border-stone-800/80 p-4 rounded-2xl relative shadow-md text-left space-y-3 font-space">
      <div className="flex items-center justify-between pb-1 border-b border-stone-800">
        <span className="text-[10px] text-zinc-300 font-extrabold uppercase tracking-widest flex items-center gap-1.5 font-mono">
          <Activity className="w-3.5 h-3.5 text-amber-500 animate-pulse-gentle" />
          Body Mass Index (BMI)
        </span>
        <span className="text-[8px] font-bold text-stone-500 uppercase">Interactive</span>
      </div>

      <div className="space-y-3.5">
        
        {/* Height Input Slider Section */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-wider text-stone-400">
            <span className="flex items-center gap-1">
              <Ruler className="w-3 h-3 text-stone-500" /> Height Input
            </span>
            <span className="text-stone-200 font-mono">
              {userWeightUnit === "kg" ? (
                `${heightCm} cm`
              ) : (
                `${heightFt}'${heightIn}"`
              )}
            </span>
          </div>

          {userWeightUnit === "kg" ? (
            <input
              type="range"
              min="120"
              max="220"
              step="1"
              value={heightCm}
              onChange={(e) => updateHeightCm(parseInt(e.target.value))}
              className="w-full h-1 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 bg-[#18181c] border border-stone-850 border-stone-800 rounded-xl p-1.5">
                <span className="text-[8.5px] text-stone-500 uppercase font-mono pl-1">Feet</span>
                <select
                  value={heightFt}
                  onChange={(e) => {
                    const f = parseInt(e.target.value);
                    setHeightFt(f);
                    handleImperialHeightChange(f, heightIn);
                  }}
                  className="w-full text-[10.5px] font-bold text-stone-200 bg-transparent py-0.5 focus:outline-none"
                >
                  {[4, 5, 6, 7].map(f => (
                    <option key={f} value={f} className="bg-stone-900 text-stone-200">{f} ft</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-1.5 bg-[#18181c] border border-stone-850 border-stone-800 rounded-xl p-1.5">
                <span className="text-[8.5px] text-stone-500 uppercase font-mono pl-1">Inch</span>
                <select
                  value={heightIn}
                  onChange={(e) => {
                    const i = parseInt(e.target.value);
                    setHeightIn(i);
                    handleImperialHeightChange(heightFt, i);
                  }}
                  className="w-full text-[10.5px] font-bold text-stone-200 bg-transparent py-0.5 focus:outline-none"
                >
                  {[0,1,2,3,4,5,6,7,8,9,10,11].map(i => (
                    <option key={i} value={i} className="bg-stone-900 text-stone-200">{i} in</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Current body weight indicator */}
        <div className="flex justify-between items-center bg-[#17171a]/40 p-2 border border-stone-850 border-stone-800/50 rounded-xl text-[9px]">
          <span className="text-stone-500 font-black uppercase flex items-center gap-1">
            <Scale className="w-3 h-3" /> Active Weight
          </span>
          <span className="text-stone-200 font-mono font-bold">
            {userWeight} {userWeightUnit}
          </span>
        </div>

        {/* BMI Output Display Card */}
        <div className="bg-[#18181c] border border-stone-850 border-stone-800 p-3 rounded-xl flex items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-[7.5px] text-stone-500 uppercase font-mono font-black tracking-widest">BODY MASS INDEX</p>
            <p className="text-2xl font-black text-stone-100 font-serif leading-none italic">
              {bmiValue.toFixed(1)}
            </p>
            <div className={`mt-1 text-[8px] font-black inline-block px-1.5 py-0.5 rounded border ${colorClass}`}>
              {category.toUpperCase()}
            </div>
          </div>

          <div className="w-[1px] h-10 bg-stone-800" />

          <div className="flex-1 space-y-1">
            <p className="text-[7.5px] text-stone-500 uppercase font-mono font-black tracking-widest flex items-center gap-0.5">
              <Info className="w-3 h-3 text-amber-500/80" /> ADVISORY NOTE
            </p>
            <p className="text-[8.5px] text-stone-400 font-sans leading-snug">
              {advisory}
            </p>
          </div>
        </div>

        {/* Simple visual category bar */}
        <div className="space-y-1">
          <div className="w-full h-1 bg-stone-900 rounded-full overflow-hidden flex relative">
            <div className="h-full bg-blue-500/40 w-[18%]" title="Underweight" />
            <div className="h-full bg-emerald-500 w-[27%]" title="Healthy Weight" />
            <div className="h-full bg-amber-550 bg-amber-550 bg-amber-500/80 w-[20%]" title="Overweight" />
            <div className="h-full bg-red-500 w-[35%]" title="Obese Limit" />

            <div 
              className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white border border-stone-900 shadow-sm transition-all duration-300"
              style={{ left: `${Math.min(95, Math.max(5, progressPct))}%` }}
            />
          </div>
          <div className="flex justify-between text-[7px] text-stone-600 font-mono">
            <span>18.5</span>
            <span>25.0</span>
            <span>30.0</span>
          </div>
        </div>

      </div>
    </div>
  );
}
