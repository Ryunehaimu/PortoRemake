import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Pod042 } from './Pod042Model';
import { sounds } from '../../utils/soundEffects';
import { Sparkles, Crosshair, RefreshCw, Upload, Play, ShieldAlert, Cpu, Bot, Flame } from 'lucide-react';

export default function RobotScene({
  onPodSpeak,
  currentReport,
  activeSection = 'hero',
  side = 'right', // 'right' | 'left' | 'center'
  heightClass = 'h-[460px] lg:h-[560px]',
  showControls = true,
  interactive = true,
}) {
  const containerRef = useRef(null);
  const [modelType, setModelType] = useState('pod042_glb'); // 'pod042_glb' | 'robotExpressive' | 'pod042_procedural' | 'custom'
  const [robotAnimation, setRobotAnimation] = useState('Idle');
  const [availableAnimations, setAvailableAnimations] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanTheme, setScanTheme] = useState('classic'); // 'classic' | 'yorha-dark' | 'cyber-neon'
  const [customModelName, setCustomModelName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [laserActive, setLaserActive] = useState(false);

  // References for Three.js instances
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const podProceduralRef = useRef(null);
  const podGlbRef = useRef(null);
  const robotGlbRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef({});
  const activeActionRef = useRef(null);
  const laserBeamRef = useRef(null);
  const thrusterGlowRef = useRef(null);
  const thrusterParticlesRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const clockRef = useRef(new THREE.Clock());
  const gridParticlesRef = useRef(null);
  const sideRef = useRef(side);

  useEffect(() => {
    sideRef.current = side;
  }, [side]);

  // 1. Initialize Scene, Camera, Renderer, Lights
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth || 500;
    const height = containerRef.current.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 5.8);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    rendererRef.current = renderer;

    containerRef.current.replaceChildren(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxDistance = 9;
    controls.minDistance = 2.5;
    controls.maxPolarAngle = Math.PI / 2 + 0.2;
    controls.minPolarAngle = Math.PI / 4 - 0.2;
    controls.enablePan = false;
    controls.autoRotate = false;
    controlsRef.current = controls;

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    // Directional Key Light (Cyan)
    const dirLight1 = new THREE.DirectionalLight(0x00f0ff, 2.8);
    dirLight1.position.set(4, 5, 4);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 1024;
    dirLight1.shadow.mapSize.height = 1024;
    scene.add(dirLight1);

    // Directional Rim Light (YoRHa Gold)
    const dirLight2 = new THREE.DirectionalLight(0xc5a059, 2.2);
    dirLight2.position.set(-4, -2, -3);
    scene.add(dirLight2);

    // Soft Front Light
    const frontLight = new THREE.DirectionalLight(0xffffff, 1.2);
    frontLight.position.set(0, 2, 6);
    scene.add(frontLight);

    // Dynamic Thruster Point Light
    const thrusterLight = new THREE.PointLight(0x00ffff, 2.5, 6);
    thrusterLight.position.set(0, -1.2, 0);
    scene.add(thrusterLight);
    thrusterGlowRef.current = thrusterLight;

    // Holographic Cyber Dust Particles
    const particleCount = 140;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 12;
      pos[i + 1] = (Math.random() - 0.5) * 9;
      pos[i + 2] = (Math.random() - 0.5) * 8;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.04,
      transparent: true,
      opacity: 0.45,
    });
    const gridParticles = new THREE.Points(pGeo, pMat);
    scene.add(gridParticles);
    gridParticlesRef.current = gridParticles;

    // Thruster Particle Emitter
    const thrusterGeo = new THREE.BufferGeometry();
    const thrusterPos = new Float32Array(30 * 3);
    for (let i = 0; i < 30 * 3; i += 3) {
      thrusterPos[i] = (Math.random() - 0.5) * 0.4;
      thrusterPos[i + 1] = -1.0 - Math.random() * 0.8;
      thrusterPos[i + 2] = (Math.random() - 0.5) * 0.4;
    }
    thrusterGeo.setAttribute('position', new THREE.BufferAttribute(thrusterPos, 3));
    const thrusterMat = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 0.07,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const thrusterParticles = new THREE.Points(thrusterGeo, thrusterMat);
    scene.add(thrusterParticles);
    thrusterParticlesRef.current = thrusterParticles;

    // Laser Beam Mesh (hidden until triggered)
    const laserGeo = new THREE.CylinderGeometry(0.02, 0.05, 12, 16);
    laserGeo.rotateX(Math.PI / 2);
    laserGeo.translate(0, 0, 6);
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const laserMesh = new THREE.Mesh(laserGeo, laserMat);
    laserMesh.position.set(0, 0, 0);
    scene.add(laserMesh);
    laserBeamRef.current = laserMesh;

    // Mouse Move Listener for dynamic gaze tracking
    const handleMouseMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize listener
    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clockRef.current.getDelta();
      const time = clockRef.current.getElapsedTime();

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      const targetFacing = sideRef.current === 'left' ? 0.35 : (sideRef.current === 'right' ? -0.35 : 0);

      // 1. Pod 042 GLB Levitation, Banking, and Gaze Animation
      if (podGlbRef.current) {
        // Natural hovering levitation
        const hoverY = Math.sin(time * 2.2) * 0.12;
        podGlbRef.current.position.y = -0.2 + hoverY;

        // Smooth banking & mouse tracking
        const targetRotY = targetFacing + mouseRef.current.x * 0.45;
        const targetRotX = -mouseRef.current.y * 0.35;
        const targetRotZ = -mouseRef.current.x * 0.25;

        podGlbRef.current.rotation.y += (targetRotY - podGlbRef.current.rotation.y) * 0.08;
        podGlbRef.current.rotation.x += (targetRotX - podGlbRef.current.rotation.x) * 0.08;
        podGlbRef.current.rotation.z += (targetRotZ - podGlbRef.current.rotation.z) * 0.08;

        // Thruster glow pulse
        if (thrusterGlowRef.current) {
          thrusterGlowRef.current.intensity = 2.2 + Math.sin(time * 12) * 0.8;
          thrusterGlowRef.current.position.y = podGlbRef.current.position.y - 0.9;
        }

        // Thruster particles bobbing
        if (thrusterParticlesRef.current) {
          thrusterParticlesRef.current.position.y = podGlbRef.current.position.y;
          thrusterParticlesRef.current.rotation.y = time * 0.8;
        }
      }

      // 2. Pod Procedural Model Update
      if (podProceduralRef.current) {
        podProceduralRef.current.update(delta, time, mouseRef.current.x, mouseRef.current.y);
      }

      // 3. Robot Expressive GLB Mixer & Rotation Update
      if (mixerRef.current) {
        mixerRef.current.update(delta);
      }
      if (robotGlbRef.current) {
        const targetRotY = targetFacing + mouseRef.current.x * 0.35;
        robotGlbRef.current.rotation.y += (targetRotY - robotGlbRef.current.rotation.y) * 0.08;
      }

      // Background dust rotation
      if (gridParticlesRef.current) {
        gridParticlesRef.current.rotation.y = time * 0.03;
      }

      // Laser Beam decay
      if (laserBeamRef.current && laserBeamRef.current.material.opacity > 0) {
        laserBeamRef.current.material.opacity = Math.max(0, laserBeamRef.current.material.opacity - delta * 2.5);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, []);

  // 2. Load Selected Model (Pod042 GLB vs RobotExpressive GLB vs Procedural Pod vs Custom)
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    // Remove existing models
    if (podProceduralRef.current) {
      scene.remove(podProceduralRef.current.group);
      podProceduralRef.current = null;
    }
    if (podGlbRef.current) {
      scene.remove(podGlbRef.current);
      podGlbRef.current = null;
    }
    if (robotGlbRef.current) {
      scene.remove(robotGlbRef.current);
      robotGlbRef.current = null;
    }
    if (mixerRef.current) {
      mixerRef.current.stopAllAction();
      mixerRef.current = null;
    }
    actionsRef.current = {};

    const loader = new GLTFLoader();

    if (modelType === 'pod042_glb') {
      setIsLoading(true);
      loader.load(
        '/models/nier_automata_pod_042.glb',
        (gltf) => {
          setIsLoading(false);
          const model = gltf.scene;

          // Compute exact bounding box and center
          const box = new THREE.Box3().setFromObject(model);
          const center = new THREE.Vector3();
          box.getCenter(center);
          model.position.sub(center); // center model at pivot

          const wrapper = new THREE.Group();
          wrapper.add(model);
          wrapper.scale.set(0.62, 0.62, 0.62);
          wrapper.position.set(0, -0.2, 0);

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              if (child.material) {
                child.material.roughness = 0.35;
                child.material.metalness = 0.75;
                child.material.envMapIntensity = 1.2;
              }
            }
          });

          scene.add(wrapper);
          podGlbRef.current = wrapper;
          setAvailableAnimations([]);

          if (onPodSpeak) {
            onPodSpeak("Tactical Support Unit [Pod 042] 3D Mesh synchronized. High-definition telemetry online.");
          }
        },
        undefined,
        (err) => {
          console.warn("Failed to load /models/nier_automata_pod_042.glb, falling back to procedural pod:", err);
          setIsLoading(false);
          setModelType('pod042_procedural');
        }
      );
    } else if (modelType === 'robotExpressive') {
      setIsLoading(true);
      loader.load(
        '/models/RobotExpressive.glb',
        (gltf) => {
          setIsLoading(false);
          const model = gltf.scene;
          model.scale.set(0.65, 0.65, 0.65);
          model.position.set(0, -1.6, 0);
          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
          scene.add(model);
          robotGlbRef.current = model;

          // Animation Mixer setup
          const mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;

          const animNames = gltf.animations.map((a) => a.name);
          setAvailableAnimations(animNames);

          const actions = {};
          gltf.animations.forEach((clip) => {
            actions[clip.name] = mixer.clipAction(clip);
          });
          actionsRef.current = actions;

          // Play default idle animation
          const idleAction = actions['Idle'] || actions[animNames[0]];
          if (idleAction) {
            idleAction.play();
            activeActionRef.current = idleAction;
            setRobotAnimation('Idle');
          }

          if (onPodSpeak) {
            onPodSpeak("3D Robot Expressive Unit synchronized. 14 skeletal animations active.");
          }
        },
        undefined,
        (err) => {
          console.error("Failed to load RobotExpressive.glb:", err);
          setIsLoading(false);
        }
      );
    } else if (modelType === 'pod042_procedural') {
      const pod = new Pod042(scanTheme);
      podProceduralRef.current = pod;
      scene.add(pod.group);
      pod.group.position.set(0, 0, 0);
      setAvailableAnimations([]);
      if (onPodSpeak) {
        onPodSpeak("Procedural Tactical Pod 042 active. Weapon systems online.");
      }
    }
  }, [modelType, scanTheme]);

  // Switch animation clip for RobotExpressive
  const playAnimation = useCallback((name) => {
    sounds.playClick();
    const action = actionsRef.current[name];
    if (!action) return;

    if (activeActionRef.current && activeActionRef.current !== action) {
      activeActionRef.current.fadeOut(0.3);
    }
    action.reset().fadeIn(0.3).play();
    activeActionRef.current = action;
    setRobotAnimation(name);
  }, []);

  // React to active section changes automatically
  useEffect(() => {
    if (modelType === 'robotExpressive' && actionsRef.current) {
      if (activeSection === 'hero') {
        playAnimation('Wave');
      } else if (activeSection === 'skills') {
        playAnimation('ThumbsUp');
      } else if (activeSection === 'experience') {
        playAnimation('Walking');
      } else if (activeSection === 'projects') {
        playAnimation('Jump');
      } else if (activeSection === 'contact') {
        playAnimation('Wave');
      }
    }
  }, [activeSection, modelType, playAnimation]);

  // Click on canvas to fire laser / trigger reaction
  const handleCanvasClick = (e) => {
    if (e.target.tagName !== 'CANVAS' || !interactive) return;

    if (modelType === 'pod042_glb' || modelType === 'pod042_procedural') {
      sounds.playLaser();
      setLaserActive(true);
      setTimeout(() => setLaserActive(false), 600);

      // Trigger Three.js laser beam
      if (laserBeamRef.current) {
        laserBeamRef.current.material.opacity = 0.9;
      }
      if (podProceduralRef.current) {
        podProceduralRef.current.fireLaser();
      }

      if (onPodSpeak) {
        const quotes = [
          "Target confirmed. Tactical laser emitter discharged with 100% accuracy.",
          "Proposal: Continue reviewing engineering telemetry data.",
          "Energy pulse discharged. Subsystems running at peak operational capacity.",
          "YoRHa tactical analysis indicates optimal frontend architecture."
        ];
        onPodSpeak(quotes[Math.floor(Math.random() * quotes.length)]);
      }
    } else if (modelType === 'robotExpressive') {
      sounds.playHover();
      const reactions = ['Wave', 'Jump', 'Dance', 'ThumbsUp', 'Punch'];
      const currentIdx = reactions.indexOf(robotAnimation);
      const nextAnim = reactions[(currentIdx + 1) % reactions.length];
      if (actionsRef.current[nextAnim]) {
        playAnimation(nextAnim);
      }
    }
  };

  // Handle custom GLB upload
  const handleCustomFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    sounds.playClick();
    setIsLoading(true);
    setCustomModelName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const arrayBuffer = event.target.result;
      const loader = new GLTFLoader();
      loader.parse(
        arrayBuffer,
        '',
        (gltf) => {
          setIsLoading(false);
          setModelType('custom');
          const scene = sceneRef.current;
          if (podProceduralRef.current) {
            scene.remove(podProceduralRef.current.group);
            podProceduralRef.current = null;
          }
          if (podGlbRef.current) {
            scene.remove(podGlbRef.current);
            podGlbRef.current = null;
          }
          if (robotGlbRef.current) {
            scene.remove(robotGlbRef.current);
            robotGlbRef.current = null;
          }
          const model = gltf.scene;
          model.scale.set(0.8, 0.8, 0.8);
          model.position.set(0, -1.2, 0);
          scene.add(model);
          robotGlbRef.current = model;

          if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model);
            mixerRef.current = mixer;
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            setAvailableAnimations(gltf.animations.map((a) => a.name));
          }
          if (onPodSpeak) {
            onPodSpeak(`Custom asset [${file.name}] successfully rendered into 3D viewport.`);
          }
        },
        (err) => {
          console.error("Failed to parse custom GLB:", err);
          setIsLoading(false);
        }
      );
    };
    reader.readAsArrayBuffer(file);
  };

  // Reset Camera View
  const handleResetCamera = () => {
    sounds.playClick();
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(0, 0.3, 5.8);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  // Toggle Radar Scan Mode
  const toggleScanMode = () => {
    sounds.playScan();
    setIsScanning(!isScanning);
    if (!isScanning && onPodSpeak) {
      onPodSpeak("Scan mode initiated. Analyzing environmental parameters and telemetry.");
    }
  };

  return (
    <div className={`relative w-full ${heightClass} rounded-3xl overflow-hidden glass-panel border border-yorha-border/80 shadow-2xl group`}>
      {/* 3D WebGL Canvas */}
      <div
        ref={containerRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
      />

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 bg-yorha-bg/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 border-4 border-yorha-border border-t-yorha-accent rounded-full animate-spin" />
          <p className="font-mono text-xs text-yorha-accent tracking-widest uppercase animate-pulse">
            Transmitting 3D Mesh Telemetry...
          </p>
        </div>
      )}

      {/* Laser Discharge Overlay Flash */}
      {laserActive && (
        <div className="absolute inset-0 bg-yorha-accent/10 z-25 pointer-events-none animate-pulse transition-opacity" />
      )}

      {/* NieR Scanner Target Overlay HUD */}
      <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6">
        {/* Top Bar HUD */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yorha-surface/85 border border-yorha-border backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-yorha-accent animate-ping" />
            <span className="font-mono text-xs font-semibold tracking-wider text-yorha-accent uppercase">
              {modelType === 'pod042_glb'
                ? 'TACTICAL UNIT: POD 042 (3D GLB)'
                : modelType === 'robotExpressive'
                ? 'EXPRESSIVE BOT (14 ANIMATIONS)'
                : modelType === 'pod042_procedural'
                ? 'PROCEDURAL POD 042'
                : 'CUSTOM 3D MESH'}
            </span>
          </div>

          {/* Quick HUD Actions */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={toggleScanMode}
              title="Toggle Scan Mode"
              className={`p-2 rounded-xl text-xs font-mono border transition-all duration-300 flex items-center gap-1.5 ${
                isScanning
                  ? 'bg-yorha-accent/20 border-yorha-accent text-yorha-accent shadow-cyan-glow'
                  : 'bg-yorha-surface/80 border-yorha-border text-gray-400 hover:text-white hover:border-yorha-accent'
              }`}
            >
              <Crosshair className="w-4 h-4" />
              <span className="hidden sm:inline">SCAN</span>
            </button>

            <button
              onClick={handleResetCamera}
              title="Reset 3D Camera"
              className="p-2 rounded-xl bg-yorha-surface/80 border border-yorha-border text-gray-400 hover:text-white hover:border-yorha-accent transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scan Laser Horizontal Bar (When Scanning is Active) */}
        {isScanning && (
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-yorha-accent to-transparent animate-scan shadow-cyan-glow pointer-events-none" />
        )}

        {/* Bottom Interactive Controls Panel */}
        {showControls && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 pointer-events-auto">
            {/* Model Switcher Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-yorha-bg/90 border border-yorha-border/90 backdrop-blur-md">
              <button
                onClick={() => {
                  sounds.playClick();
                  setModelType('pod042_glb');
                }}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  modelType === 'pod042_glb'
                    ? 'bg-yorha-accent text-black shadow-cyan-glow font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                Pod 042 (GLB)
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  setModelType('robotExpressive');
                }}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  modelType === 'robotExpressive'
                    ? 'bg-yorha-accent text-black shadow-cyan-glow font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                Robot 3D (Anim)
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  setModelType('pod042_procedural');
                }}
                className={`px-2.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  modelType === 'pod042_procedural'
                    ? 'bg-yorha-accent text-black shadow-cyan-glow font-bold'
                    : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                }`}
              >
                <Crosshair className="w-3.5 h-3.5" />
                Procedural
              </button>

              {/* Custom GLB Upload */}
              <label className="cursor-pointer px-2.5 py-1.5 rounded-xl font-mono text-xs text-gray-400 hover:text-white hover:bg-yorha-surface transition-colors flex items-center gap-1">
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{customModelName ? 'Loaded GLB' : 'Upload'}</span>
                <input
                  type="file"
                  accept=".glb,.gltf"
                  onChange={handleCustomFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Contextual Sub-controls */}
            {modelType === 'robotExpressive' && availableAnimations.length > 0 && (
              <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-yorha-bg/90 border border-yorha-border/90 backdrop-blur-md self-start sm:self-auto max-w-full overflow-x-auto">
                {['Idle', 'Wave', 'Dance', 'Jump', 'ThumbsUp', 'Running', 'Walking'].filter(name => availableAnimations.includes(name)).map((animName) => (
                  <button
                    key={animName}
                    onClick={() => playAnimation(animName)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all flex items-center gap-1 ${
                      robotAnimation === animName
                        ? 'bg-yorha-gold text-black font-bold'
                        : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                    }`}
                  >
                    <Play className="w-2.5 h-2.5" />
                    {animName}
                  </button>
                ))}
              </div>
            )}

            {modelType === 'pod042_procedural' && (
              <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-yorha-bg/90 border border-yorha-border/90 backdrop-blur-md self-start sm:self-auto">
                <span className="text-[10px] font-mono text-gray-400 uppercase px-1">Theme:</span>
                {[
                  { id: 'classic', label: 'Beige' },
                  { id: 'yorha-dark', label: 'Dark' },
                  { id: 'cyber-neon', label: 'Neon' },
                ].map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => {
                      sounds.playClick();
                      setScanTheme(theme.id);
                    }}
                    className={`px-2 py-1 rounded-lg text-xs font-mono transition-all ${
                      scanTheme === theme.id
                        ? 'bg-yorha-surface text-white border border-yorha-accent shadow-sm'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Click-to-Interact Callout */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-none z-20 text-center opacity-70 group-hover:opacity-100 transition-opacity">
        <span className="inline-block px-3 py-1 rounded-full bg-yorha-bg/95 border border-yorha-border text-[11px] font-mono text-yorha-accent tracking-wider shadow-lg">
          {modelType === 'robotExpressive'
            ? '🤖 Click Robot for Fun Reactions • Use Buttons to Switch Animations'
            : '🎯 Click Pod to Fire Tactical Laser • Drag to Orbit 360°'}
        </span>
      </div>
    </div>
  );
}
