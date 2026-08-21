import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Pod042 } from './Pod042Model';
import { sounds } from '../../utils/soundEffects';
import { Sparkles, Crosshair, RefreshCw, Upload, Play, ShieldAlert, Cpu } from 'lucide-react';

export default function RobotScene({ onPodSpeak, currentReport }) {
  const containerRef = useRef(null);
  const [modelType, setModelType] = useState('sketchfab'); // 'sketchfab' | 'pod042' | 'robotExpressive' | 'custom'
  const [robotAnimation, setRobotAnimation] = useState('Idle');
  const [availableAnimations, setAvailableAnimations] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanTheme, setScanTheme] = useState('classic'); // 'classic' | 'yorha-dark' | 'cyber-neon'
  const [customModelName, setCustomModelName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // References for Three.js instances
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const podRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef({});
  const activeActionRef = useRef(null);
  const gltfModelRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const clockRef = useRef(new THREE.Clock());
  const gridParticlesRef = useRef(null);

  // 1. Initialize Scene, Camera, Renderer, Lights
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.2);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    containerRef.current.replaceChildren(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 10;
    controls.minDistance = 3;
    controls.maxPolarAngle = Math.PI / 2 + 0.2;
    controls.minPolarAngle = Math.PI / 4;
    controls.enablePan = false;
    controlsRef.current = controls;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f0ff, 2.5);
    dirLight1.position.set(5, 6, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xc5a059, 1.8);
    dirLight2.position.set(-5, -3, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0x00ffff, 3, 8);
    pointLight.position.set(0, 0, 2);
    scene.add(pointLight);

    // Holographic Cyber Background Grid & Dust Particles
    const particleCount = 120;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 14;
      pos[i + 1] = (Math.random() - 0.5) * 10;
      pos[i + 2] = (Math.random() - 0.5) * 8;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.05,
      transparent: true,
      opacity: 0.4,
    });
    const gridParticles = new THREE.Points(pGeo, pMat);
    scene.add(gridParticles);
    gridParticlesRef.current = gridParticles;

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
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      // Update Pod 042 model
      if (podRef.current) {
        podRef.current.update(delta, time, mouseRef.current.x, mouseRef.current.y);
      }

      // Update GLTF animation mixer (for RobotExpressive)
      if (mixerRef.current) {
        mixerRef.current.update(delta);
      }

      // Slowly rotate background dust
      if (gridParticlesRef.current) {
        gridParticlesRef.current.rotation.y = time * 0.04;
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

  // 2. Load Selected Model (Sketchfab vs Pod042 vs RobotExpressive vs Custom)
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    // Remove existing models
    if (podRef.current) {
      scene.remove(podRef.current.group);
      podRef.current = null;
    }
    if (gltfModelRef.current) {
      scene.remove(gltfModelRef.current);
      gltfModelRef.current = null;
    }
    if (mixerRef.current) {
      mixerRef.current.stopAllAction();
      mixerRef.current = null;
    }
    actionsRef.current = {};

    if (modelType === 'sketchfab') {
      if (onPodSpeak) {
        onPodSpeak("NieR:Automata 2B Tactical Pod HD 3D Model synchronized via Sketchfab telemetry.");
      }
    } else if (modelType === 'pod042') {
      // Create procedural NieR Pod 042
      const pod = new Pod042(scanTheme);
      podRef.current = pod;
      scene.add(pod.group);
      pod.group.position.set(0, 0, 0);
      setAvailableAnimations([]);
      if (onPodSpeak) {
        onPodSpeak("Tactical Pod 042 deployed. Laser targeting system online.");
      }
    } else if (modelType === 'robotExpressive') {
      setIsLoading(true);
      const loader = new GLTFLoader();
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
          gltfModelRef.current = model;

          // Animations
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
            onPodSpeak("3D Robot Expressive Unit synchronized. Autonomous movement activated.");
          }
        },
        undefined,
        (err) => {
          console.error("Failed to load RobotExpressive.glb:", err);
          setIsLoading(false);
        }
      );
    }
  }, [modelType, scanTheme]);

  // Switch animation clip for RobotExpressive
  const playAnimation = (name) => {
    sounds.playClick();
    const action = actionsRef.current[name];
    if (!action) return;

    if (activeActionRef.current && activeActionRef.current !== action) {
      activeActionRef.current.fadeOut(0.3);
    }
    action.reset().fadeIn(0.3).play();
    activeActionRef.current = action;
    setRobotAnimation(name);
  };

  // Click on canvas to fire laser & trigger Pod voice
  const handleCanvasClick = (e) => {
    // Only fire if clicking on the main canvas (not controls)
    if (e.target.tagName !== 'CANVAS') return;

    if (modelType === 'pod042' && podRef.current) {
      sounds.playLaser();
      podRef.current.fireLaser();
      if (onPodSpeak) {
        onPodSpeak("Target confirmed. Tactical laser emitter discharged with 100% accuracy.");
      }
    } else if (modelType === 'robotExpressive') {
      sounds.playHover();
      // Cycle to a fun reaction like Wave or Jump
      const nextAnim = robotAnimation === 'Jump' ? 'Wave' : (robotAnimation === 'Wave' ? 'Dance' : 'Jump');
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
          if (podRef.current) {
            scene.remove(podRef.current.group);
            podRef.current = null;
          }
          if (gltfModelRef.current) {
            scene.remove(gltfModelRef.current);
          }
          const model = gltf.scene;
          model.scale.set(0.8, 0.8, 0.8);
          model.position.set(0, -1.2, 0);
          scene.add(model);
          gltfModelRef.current = model;

          if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model);
            mixerRef.current = mixer;
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            setAvailableAnimations(gltf.animations.map((a) => a.name));
          }
          if (onPodSpeak) {
            onPodSpeak(`Custom asset [${file.name}] successfully rendered into YoRHa 3D workspace.`);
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
      cameraRef.current.position.set(0, 0.4, 6.2);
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
    <div className="relative w-full h-[480px] lg:h-[580px] rounded-3xl overflow-hidden glass-panel border border-yorha-border/80 shadow-2xl group">
      {/* 3D Model Display: Sketchfab Embed Viewport OR Three.js WebGL Canvas */}
      {modelType === 'sketchfab' ? (
        <div className="w-full h-full relative z-10 bg-black/40">
          <iframe
            title="NieR: Automata - 2B Pod 3D Model"
            className="w-full h-full border-0"
            src="https://sketchfab.com/models/bd0824be96db43ef98271246975d29ab/embed?autostart=1&preload=1&ui_theme=dark&ui_hint=0&ui_infos=0&transparent=1"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
            mozallowfullscreen="true"
            webkitallowfullscreen="true"
          />
        </div>
      ) : (
        <div
          ref={containerRef}
          onClick={handleCanvasClick}
          className="w-full h-full cursor-grab active:cursor-grabbing relative z-10"
        />
      )}

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 bg-yorha-bg/80 backdrop-blur-sm z-30 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 border-4 border-yorha-border border-t-yorha-accent rounded-full animate-spin" />
          <p className="font-mono text-xs text-yorha-accent tracking-widest uppercase animate-pulse">
            Transmitting 3D Mesh Telemetry...
          </p>
        </div>
      )}

      {/* NieR Scanner Target Overlay HUD */}
      <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 md:p-6">
        {/* Top Bar HUD */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yorha-surface/80 border border-yorha-border backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-yorha-accent animate-ping" />
            <span className="font-mono text-xs font-semibold tracking-wider text-yorha-accent uppercase">
              {modelType === 'sketchfab'
                ? 'TACTICAL UNIT: 2B POD (HD 3D)'
                : modelType === 'pod042'
                ? 'TACTICAL UNIT: POD 042'
                : modelType === 'robotExpressive'
                ? 'EXPRESSIVE BOT 3D'
                : 'CUSTOM 3D MESH'}
            </span>
          </div>

          {/* Quick HUD Actions */}
          <div className="flex items-center gap-2 pointer-events-auto">
            {modelType === 'sketchfab' && (
              <a
                href="https://sketchfab.com/3d-models/nier-automata-2b-pod-bd0824be96db43ef98271246975d29ab"
                target="_blank"
                rel="noopener noreferrer"
                title="View original 3D model by Minder on Sketchfab"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono bg-yorha-surface/80 border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-yorha-gold" />
                <span>3D by Minder</span>
              </a>
            )}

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

            {modelType !== 'sketchfab' && (
              <button
                onClick={handleResetCamera}
                title="Reset 3D Camera"
                className="p-2 rounded-xl bg-yorha-surface/80 border border-yorha-border text-gray-400 hover:text-white hover:border-yorha-accent transition-all duration-300"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Scan Laser Horizontal Bar (When Scanning is Active) */}
        {isScanning && (
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-yorha-accent to-transparent animate-scan shadow-cyan-glow pointer-events-none" />
        )}

        {/* Bottom Interactive Controls Panel */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-3 pointer-events-auto">
          {/* Model Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-yorha-bg/85 border border-yorha-border/90 backdrop-blur-md">
            <button
              onClick={() => {
                sounds.playClick();
                setModelType('sketchfab');
              }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                modelType === 'sketchfab'
                  ? 'bg-yorha-accent text-black shadow-cyan-glow font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              NieR 2B Pod (HD)
            </button>

            <button
              onClick={() => {
                sounds.playClick();
                setModelType('pod042');
              }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                modelType === 'pod042'
                  ? 'bg-yorha-accent text-black shadow-cyan-glow font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              Interactive Pod 042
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
              <Sparkles className="w-3.5 h-3.5" />
              Robot 3D
            </button>

            {/* Custom GLB Upload */}
            <label className="cursor-pointer px-2.5 py-1.5 rounded-xl font-mono text-xs text-gray-400 hover:text-white hover:bg-yorha-surface transition-colors flex items-center gap-1">
              <Upload className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{customModelName ? 'Loaded GLB' : 'Upload .GLB'}</span>
              <input
                type="file"
                accept=".glb,.gltf"
                onChange={handleCustomFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Contextual Sub-controls (Animations for Robot, Colors for Pod 042, Info for Sketchfab) */}
          {modelType === 'pod042' && (
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-yorha-bg/85 border border-yorha-border/90 backdrop-blur-md self-start sm:self-auto">
              <span className="text-[10px] font-mono text-gray-400 uppercase px-2">Theme:</span>
              {[
                { id: 'classic', label: 'Classic Beige', bg: 'bg-[#d8d2bc]' },
                { id: 'yorha-dark', label: 'YoRHa Stealth', bg: 'bg-[#222630]' },
                { id: 'cyber-neon', label: 'Cyber Neon', bg: 'bg-[#00f0ff]' },
              ].map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => {
                    sounds.playClick();
                    setScanTheme(theme.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all ${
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

          {modelType === 'robotExpressive' && availableAnimations.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-2xl bg-yorha-bg/85 border border-yorha-border/90 backdrop-blur-md self-start sm:self-auto max-w-full overflow-x-auto">
              {['Idle', 'Dance', 'Wave', 'Jump', 'Running'].filter(name => availableAnimations.includes(name)).map((animName) => (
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
        </div>
      </div>

      {/* Floating Click-to-Interact Callout */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-none z-20 text-center opacity-70 group-hover:opacity-100 transition-opacity">
        <span className="inline-block px-3 py-1 rounded-full bg-yorha-bg/90 border border-yorha-border text-[11px] font-mono text-yorha-accent tracking-wider shadow-lg">
          {modelType === 'sketchfab'
            ? '🎮 Orbit 360°, Zoom & Pan 3D Pod • Full HD Textures'
            : '🖱️ Click robot to Fire Laser / Wave • Drag to rotate 3D view'}
        </span>
      </div>
    </div>
  );
}
