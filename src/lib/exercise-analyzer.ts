import { playDingSound, playLevelUpSound, playCriticalSound, playSlipSound } from "./audio-synth";

export interface AnalyzerState {
  bossHp: number;
  userHp: number;
  stamina: number;
  xp: number;
  combo: number;
  maxCombo: number;
  strikes: number;
  calories: number;
  rank: string;
  flowStateActive: boolean;
  stanceRequired: "ORTHODOX" | "SOUTHPAW" | "NONE";
  stanceSwitchTimer: number; 
  systemMessage: string;
  guardWarning: boolean;
  zenProgress: number;
  
  // High dopamine gamification states
  streakProgress: number;
  unlockedBadges: string[];
  caloriesTarget: number;
  dopamineLevel: number; // 0 to 10
}

export type ExerciseType = "JAB_CROSS" | "SPEED_BAG" | "SQUATS" | "SLIPS" | "PUSH_UPS" | "PULL_UPS";

export class ExerciseAnalyzer {
  private bossHp = 1000;
  private userHp = 100;
  private stamina = 100;
  private xp = 0;
  private combo = 0;
  private maxCombo = 0;
  private strikes = 0;
  private calories = 0;
  private flowStateActive = false;
  private flowStateStartTime = 0;

  // Exercise selection
  public activeExercise: ExerciseType = "JAB_CROSS";
  public caloriesTarget = 150; // Custom customizable goals

  // Badges Earned
  private unlockedBadgesSet = new Set<string>();

  // Inactivity & Boss Attacks
  private lastStrikeTime = Date.now();
  private lastBossAttackTime = Date.now();

  // Rhythm Kombat bpm and timing
  private bpm = 125;
  private lastBeatTime = Date.now();

  // Stance Switch Mechanic
  private stanceRequired: "ORTHODOX" | "SOUTHPAW" | "NONE" = "NONE";
  private stanceSwitchRequestedAt = 0;
  private lastStanceCheckTime = Date.now();

  // Frame delta tracking & Velocities
  private lastLeftWristY = 0;
  private lastRightWristY = 0;
  private lastLeftWristX = 0;
  private lastRightWristX = 0;
  private lastTime = Date.now();

  // Exercise tracking states
  private lastNoseX = 0.5;
  private lastNoseTime = Date.now();
  private squatStage: "UP" | "DOWN" = "UP";
  private maxSquatY = 0;
  private minSquatY = 1.0;

  // Audio Coaching Throttle
  private lastCoachedTime = 0;

  // Zen Breathing shoulder calibration
  private baseShoulderY: number | null = null;
  private lastBreathingActionTime = Date.now();
  private lastBreathingProgressUpdate = Date.now();
  private breathingState: "UP" | "DOWN" | "STABLE" = "STABLE";
  private zenProgress = 0;

  constructor() {
    if (typeof window !== "undefined") {
      this.lastBeatTime = Date.now();
      this.lastStrikeTime = Date.now();
      this.lastBossAttackTime = Date.now();
      this.lastStanceCheckTime = Date.now();
    }
  }

  private speak(text: string) {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      if (Date.now() - this.lastCoachedTime > 4000) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.2;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
        this.lastCoachedTime = Date.now();
      }
    }
  }

  public getRank(): string {
    if (this.xp < 300) return "White Belt Runner";
    if (this.xp < 800) return "Yellow Belt Striker";
    if (this.xp < 1800) return "Green Belt Warrior";
    if (this.xp < 3200) return "Brown Belt Master";
    if (this.xp < 5500) return "Black Belt Champion";
    if (this.xp < 9000) return "Grandmaster Combatant";
    return "Apex God";
  }

  public reset() {
    this.bossHp = 1000;
    this.userHp = 100;
    this.stamina = 100;
    this.xp = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.strikes = 0;
    this.calories = 0;
    this.flowStateActive = false;
    this.flowStateStartTime = 0;
    this.lastStrikeTime = Date.now();
    this.lastBossAttackTime = Date.now();
    this.stanceRequired = "NONE";
    this.zenProgress = 0;
    this.baseShoulderY = null;
    this.unlockedBadgesSet.clear();
    this.squatStage = "UP";
  }

  public update(landmarks: any, mode: "NORMAL" | "BLIND" | "ZEN" = "NORMAL"): AnalyzerState {
    const now = Date.now();
    const deltaTime = (now - this.lastTime) / 1000;
    this.lastTime = now;

    let systemMessage = "";
    let guardWarning = false;

    if (!landmarks || landmarks.length === 0) {
      this.processInactivity(now);
      return this.buildState(systemMessage, guardWarning);
    }

    const nose = landmarks[0];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const leftWrist = landmarks[15];
    const rightWrist = landmarks[16];
    const leftHip = landmarks[23];
    const rightHip = landmarks[24];

    // ZEN BREATHING RECOVERY MODE
    if (mode === "ZEN" && leftShoulder && rightShoulder) {
      const avgShoulderY = (leftShoulder.y + rightShoulder.y) / 2;
      if (this.baseShoulderY === null) {
        this.baseShoulderY = avgShoulderY;
        this.lastBreathingActionTime = now;
      }

      const diff = avgShoulderY - this.baseShoulderY;
      
      if (diff < -0.012) {
        if (this.breathingState !== "UP") {
          this.breathingState = "UP";
          this.zenProgress = Math.min(100, this.zenProgress + 15);
          this.stamina = Math.min(100, this.stamina + 20);
          systemMessage = "DEEP BREATH INHALE! ENERGY INBOUND.";
          this.speak("Inhale.");
          playDingSound(5);
        }
      } else if (diff > 0.012) {
        if (this.breathingState !== "DOWN") {
          this.breathingState = "DOWN";
          this.zenProgress = Math.min(100, this.zenProgress + 15);
          this.stamina = Math.min(100, this.stamina + 20);
          systemMessage = "EXHALE RELEASE! ZEN STATUS ACTIVE.";
          this.speak("Exhale.");
          playDingSound(8);
          if (this.zenProgress >= 80) {
            this.unlockBadge("Zen Breath Demon");
          }
        }
      }

      this.baseShoulderY = this.baseShoulderY * 0.98 + avgShoulderY * 0.02;
    } else {
      this.baseShoulderY = null;
      this.zenProgress = Math.max(0, this.zenProgress - deltaTime * 15);
    }

    // MULTI-EXERCISE DETECTORS (Highly Responsive Rules)
    let strikeDetected = false;
    let strikeType = "";

    if (this.activeExercise === "JAB_CROSS") {
      // Hand velocities (wrists) moving back and forth
      let leftWristVel = 0;
      let rightWristVel = 0;

      if (leftWrist && rightWrist) {
        leftWristVel = Math.sqrt(
          Math.pow(leftWrist.x - this.lastLeftWristX, 2) +
          Math.pow(leftWrist.y - this.lastLeftWristY, 2)
        ) / (deltaTime || 0.0163);

        rightWristVel = Math.sqrt(
          Math.pow(rightWrist.x - this.lastRightWristX, 2) +
          Math.pow(rightWrist.y - this.lastRightWristY, 2)
        ) / (deltaTime || 0.0163);

        this.lastLeftWristX = leftWrist.x;
        this.lastLeftWristY = leftWrist.y;
        this.lastRightWristX = rightWrist.x;
        this.lastRightWristY = rightWrist.y;
      }

      const velocityThreshold = 1.95;
      if (leftWristVel > velocityThreshold || rightWristVel > velocityThreshold) {
        strikeDetected = true;
        strikeType = leftWristVel > rightWristVel ? "LEFT JAB" : "RIGHT CROSS";
      }

    } else if (this.activeExercise === "SPEED_BAG") {
      // Wrists must be above shoulders. Circular/frequent oscillations register score.
      if (leftWrist && rightWrist && leftShoulder && rightShoulder) {
        const handsRaised = leftWrist.y < leftShoulder.y && rightWrist.y < rightShoulder.y;
        if (handsRaised) {
          const lSpeed = Math.abs(leftWrist.x - this.lastLeftWristX) + Math.abs(leftWrist.y - this.lastLeftWristY);
          const rSpeed = Math.abs(rightWrist.x - this.lastRightWristX) + Math.abs(rightWrist.y - this.lastRightWristY);
          if ((lSpeed + rSpeed) > 0.06) {
            strikeDetected = true;
            strikeType = "SPEED BAG HIT";
          }
          this.lastLeftWristX = leftWrist.x;
          this.lastLeftWristY = leftWrist.y;
          this.lastRightWristX = rightWrist.x;
          this.lastRightWristY = rightWrist.y;
        }
      }

    } else if (this.activeExercise === "SQUATS") {
      // Using horizontal pelvis joints relative to shoulders and vertical motion
      if (leftHip && rightHip && leftShoulder && rightShoulder) {
        const avgHipY = (leftHip.y + rightHip.y) / 2;
        const avgShoulderY = (leftShoulder.y + rightShoulder.y) / 2;
        const chestHeight = avgHipY - avgShoulderY;

        // Keep a rolling window of max & min vertical hip positions
        if (avgHipY > this.maxSquatY) this.maxSquatY = avgHipY;
        if (avgHipY < this.minSquatY) this.minSquatY = avgHipY;

        if (this.squatStage === "UP" && avgHipY > 0.65) {
          this.squatStage = "DOWN";
          systemMessage = "SQUAT DOWN DETECTED. HOLD FORM!";
        } else if (this.squatStage === "DOWN" && avgHipY < 0.58) {
          this.squatStage = "UP";
          strikeDetected = true;
          strikeType = "PERFECT SQUAT REBOUND";
        }
      }

    } else if (this.activeExercise === "SLIPS") {
      // Left / Right head displacements (nose coordinate shifts)
      if (nose) {
        const noseDX = nose.x - this.lastNoseX;
        const noseSpeed = Math.abs(noseDX) / (deltaTime || 0.016);
        if (noseSpeed > 1.2) {
          strikeDetected = true;
          strikeType = noseDX > 0 ? "SLIP WEST" : "SLIP EAST";
          playSlipSound();
        }
        this.lastNoseX = nose.x;
      }
    } else if (this.activeExercise === "PUSH_UPS") {
      // 10 push ups variant tracking: shoulder down below wrist/waist plane and rebound back up
      if (leftShoulder && rightShoulder) {
        const avgShoulderY = (leftShoulder.y + rightShoulder.y) / 2;
        if (this.squatStage === "UP" && avgShoulderY > 0.63) {
          this.squatStage = "DOWN";
          systemMessage = "PUSH-UP descent detected! Keep core engaged!";
          this.speak("Down");
        } else if (this.squatStage === "DOWN" && avgShoulderY < 0.51) {
          this.squatStage = "UP";
          strikeDetected = true;
          strikeType = "PUSH-UP REP COMPLETE";
          this.speak("Push up success! Maintain standard!");
        }
      }
    } else if (this.activeExercise === "PULL_UPS") {
      // 3 pull ups variant tracking: nose Y rises above shoulders/wrists
      if (nose && leftShoulder && rightShoulder) {
        const avgShoulderY = (leftShoulder.y + rightShoulder.y) / 2;
        if (this.squatStage === "DOWN" && nose.y < avgShoulderY - 0.04) {
          this.squatStage = "UP";
          strikeDetected = true;
          strikeType = "PULL-UP REP COMPLETE";
          this.speak("Pull up success! Chin above bar!");
        } else if (this.squatStage === "UP" && nose.y > avgShoulderY + 0.04) {
          this.squatStage = "DOWN";
          systemMessage = "PULL-UP descent detected!";
        }
      }
    }

    // RESOLVE ACTION / DOPAMINE STRIKES
    if (strikeDetected) {
      this.strikes++;
      this.lastStrikeTime = now;
      
      const calorieBurnMultiplier = (this.activeExercise === "SQUATS" || this.activeExercise === "PUSH_UPS" || this.activeExercise === "PULL_UPS") ? 0.35 : 0.185;
      this.calories += calorieBurnMultiplier;

      let baseDamage = Math.round((Math.random() * 10 + 15));
      let xpAwarded = (this.activeExercise === "SQUATS" || this.activeExercise === "PUSH_UPS" || this.activeExercise === "PULL_UPS") ? 40 : 20;
      let multiplier = 1;

      this.combo++;
      if (this.combo > this.maxCombo) {
        this.maxCombo = this.combo;
      }

      // Web Audio sound feedback triggering
      playDingSound(this.combo);

      if (this.combo >= 15) {
        this.flowStateActive = true;
        multiplier *= 3;
        systemMessage = "FLOW ENERGIZER: 3X MULTIPLIER UNLOCKED!";
        this.unlockBadge("Flow Unleashed");
      }

      // Rhythm beat sync
      const beatInterval = 60000 / this.bpm;
      const timeSinceLastPulse = (now - this.lastBeatTime) % beatInterval;
      const isWithinBeatWindow = timeSinceLastPulse < 140 || (beatInterval - timeSinceLastPulse) < 140;

      if (isWithinBeatWindow) {
        multiplier *= 2;
        xpAwarded *= 2;
        systemMessage = `${strikeType || "ACTION"} RHYTHM BOOST! +2X DAMAGE`;
        this.speak("Perfect rhythm.");
        this.unlockBadge("Rhythm Engine Verified");
      }

      const totalDamageToBoss = baseDamage * multiplier;
      this.bossHp = Math.max(0, this.bossHp - totalDamageToBoss);
      this.xp += xpAwarded;

      // Unlock high streak badge
      if (this.combo >= 25) {
        this.unlockBadge("Godlike Combo Master");
      }

      if (this.strikes >= 50) {
        this.unlockBadge("Fists of Apex Steel");
      }

      if (this.calories >= this.caloriesTarget) {
        this.unlockBadge("Caloric Goal Conquered");
      }

      if (this.bossHp <= 0) {
        this.xp += 1000;
        playCriticalSound();
        playLevelUpSound();
        systemMessage = "NEMESIS DEFEATED! MASSIVE MULTIPLIER +1,000 XP!";
        this.speak("Boss destroyed! Excellent strike!");
        this.bossHp = 1000;
        this.unlockBadge("Nemesis Slayer Elite");
      }
    }

    // Stamina depletion / recover
    if (strikeDetected) {
      const staminaTax = this.activeExercise === "SQUATS" ? 8 : 4;
      this.stamina = Math.max(0, this.stamina - staminaTax);
    } else {
      const recoveryMultiplier = mode === "ZEN" ? 22 : 6;
      this.stamina = Math.min(100, this.stamina + deltaTime * recoveryMultiplier);
    }

    // Guard Check: Hands below nose
    if (this.stamina < 30 && leftWrist && rightWrist && nose) {
      if (leftWrist.y > nose.y || rightWrist.y > nose.y) {
        guardWarning = true;
        systemMessage = "GUARD DEFICIT! RAISE YOUR WRISTS!";
        this.speak("Keep guard up!");
      }
    }

    // TACTICAL STANCE SWITCH PROMPT (addictive rhythm feedback)
    if (this.stanceRequired !== "NONE") {
      const timeRemaining = 1500 - (now - this.stanceSwitchRequestedAt);
      if (timeRemaining > 0) {
        if (leftHip && rightHip) {
          const isOrthodoxJoint = leftHip.z < rightHip.z;
          const isSouthpawJoint = rightHip.z < leftHip.z;

          if (
            (this.stanceRequired === "ORTHODOX" && isOrthodoxJoint) ||
            (this.stanceRequired === "SOUTHPAW" && isSouthpawJoint)
          ) {
            this.xp += 220;
            systemMessage = `STANCE INTERLOCK ACTIVE! +220 XP`;
            this.speak("Perfect switch.");
            playLevelUpSound();
            this.stanceRequired = "NONE";
            this.unlockBadge("Tactical Adaptation");
          }
        }
      } else {
        this.stanceRequired = "NONE";
      }
    } else {
      if (now - this.lastStanceCheckTime > 18000) {
        if (Math.random() < 0.45 && now - this.lastStrikeTime < 6000) {
          this.stanceRequired = Math.random() > 0.5 ? "ORTHODOX" : "SOUTHPAW";
          this.stanceSwitchRequestedAt = now;
          systemMessage = `TACTICAL SWITCH: ALIGN ${this.stanceRequired} STANCE!`;
          this.speak(`Switch stance to ${this.stanceRequired}.`);
        }
        this.lastStanceCheckTime = now;
      }
    }

    this.processInactivity(now);

    return this.buildState(systemMessage, guardWarning);
  }

  private unlockBadge(badgeName: string) {
    if (!this.unlockedBadgesSet.has(badgeName)) {
      this.unlockedBadgesSet.add(badgeName);
      this.speak(`Unlocked badge: ${badgeName}!`);
      playLevelUpSound();
    }
  }

  private processInactivity(now: number) {
    const idleDuration = now - this.lastStrikeTime;
    const timeSinceLastAttack = now - this.lastBossAttackTime;

    if (idleDuration > 4000) {
      if (timeSinceLastAttack > 3000) {
        this.userHp = Math.max(0, this.userHp - 10);
        this.combo = 0;
        this.flowStateActive = false;
        this.lastBossAttackTime = now;
        this.speak("Dodge!");

        if (this.userHp <= 0) {
          this.speak("K.O. Game over.");
          this.userHp = 100;
          this.xp = Math.max(0, this.xp - 100);
        }
      }
    }
  }

  private buildState(systemMessage: string, guardWarning: boolean): AnalyzerState {
    const stanceTimerLeft = this.stanceRequired !== "NONE"
      ? Math.max(0, 1500 - (Date.now() - this.stanceSwitchRequestedAt))
      : 0;

    // Calculate progression inside streak milestones
    let streakProg = (this.combo % 10) * 10;
    if (this.combo === 0) streakProg = 0;

    // Calculate dynamic dopamine score
    let dopLevel = Math.min(10, Math.floor(this.combo / 3));

    return {
      bossHp: Math.round(this.bossHp),
      userHp: Math.round(this.userHp),
      stamina: Math.round(this.stamina),
      xp: this.xp,
      combo: this.combo,
      maxCombo: this.maxCombo,
      strikes: this.strikes,
      calories: Math.round(this.calories * 10) / 10,
      rank: this.getRank(),
      flowStateActive: this.flowStateActive,
      stanceRequired: this.stanceRequired,
      stanceSwitchTimer: stanceTimerLeft,
      systemMessage,
      guardWarning,
      zenProgress: Math.round(this.zenProgress),
      streakProgress: streakProg,
      unlockedBadges: Array.from(this.unlockedBadgesSet),
      caloriesTarget: this.caloriesTarget,
      dopamineLevel: dopLevel
    };
  }
}
