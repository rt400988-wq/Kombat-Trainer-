import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles, Zap, Flame, ShieldAlert, Award } from "lucide-react";

interface Dojo3DProps {
  strikes: number;
  combo: number;
  maxCombo: number;
  activeExercise: string;
  flowStateActive: boolean;
  bossHp: number;
  userHp: number;
  avatarSkin?: "classic" | "deadpool" | "ironman" | "spiderman";
}

export default function Dojo3DVisualizer({
  strikes = 0,
  combo = 0,
  maxCombo = 0,
  activeExercise = "NONE",
  flowStateActive = false,
  bossHp = 1000,
  userHp = 100,
  avatarSkin = "classic"
}: Dojo3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strikesRef = useRef(strikes);
  const comboRef = useRef(combo);
  const flowStateRef = useRef(flowStateActive);
  const activeExerciseRef = useRef(activeExercise);
  const avatarSkinRef = useRef(avatarSkin);

  // Stats display
  const [currentActionMsg, setCurrentActionMsg] = useState("Dojo Arena Ready");
  const [slashSparksFactor, setSlashSparksFactor] = useState(0);

  // Sync state refs to keep animation loop inputs pristine without reconstruction
  useEffect(() => {
    // Detect strike triggers
    if (strikes > strikesRef.current) {
      triggerStrikeFlash();
    }
    strikesRef.current = strikes;
    comboRef.current = combo;
    flowStateRef.current = flowStateActive;
    activeExerciseRef.current = activeExercise;
    avatarSkinRef.current = avatarSkin;
  }, [strikes, combo, flowStateActive, activeExercise, avatarSkin]);

  // Keep references to 3D elements for interactive animations
  const strikeTriggerRef = useRef<(() => void) | null>(null);

  const triggerStrikeFlash = () => {
    if (strikeTriggerRef.current) {
      strikeTriggerRef.current();
    }
    setSlashSparksFactor(prev => prev + 1);
    const actionWords = [
      "SHARP STRIKE!", "ZANGETSU SLASH!", "NEON IMPACT!", 
      "FLAME DIRECT!", "KOMBAT BURST!", "HYPER DRIFT!", 
      "ANIME SHOCKWAVE!", "DIRECT HOOK!", "SLIP DODGE!"
    ];
    const item = actionWords[Math.floor(Math.random() * actionWords.length)];
    setCurrentActionMsg(`${item} (Combo x${combo})`);
  };

  useEffect(() => {
    if (!canvasRef.current || !mountRef.current) return;

    const width = mountRef.current.clientWidth || 320;
    const height = mountRef.current.clientHeight || 450;

    // 1. Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    // Premium Minimalist Clay Studio Background (Warm Light Theme)
    scene.background = new THREE.Color(0xfcfbfa);
    scene.fog = new THREE.FogExp2(0xfcfbfa, 0.08);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 7.5);
    camera.lookAt(0, 1.8, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 2. Beautiful Soft studio lighting
    const ambientLight = new THREE.AmbientLight(0xfffdfa, 2.2);
    scene.add(ambientLight);

    const primaryLight = new THREE.DirectionalLight(0xd97706, 2.5); // gold amber light profile
    primaryLight.position.set(5, 8, 5);
    scene.add(primaryLight);

    const softSpotLight = new THREE.SpotLight(0xf43f5e, 3.0); // coral red spot highlight
 softSpotLight.position.set(-6, 6, -3);
    softSpotLight.distance = 25;
    softSpotLight.angle = Math.PI / 4;
    scene.add(softSpotLight);

    const coreLight = new THREE.PointLight(0x3b82f6, 2.0, 15); // soft focus portal blue
    coreLight.position.set(0, 1.5, 2);
    scene.add(coreLight);

    // 3. Elegant Sand-Gold Floor Grid
    const gridHelper = new THREE.GridHelper(40, 40, 0xd97706, 0xe2e0d5);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Add glowing circular neon patterns on the floor
    const ringGeo = new THREE.RingGeometry(1.8, 2.0, 32);
    const ringMat = new THREE.MeshBasicMaterial({ 
      color: 0x00F0FF, 
      side: THREE.DoubleSide, 
      transparent: true, 
      opacity: 0.35 
    });
    const floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = 0.02;
    scene.add(floorRing);

    // 4. Cyborg/Robot Dummy Sparring Entity
    const dummyGroup = new THREE.Group();
    dummyGroup.position.set(0, 0, 0);
    scene.add(dummyGroup);

    // Cyber visor/head
    const headGeo = new THREE.BoxGeometry(0.7, 0.7, 0.7);
    const headMat = new THREE.MeshStandardMaterial({ color: 0x18182b, roughness: 0.1 });
    const head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 3.2;
    dummyGroup.add(head);

    const visorGeo = new THREE.BoxGeometry(0.75, 0.18, 0.65);
    const visorMat = new THREE.MeshBasicMaterial({ color: 0xFF007A });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 3.2, 0.1);
    dummyGroup.add(visor);

    // Spine/Torso
    const chestGeo = new THREE.BoxGeometry(1.1, 1.4, 0.75);
    const chestMat = new THREE.MeshStandardMaterial({ 
      color: 0x312e81, 
      metalness: 0.8, 
      roughness: 0.2 
    });
    const chest = new THREE.Mesh(chestGeo, chestMat);
    chest.position.y = 2.1;
    dummyGroup.add(chest);

    // Glowing Power reactor core
    const coreGeo = new THREE.SphereGeometry(0.28, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.set(0, 2.1, 0.4);
    dummyGroup.add(core);

    // Segmented Shoulders and Boxing Gloves
    const shoulderL = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), new THREE.MeshStandardMaterial({ color: 0x1f1f3a }));
    shoulderL.position.set(-0.85, 2.5, 0);
    dummyGroup.add(shoulderL);

    const shoulderR = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 16), new THREE.MeshStandardMaterial({ color: 0x1f1f3a }));
    shoulderR.position.set(0.85, 2.5, 0);
    dummyGroup.add(shoulderR);

    // Boxing Gloves
    const gloveGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const gloveMatL = new THREE.MeshStandardMaterial({ color: 0xFF007A, roughness: 0.1 });
    const gloveMatR = new THREE.MeshStandardMaterial({ color: 0x8B5CF6, roughness: 0.1 });
    const fistL = new THREE.Mesh(gloveGeo, gloveMatL);
    fistL.position.set(-1.0, 2.0, 0.8);
    dummyGroup.add(fistL);

    const fistR = new THREE.Mesh(gloveGeo, gloveMatR);
    fistR.position.set(1.0, 2.0, 0.8);
    dummyGroup.add(fistR);

    // Standing pillar base (Dojo pedestal look)
    const baseGeo = new THREE.CylinderGeometry(0.8, 1.2, 0.4, 8);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1f1f3c, metalness: 0.2 });
    const customBase = new THREE.Mesh(baseGeo, baseMat);
    customBase.position.y = 0.2;
    scene.add(customBase);

    const standGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.5, 12);
    const standMat = new THREE.MeshStandardMaterial({ color: 0x18182b, metalness: 0.9, roughness: 0.1 });
    const standPole = new THREE.Mesh(standGeo, standMat);
    standPole.position.y = 0.95;
    scene.add(standPole);

    // 5. Anime Sharpness Slash Ribbon / Trail Effect
    const slashRibbonGroup = new THREE.Group();
    scene.add(slashRibbonGroup);

    const createSlashBlade = (colorHex: number, scaleY = 1.0) => {
      const slashGeo = new THREE.TorusGeometry(2.2, 0.08, 8, 48, Math.PI / 1.5);
      const slashMat = new THREE.MeshBasicMaterial({ 
        color: colorHex, 
        transparent: true, 
        opacity: 0,
        side: THREE.DoubleSide
      });
      const slashMesh = new THREE.Mesh(slashGeo, slashMat);
      slashMesh.scale.set(1, scaleY, 1);
      // Give it sharp razor tilt angles
      slashMesh.rotation.set(
        Math.random() * Math.PI, 
        Math.random() * Math.PI, 
        Math.random() * Math.PI
      );
      slashMesh.position.set(0, 1.8 + (Math.random() - 0.5), 0);
      slashRibbonGroup.add(slashMesh);
      return slashMesh;
    };

    const activeSlashes: THREE.Mesh[] = [];

    // 6. Particle Systems for Sharp Sparks Impact
    const sparklesCount = 80;
    const sparkGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(sparklesCount * 3);
    const velocities: number[] = [];
    const colors = new Float32Array(sparklesCount * 3);

    const colorOptions = [new THREE.Color(0x00F0FF), new THREE.Color(0xFF007A), new THREE.Color(0x8B5CF6)];

    for (let i = 0; i < sparklesCount; i++) {
      // Staged at center
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 2.0;
      positions[i * 3 + 2] = 0.5;

      // Burst velocity profiles
      velocities.push(
        (Math.random() - 0.5) * 0.15,
        (Math.random() + 0.1) * 0.15,
        (Math.random() - 0.5) * 0.15
      );

      const targetCol = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3] = targetCol.r;
      colors[i * 3 + 1] = targetCol.g;
      colors[i * 3 + 2] = targetCol.b;
    }

    sparkGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sparkGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Sharp cross sparks texture procedural fallback
    const sparkMaterial = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

    const sparkParticles = new THREE.Points(sparkGeo, sparkMaterial);
    scene.add(sparkParticles);

    // 7. Interactive Strike Slam trigger callback!
    strikeTriggerRef.current = () => {
      // 1. Shakes the camera slightly to deliver arcade tactile feedback
      camera.position.x += (Math.random() - 0.5) * 0.35;
      camera.position.y += (Math.random() - 0.5) * 0.35;

      // 2. Punch boxing gloves forward
      const isLeft = Math.random() > 0.5;
      if (isLeft) {
        fistL.position.z = 2.4;
        fistL.scale.set(1.4, 1.4, 1.4);
      } else {
        fistR.position.z = 2.4;
        fistR.scale.set(1.4, 1.4, 1.4);
      }

      // 3. Spawn a glorious sharp anime neon ribbon slash!
      const slashColor = Math.random() > 0.5 ? 0xFF007A : 0x00F0FF;
      const newSlash = createSlashBlade(slashColor, 0.4 + Math.random() * 0.8);
      (newSlash.material as THREE.MeshBasicMaterial).opacity = 0.95;
      activeSlashes.push(newSlash);

      // Keep group at reasonable count
      if (activeSlashes.length > 8) {
        const removed = activeSlashes.shift();
        if (removed) slashRibbonGroup.remove(removed);
      }

      // 4. Reset particle coordinates and ignite blast
      const posAttr = sparkParticles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < sparklesCount; i++) {
        // Explode from fist/center
        posAttr.setXYZ(
          i,
          (Math.random() - 0.5) * 0.5,
          2.0 + (Math.random() - 0.5) * 1.0,
          0.6 + (Math.random() - 0.5) * 0.5
        );
        // Randomise velocity vectors
        velocities[i * 3] = (Math.random() - 0.5) * 0.35;
        velocities[i * 3 + 1] = (Math.random() - 0.3) * 0.35;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
      }
      posAttr.needsUpdate = true;
      sparkMaterial.opacity = 1.0;
    };

    // 8. Dynamic Animation Render Loop
    let clock = new THREE.Clock();
    let animateId: number;

    const tick = () => {
      const elapsedTime = clock.getElapsedTime();

      // Apply dynamic colors to the 3D meshes based on selected avatar skin
      const s = avatarSkinRef.current;
      if (s === "deadpool") {
        headMat.color.setHex(0xb91c1c);
        visorMat.color.setHex(0x111111);
        chestMat.color.setHex(0x991b1b);
        coreMat.color.setHex(0x111111);
        gloveMatL.color.setHex(0x111111);
        gloveMatR.color.setHex(0xb91c1c);
      } else if (s === "ironman") {
        headMat.color.setHex(0xd97706);
        visorMat.color.setHex(0x22d3ee);
        chestMat.color.setHex(0xb91c1c);
        coreMat.color.setHex(0xffffff);
        gloveMatL.color.setHex(0xd97706);
        gloveMatR.color.setHex(0xb91c1c);
      } else if (s === "spiderman") {
        headMat.color.setHex(0xdc2626);
        visorMat.color.setHex(0xfafafa);
        chestMat.color.setHex(0x1d4ed8);
        coreMat.color.setHex(0x111111);
        gloveMatL.color.setHex(0xdc2626);
        gloveMatR.color.setHex(0x1d4ed8);
      } else {
        // classic
        headMat.color.setHex(0x1f2937);
        visorMat.color.setHex(0xf59e0b);
        chestMat.color.setHex(0x3b82f6);
        coreMat.color.setHex(0x10b981);
        gloveMatL.color.setHex(0xf43f5e);
        gloveMatR.color.setHex(0xd97706);
      }

      // Slow orbital rotate scene when idle
      dummyGroup.rotation.y = Math.sin(elapsedTime * 1.5) * 0.2;
      
      // Idle bobbing / ducking simulation (vital for martial training visualizer)
      let speedFactor = flowStateRef.current ? 3.0 : 1.25;
      let bobAmp = flowStateRef.current ? 0.15 : 0.08;
      
      dummyGroup.position.y = Math.sin(elapsedTime * speedFactor) * bobAmp;
      head.rotation.y = Math.sin(elapsedTime * 1.2) * 0.1;
      head.rotation.x = Math.sin(elapsedTime * 0.9) * 0.06;
      visor.material.opacity = 0.7 + Math.sin(elapsedTime * 10) * 0.3; // Visor neon flutter

      // Slowly pull boxing gloves back to target idle guard
      fistL.position.x = THREE.MathUtils.lerp(fistL.position.x, -1.0, 0.1);
      fistL.position.y = THREE.MathUtils.lerp(fistL.position.y, 2.0 + Math.sin(elapsedTime * 2) * 0.05, 0.1);
      fistL.position.z = THREE.MathUtils.lerp(fistL.position.z, 0.8, 0.1);
      fistL.scale.setScalar(THREE.MathUtils.lerp(fistL.scale.x, 1.0, 0.15));

      fistR.position.x = THREE.MathUtils.lerp(fistR.position.x, 1.0, 0.1);
      fistR.position.y = THREE.MathUtils.lerp(fistR.position.y, 2.0 + Math.cos(elapsedTime * 2.2) * 0.05, 0.1);
      fistR.position.z = THREE.MathUtils.lerp(fistR.position.z, 0.8, 0.1);
      fistR.scale.setScalar(THREE.MathUtils.lerp(fistR.scale.x, 1.0, 0.15));

      // Visualise active exercise custom posture
      if (activeExerciseRef.current === "SQUATS") {
        dummyGroup.position.y -= 0.65; // Bob deeply low
      } else if (activeExerciseRef.current === "SLIPS") {
        dummyGroup.position.x = Math.sin(elapsedTime * 4.5) * 0.8; // Sway left/right rapidly
      }

      // Slowly return camera to perfect gaze
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.1);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.5, 0.1);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.5, 0.1);

      // Animate neon background slashes & sharp speed bars
      for (let i = activeSlashes.length - 1; i >= 0; i--) {
        const slash = activeSlashes[i];
        const mat = slash.material as THREE.MeshBasicMaterial;

        // Propagate blade radial stretch to form katana style neon slices
        slash.scale.x += 0.045;
        slash.rotation.z += 0.08;
        mat.opacity -= 0.045;

        if (mat.opacity <= 0) {
          slashRibbonGroup.remove(slash);
          activeSlashes.splice(i, 1);
        }
      }

      // Animate blast particles (impact sparks)
      const posAttr = sparkParticles.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < sparklesCount; i++) {
        let px = posAttr.getX(i);
        let py = posAttr.getY(i);
        let pz = posAttr.getZ(i);

        // Apply velocity vector
        px += velocities[i * 3];
        py += velocities[i * 3 + 1];
        pz += velocities[i * 3 + 2];

        // Add subtle physics gravity pull
        velocities[i * 3 + 1] -= 0.008;

        posAttr.setXYZ(i, px, py, pz);
      }
      posAttr.needsUpdate = true;
      
      // Decay sparkles fadeout
      if (sparkMaterial.opacity > 0.05) {
        sparkMaterial.opacity -= 0.025;
      }

      // Rotate camera group orbital grid depending on combo height
      if (comboRef.current > 4) {
        scene.rotation.y = elapsedTime * 0.8;
      } else {
        scene.rotation.y = THREE.MathUtils.lerp(scene.rotation.y, 0, 0.05);
      }

      renderer.render(scene, camera);
      animateId = requestAnimationFrame(tick);
    };

    tick();

    // 9. Resize Observer Resilience
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width: newW, height: newH } = entries[0].contentRect;
      
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    });
    resizeObserver.observe(mountRef.current);

    // 10. Clean-Up on Unmount
    return () => {
      cancelAnimationFrame(animateId);
      resizeObserver.disconnect();
      
      // Memory recovery
      gridHelper.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      headGeo.dispose();
      headMat.dispose();
      visorGeo.dispose();
      visorMat.dispose();
      chestGeo.dispose();
      chestMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      gloveGeo.dispose();
      gloveMatL.dispose();
      gloveMatR.dispose();
      baseGeo.dispose();
      baseMat.dispose();
      standGeo.dispose();
      standMat.dispose();
      sparkGeo.dispose();
      sparkMaterial.dispose();

      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div ref={mountRef} className="w-full h-full relative overflow-hidden select-none flex flex-col justify-between bg-[#fcfbfa] border border-stone-200 rounded-2xl min-h-[300px] sm:min-h-[385px] shadow-sm">
      {/* 3D WebGL Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-0 cursor-grab active:cursor-grabbing" />

      {/* Modern HUD Frame Trim / Warm accents */}
      <div className="absolute inset-0 border-[2px] border-amber-500/10 rounded-2xl pointer-events-none z-10" />
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent pointer-events-none z-10 animate-pulse" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF007A]/40 to-transparent pointer-events-none z-10 animate-pulse" />

      {/* Top Left Status Ring */}
      <div className="absolute top-3 left-3 bg-white/95 border border-stone-200/90 px-2.5 py-1.5 rounded-xl shadow-xs flex items-center gap-1.5 z-10">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
        <div>
          <p className="text-[7.5px] leading-none font-bold text-stone-500 uppercase tracking-widest font-mono">3D Dojo sparring</p>
          <p className="text-[10px] font-black text-stone-800 font-mono leading-none mt-0.5 uppercase tracking-wide">
            {activeExercise === "NONE" ? "MEDITATING" : `ACTIVE: ${activeExercise}`}
          </p>
        </div>
      </div>

      {/* Top Right Strike Combo Multiplier Badge */}
      {combo > 0 && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white p-[1px] rounded-xl flex items-center z-10 shadow-[0_4px_12px_rgba(217,119,6,0.15)] shrink-0 animate-bounce">
          <div className="bg-white px-2.5 py-1 rounded-xl flex items-center gap-1">
            <Flame className="w-3 h-3 text-amber-500 fill-current" />
            <span className="text-xs font-black text-amber-600 font-mono whitespace-nowrap">{combo}X MULTIPLIER</span>
          </div>
        </div>
      )}

      {/* Bottom overlay status */}
      <div className="absolute bottom-3 inset-x-3 bg-white/95 border border-stone-200 px-3 py-2 rounded-xl shadow-xs flex justify-between items-center z-10">
        <div className="flex gap-1.5 items-center">
          <Zap className="w-3.5 h-3.5 text-amber-500 fill-current animate-pulse shrink-0" />
          <p className="text-[9px] font-mono text-stone-800 font-extrabold tracking-wide uppercase line-clamp-1 truncate">
            {currentActionMsg}
          </p>
        </div>
        <div className="flex gap-2 items-center text-[8.5px] font-bold text-stone-500 uppercase font-mono">
          <span className="text-stone-800">COINS: {strikes * 2 || 0}🟡</span>
          <span>•</span>
          <span className="text-stone-800">BOSSHP: {bossHp}</span>
        </div>
      </div>

      {/* Anime Spark Effect Overlay Layer */}
      {slashSparksFactor > 0 && (
        <div className="absolute inset-x-4 top-14 select-none pointer-events-none z-10 flex flex-col items-center">
          <span className="bg-amber-500 text-white rounded-lg px-2 py-0.5 border border-amber-400 text-[8.5px] font-black uppercase text-center tracking-widest shadow-lg shadow-amber-500/20 animate-ping">
            RAZOR IMPACT
          </span>
        </div>
      )}
    </div>
  );
}
