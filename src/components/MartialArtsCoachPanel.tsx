import React, { useState, useEffect } from "react";
import { 
  Tv, Sparkles, Award, Volume2, ShieldAlert, Heart, 
  Flame, Music, Lightbulb, UserCheck, HelpCircle, Dumbbell 
} from "lucide-react";

interface MartialArtsCoachPanelProps {
  activeExercise: string;
  avatarSkin: string;
  onSkinChange: (skin: "classic" | "deadpool" | "ironman" | "spiderman") => void;
  userWeight: number;
  userWeightUnit: "lbs" | "kg";
  combo: number;
  stamina: number;
}

export default function MartialArtsCoachPanel({
  activeExercise,
  avatarSkin,
  onSkinChange,
  userWeight,
  userWeightUnit,
  combo,
  stamina
}: MartialArtsCoachPanelProps) {
  // 1. Voice Coach Selector
  const [selectedCoach, setSelectedCoach] = useState<"sensei" | "deadpool" | "tony" | "spidey">("sensei");
  const [isTrollMode, setIsTrollMode] = useState<boolean>(true);
  
  // 2. Tutorial step tracking
  const [showTutorial, setShowTutorial] = useState<boolean>(false);

  // 3. Nutrition Planner states
  const [nutritionGoal, setNutritionGoal] = useState<"bulk" | "shred" | "endurance">("bulk");

  // 4. Synth pack preset
  const [synthPreset, setSynthPreset] = useState<string>("Cyberpunk Doom");

  // 5. Training level selection
  const [trainingIntensity, setTrainingIntensity] = useState<"normal" | "iron" | "apex">("normal");

  // Sarcastic "troll" quotes lookup
  const getCoachQuotes = () => {
    switch (selectedCoach) {
      case "deadpool":
        return {
          intro: "Look ma, I'm a video game! Hit that start button and let's kick some pixels to high heaven!",
          guide: "Listen up! Keep your fists up or I'm replacing your health bar with chimichanga coupons.",
          wrong: "Oh boy... that punch had the kinetic power of a wet noodle. Are we sparring or playing tag with a snail?",
          stop: "Hello? Is this thing on? Did you space out thinking about Ryan Reynolds, or are your legs just on strike?",
          howTo: "To jab/cross, extend your arms. To squat, pretend you're sitting on a very posh tiny toilet."
        };
      case "tony":
        return {
          intro: "Calibration optimal. Iron HUD activated. Let's run a full kinetic performance sweep.",
          guide: "Keep your guard aligned at eye level. Let the kinetic stabilizers absorb the counter-force.",
          wrong: "Form disparity detected. Jarvis, flag this user's kinetic posture. We need 15% more shoulder extension.",
          stop: "Zero progression detected. Did we have power grid failure, or are you running on emergency backup juice?",
          howTo: "Extend fists forward with a rotational snap. Let the suit's artificial alignment guide your stance."
        };
      case "spidey":
        return {
          intro: "Hey! Ready to bounce, slip, and dodge? Remember, great power comes with... great sweatiness!",
          guide: "Keep light on your feet! You gotta be ready to dodge those green goblin bombs!",
          wrong: "Whoa, watch those wrists! You're swinging like a spider web caught in a hair dryer!",
          stop: "Did you get stuck in sticky web glue? Keep those knees moving, ninja buddy!",
          howTo: "Nose displacement triggers slips. Duck left and right rapidly to avoid gettin' clobbered!"
        };
      default:
        return {
          intro: "Enter the temple. Master your breath. Align your skeletal frame to the core rhythm.",
          guide: "Do not gaze at your phone. Gaze directly into the virtual target plane. Keep fists up.",
          wrong: "Form error! Dropping your guard is the fastest invitation of catastrophic face-meeting-floor.",
          stop: "Your stance is empty. Do not stop in the center of the battlefield. Re-ignite your core fire!",
          howTo: "Squats require deep pelvis carriage down to Y level 0.65, then immediate recoil. Stay focused."
        };
    }
  };

  const activeQuotes = getCoachQuotes();

  // Voice synthesis announcer
  const announceQuote = (quoteType: "guide" | "wrong" | "stop" | "howTo") => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      let text = activeQuotes[quoteType];
      if (isTrollMode && (quoteType === "wrong" || quoteType === "stop")) {
        text = `[ALERT] ${text}`;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.15;
      utterance.pitch = selectedCoach === "spidey" ? 1.2 : selectedCoach === "deadpool" ? 1.05 : 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Sync state: auto-change 3D avatar skin depending on selected coach for beautiful continuity
  useEffect(() => {
    if (selectedCoach === "deadpool") {
      onSkinChange("deadpool");
    } else if (selectedCoach === "tony") {
      onSkinChange("ironman");
    } else if (selectedCoach === "spidey") {
      onSkinChange("spiderman");
    } else {
      onSkinChange("classic");
    }
  }, [selectedCoach]);

  // Handle auto-trolling on combo drop or low-stamina stopping
  useEffect(() => {
    if (stamina < 30 && stamina > 0) {
      // guard dropping troll trigger
      const timer = setTimeout(() => {
        announceQuote("wrong");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [stamina]);

  useEffect(() => {
    if (combo > 0 && combo % 15 === 0) {
      announceQuote("guide");
    }
  }, [combo]);

  // Compute nutrition plan values based on weight input
  const baseWeightKg = userWeightUnit === "kg" ? userWeight : userWeight * 0.453592;
  const computedCalories = Math.round(
    nutritionGoal === "bulk" 
      ? baseWeightKg * 35 
      : nutritionGoal === "shred" 
        ? baseWeightKg * 24 
        : baseWeightKg * 29
  );
  const proteinGrams = Math.round(baseWeightKg * 2.0);
  const carbsGrams = Math.round((computedCalories * 0.45) / 4);
  const fatsGrams = Math.round((computedCalories * 0.25) / 9);

  return (
    <div className="bg-white border border-stone-200 p-4 rounded-2xl shadow-[0_4px_24px_rgba(40,40,30,0.04)] space-y-4 text-left font-space text-stone-800">
      
      {/* Title */}
      <div className="flex items-center justify-between border-b border-stone-100 pb-2">
        <span className="text-[10px] text-stone-800 font-extrabold uppercase tracking-widest flex items-center gap-1.5 font-mono">
          <UserCheck className="w-4 h-4 text-amber-500" />
          MULTIVERSE AI COACH & ARENA HUB
        </span>
        <span className="text-[8px] bg-amber-150 text-amber-600 px-1.5 py-0.5 rounded-md font-black font-mono">
          COACHING LIVE
        </span>
      </div>

      {/* Selector of Coach Characters with avatar skins sync */}
      <div className="space-y-2">
        <label className="text-[9px] text-stone-500 uppercase tracking-wider font-extrabold block">
          Select Your Combat Coach & Skin:
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          <button
            onClick={() => setSelectedCoach("sensei")}
            className={`px-2 py-2 text-center rounded-xl font-bold text-[10px] transition-all cursor-pointer flex flex-col items-center justify-center border ${
              selectedCoach === "sensei"
                ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600"
            }`}
          >
            <span className="text-sm">🥋</span>
            <span className="text-[8.5px] mt-0.5">APEX SENSEI</span>
          </button>
          
          <button
            onClick={() => setSelectedCoach("deadpool")}
            className={`px-2 py-2 text-center rounded-xl font-bold text-[10px] transition-all cursor-pointer flex flex-col items-center justify-center border ${
              selectedCoach === "deadpool"
                ? "bg-red-600 text-white border-red-600 shadow-sm"
                : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600"
            }`}
          >
            <span className="text-sm">🔴</span>
            <span className="text-[8.5px] mt-0.5">DEADPOOL 3D</span>
          </button>

          <button
            onClick={() => setSelectedCoach("tony")}
            className={`px-2 py-2 text-center rounded-xl font-bold text-[10px] transition-all cursor-pointer flex flex-col items-center justify-center border ${
              selectedCoach === "tony"
                ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600"
            }`}
          >
            <span className="text-sm">🟡</span>
            <span className="text-[8.5px] mt-0.5">IRON MAN 3D</span>
          </button>

          <button
            onClick={() => setSelectedCoach("spidey")}
            className={`px-2 py-2 text-center rounded-xl font-bold text-[10px] transition-all cursor-pointer flex flex-col items-center justify-center border ${
              selectedCoach === "spidey"
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600"
            }`}
          >
            <span className="text-sm">🔵</span>
            <span className="text-[8.5px] mt-0.5">SPIDER-MAN 3D</span>
          </button>
        </div>
      </div>

      {/* Sarcastic Troll Mode Switch */}
      <div className="flex items-center justify-between bg-stone-50 border border-stone-150 p-2.5 rounded-xl">
        <div className="space-y-0.5">
          <p className="text-[9.5px] font-black text-stone-700 uppercase leading-none">TAUNT & TROLL MODE</p>
          <p className="text-[8px] text-stone-500 leading-normal">Bot teases you for stopping or doing wrong reps.</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            checked={isTrollMode} 
            onChange={(e) => setIsTrollMode(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-8 h-4.5 bg-stone-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:height-3.5 after:w-3.5 after:transition-all peer-checked:bg-amber-500"></div>
        </label>
      </div>

      {/* Coach Intro speech action tile */}
      <div className="bg-[#fffbeb] border border-amber-100 p-3 rounded-xl space-y-1.5">
        <p className="text-[8px] text-amber-600 font-extrabold uppercase font-mono tracking-widest flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Speak Coaching Advice
        </p>
        <p className="text-[9px] text-stone-600 italic leading-snug">
          "{activeQuotes.intro}"
        </p>
        <div className="grid grid-cols-2 gap-1 mt-1">
          <button
            onClick={() => announceQuote("guide")}
            className="bg-white border border-stone-200 hover:bg-stone-50 text-[8px] font-bold text-stone-700 py-1 px-2 rounded-lg cursor-pointer transition-all uppercase text-center"
          >
            📣 General Tips
          </button>
          <button
            onClick={() => announceQuote("wrong")}
            className="bg-white border border-stone-200 hover:bg-stone-50 text-[8px] font-bold text-red-600 py-1 px-2 rounded-lg cursor-pointer transition-all uppercase text-center"
          >
            🔥 Troll Me!
          </button>
        </div>
      </div>

      {/* 1. TUTORIAL CORNER (How to perform Exercises if you don't know them) */}
      <div className="border border-stone-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowTutorial(!showTutorial)}
          className="w-full bg-stone-50 px-3 py-2 text-stone-700 font-extrabold text-[9.5px] uppercase flex justify-between items-center cursor-pointer hover:bg-stone-100 transition-colors"
        >
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-stone-500" />
            Exercise Guide Dictionary
          </span>
          <span>{showTutorial ? "▲" : "▼"}</span>
        </button>
        
        {showTutorial && (
          <div className="p-3 bg-white space-y-2.5 text-[9px] border-t border-stone-100">
            <div className="space-y-1 bg-stone-50/50 p-2 rounded-lg border border-stone-100">
              <p className="font-extrabold text-stone-800 uppercase flex items-center gap-1">🥊 JABS & CROSSES</p>
              <p className="text-stone-500 leading-normal">Throw rapid left/right punches into the webcam camera space. Move hand back and forth fast to trigger speed detection.</p>
            </div>
            <div className="space-y-1 bg-stone-50/50 p-2 rounded-lg border border-stone-100">
              <p className="font-extrabold text-stone-800 uppercase">🦵 EXTREME SQUATS</p>
              <p className="text-stone-500 leading-normal">Keep feet planted. Lower hips below core plane. Let chest Y factor drop on webcam feed, then sprint upward to standard posture.</p>
            </div>
            <div className="space-y-1 bg-stone-50/50 p-2 rounded-lg border border-stone-100">
              <p className="font-extrabold text-stone-800 uppercase">🛡️ Posture Slips</p>
              <p className="text-stone-500 leading-normal">Lean your head left and right smoothly. Your nose displacement triggers slips to dodge the incoming boss strike!</p>
            </div>
            <button
              onClick={() => announceQuote("howTo")}
              className="w-full bg-[#f3f4f6] text-stone-700 font-bold py-1 px-2 rounded-lg text-[8.5px] uppercase tracking-wider hover:bg-stone-200 transition-colors cursor-pointer text-center"
            >
              🎤 Read "How to" Aloud
            </button>
          </div>
        )}
      </div>

      {/* 2. DAILY DIET & NUTRITION COMBAT PLANNER */}
      <div className="border border-stone-150 p-3 rounded-xl bg-stone-50/50 space-y-2.5">
        <p className="text-[9px] text-stone-500 font-extrabold uppercase tracking-wide">
          🥑 Combat Nutrition Optimizer (Live)
        </p>
        <div className="flex gap-1.5">
          {["bulk", "shred", "endurance"].map((goal) => (
            <button
              key={goal}
              onClick={() => setNutritionGoal(goal as any)}
              className={`flex-1 py-1 rounded-lg text-[8px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                nutritionGoal === goal
                  ? "bg-amber-500 text-white shadow-xs"
                  : "bg-white border border-stone-200 text-stone-500 hover:bg-stone-50"
              }`}
            >
              {goal}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-white p-2 rounded-lg border border-stone-100 shadow-xs">
            <p className="text-[17px] font-black text-stone-800">{computedCalories} kcal</p>
            <p className="text-[7.5px] text-stone-500 uppercase tracking-widest font-mono">ENERGY BUDGET</p>
          </div>
          <div className="bg-white p-2 rounded-lg border border-stone-100 shadow-xs flex flex-col justify-center">
            <div className="flex justify-between items-center text-[8px] text-stone-600 font-mono px-1">
              <span>PROT:</span>
              <span className="font-bold text-stone-800">{proteinGrams}g</span>
            </div>
            <div className="flex justify-between items-center text-[8px] text-stone-600 font-mono px-1">
              <span>CARB:</span>
              <span className="font-bold text-stone-800">{carbsGrams}g</span>
            </div>
            <div className="flex justify-between items-center text-[8px] text-stone-600 font-mono px-1">
              <span>FATS:</span>
              <span className="font-bold text-stone-800">{fatsGrams}g</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CARDIO ESTIMATOR & HEART RATE ZONES */}
      <div className="bg-[#eff6ff] border border-blue-100 p-3 rounded-xl space-y-1.5 text-[9px] text-stone-700">
        <p className="text-[8.5px] uppercase font-mono font-black text-blue-600 tracking-widest flex items-center gap-1">
          <Heart className="w-3.5 h-3.5 animate-pulse text-rose-500" /> Target Heart Zone Estimator
        </p>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[8.5px]">
          <div className="bg-white p-1 rounded border border-blue-50/50">
            <p className="font-black font-mono text-emerald-600">110-130</p>
            <p className="text-[6.5px] text-stone-400 uppercase">FAT BURN</p>
          </div>
          <div className="bg-white p-1 rounded border border-blue-50/50">
            <p className="font-black font-mono text-blue-600">135-155</p>
            <p className="text-[6.5px] text-stone-400 uppercase">AEROBIC</p>
          </div>
          <div className="bg-white p-1 rounded border border-blue-50/50">
            <p className="font-black font-mono text-rose-600">160-185</p>
            <p className="text-[6.5px] text-stone-400 uppercase">PEAK LIMIT</p>
          </div>
        </div>
      </div>

      {/* 4. SOUNDTRACK SYNTHESE PRESETS */}
      <div className="border border-stone-200 p-3 rounded-xl space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-[8.5px] uppercase font-mono font-black text-stone-500 tracking-wide flex items-center gap-1">
            <Music className="w-3.5 h-3.5" /> Audio Synth Pack
          </span>
          <span className="text-[7.5px] text-stone-400 uppercase font-bold">Adrenaline Loop</span>
        </div>
        <select
          value={synthPreset}
          onChange={(e) => setSynthPreset(e.target.value)}
          className="w-full text-[9px] font-black bg-stone-50 border border-stone-250 p-1.5 rounded-lg text-stone-700 font-mono focus:outline-none"
        >
          {["Cyberpunk Doom", "Retro 8-Bit Dojo", "Orchestral Samurai", "Chiptune Arena"].map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* 5. DOPAMINE BOOST LEVEL */}
      <div className="bg-stone-50 border border-stone-200 rounded-xl p-2.5 flex items-center justify-between text-[9px]">
        <div className="space-y-0.5">
          <p className="font-black text-stone-500 uppercase tracking-widest font-mono">DOPAMINE MOMENTUM</p>
          <p className="text-stone-800 font-bold">Rampage Combo Streak: {combo} reps</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-black text-amber-500 font-mono">
            x{(1 + combo * 0.15).toFixed(2)}
          </p>
          <p className="text-[7px] text-stone-400 uppercase tracking-widest font-mono">MULTIPLIER</p>
        </div>
      </div>

    </div>
  );
}
