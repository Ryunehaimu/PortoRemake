import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Pod042 } from './Pod042Model';
import { sounds } from '../../utils/soundEffects';
import { Cpu, Bot, Crosshair, Sparkles, Rocket, Upload } from 'lucide-react';

export default function GlobalRobotStage({
  activeSection,
  onPodSpeak,
  podMessage,
  modelType: externalModelType,
  setModelType: externalSetModelType,
}) {
  const containerRef = useRef(null);
  const [internalModelType, setInternalModelType] = useState('rocky_glb');
  const modelType = externalModelType || internalModelType;
  const setModelType = externalSetModelType || setInternalModelType;
  const [robotAnimation, setRobotAnimation] = useState('Idle');
  const [availableAnimations, setAvailableAnimations] = useState([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanTheme, setScanTheme] = useState('classic');
  const [isLoading, setIsLoading] = useState(false);
  const [laserActive, setLaserActive] = useState(false);
  const [customModelName, setCustomModelName] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  // Three.js references
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const mainGroupRef = useRef(null);
  const userRotationGroupRef = useRef(null); // Dedicated group for 360° mouse drag rotation
  const podGlbRef = useRef(null);
  const rockyGlbRef = useRef(null);
  const rockyHabitatDomeRef = useRef(null); // Xenonite Geodesic Icosahedron Glass Habitat
  const robotGlbRef = useRef(null);
  const podProceduralRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef({});
  const activeActionRef = useRef(null);
  const laserBeamRef = useRef(null);
  const thrusterGlowRef = useRef(null);
  const thrusterParticlesRef = useRef(null);
  const alienAuraRef = useRef(null);
  const clockRef = useRef(new THREE.Clock());
  const scrollRef = useRef({ current: 0, target: 0, velocity: 0, scrollY: 0 });
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    rotX: 0,
    rotY: 0,
    targetRotX: 0,
    targetRotY: 0,
    hasMoved: false,
  });
  const activeSectionRef = useRef(activeSection);

  useEffect(() => {
    activeSectionRef.current = activeSection;
    // Visible only in Hero and Skills (Core Engineering Disciplines)
    const shouldBeVisible = activeSection === 'hero' || activeSection === 'skills';
    setIsVisible(shouldBeVisible);
  }, [activeSection]);

  // Helper to get exact 3D world position of Hero Box
  const getHeroDockWorldPos = useCallback(() => {
    const dockEl = document.getElementById('hero-3d-dock');
    if (!dockEl || !cameraRef.current) {
      return { x: 2.3, y: 0.9 };
    }
    const rect = dockEl.getBoundingClientRect();
    const screenX = rect.left + rect.width / 2;
    const screenY = rect.top + rect.height / 2;

    const ndcX = (screenX / window.innerWidth) * 2 - 1;
    const ndcY = -(screenY / window.innerHeight) * 2 + 1;

    const vFov = (cameraRef.current.fov * Math.PI) / 180;
    const visibleHeight = 2 * Math.tan(vFov / 2) * cameraRef.current.position.z;
    const visibleWidth = visibleHeight * cameraRef.current.aspect;

    return {
      x: (ndcX * visibleWidth) / 2,
      y: (ndcY * visibleHeight) / 2,
    };
  }, []);

  // 1. Initialize Full-Viewport Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);
    cameraRef.current = camera;

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    rendererRef.current = renderer;

    containerRef.current.replaceChildren(renderer.domElement);

    // Master Group for 3D Flying Companion
    const mainGroup = new THREE.Group();
    mainGroup.position.set(2.3, 0.9, 0); // Start inside Hero Box
    scene.add(mainGroup);
    mainGroupRef.current = mainGroup;

    // User Rotation Group (inside mainGroup, handles 360° mouse drag rotation)
    const userRotationGroup = new THREE.Group();
    mainGroup.add(userRotationGroup);
    userRotationGroupRef.current = userRotationGroup;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.1);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x00f0ff, 3.2); // Cyan Key Light
    dirLight1.position.set(6, 6, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xc5a059, 2.8); // Gold Warm Light
    dirLight2.position.set(-6, -3, -4);
    scene.add(dirLight2);

    const frontLight = new THREE.DirectionalLight(0xffffff, 1.6);
    frontLight.position.set(0, 4, 8);
    scene.add(frontLight);

    // Dynamic Thruster Point Light
    const thrusterLight = new THREE.PointLight(0x00ffff, 2.8, 7);
    thrusterLight.position.set(0, -1.2, 0);
    userRotationGroup.add(thrusterLight);
    thrusterGlowRef.current = thrusterLight;

    // Thruster Particle Jet Emitter
    const thrusterGeo = new THREE.BufferGeometry();
    const thrusterPos = new Float32Array(45 * 3);
    for (let i = 0; i < 45 * 3; i += 3) {
      thrusterPos[i] = (Math.random() - 0.5) * 0.35;
      thrusterPos[i + 1] = -1.0 - Math.random() * 0.9;
      thrusterPos[i + 2] = (Math.random() - 0.5) * 0.35;
    }
    thrusterGeo.setAttribute('position', new THREE.BufferAttribute(thrusterPos, 3));
    const thrusterMat = new THREE.PointsMaterial({
      color: 0x00ffff,
      size: 0.08,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const thrusterParticles = new THREE.Points(thrusterGeo, thrusterMat);
    userRotationGroup.add(thrusterParticles);
    thrusterParticlesRef.current = thrusterParticles;

    // Tactical Laser Beam Mesh (for Pod)
    const laserGeo = new THREE.CylinderGeometry(0.025, 0.07, 14, 16);
    laserGeo.rotateX(Math.PI / 2);
    laserGeo.translate(0, 0, 7);
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
    });
    const laserMesh = new THREE.Mesh(laserGeo, laserMat);
    laserMesh.position.set(0, 0, 0);
    userRotationGroup.add(laserMesh);
    laserBeamRef.current = laserMesh;

    // Ambient Cyber Dust Particles
    const dustCount = 130;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPos[i] = (Math.random() - 0.5) * 16;
      dustPos[i + 1] = (Math.random() - 0.5) * 12;
      dustPos[i + 2] = (Math.random() - 0.5) * 10;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Mouse Move & Drag Listeners for 360° rotation
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;

      if (dragRef.current.isDragging) {
        const deltaX = e.clientX - dragRef.current.startX;
        const deltaY = e.clientY - dragRef.current.startY;
        if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
          dragRef.current.hasMoved = true;
        }
        dragRef.current.targetRotY += deltaX * 0.008;
        dragRef.current.targetRotX += deltaY * 0.008;
        dragRef.current.startX = e.clientX;
        dragRef.current.startY = e.clientY;
      }
    };

    const handleMouseDown = (e) => {
      if (e.target.closest('button, a, input, textarea, label, [role="button"]')) return;
      dragRef.current.isDragging = true;
      dragRef.current.hasMoved = false;
      dragRef.current.startX = e.clientX;
      dragRef.current.startY = e.clientY;
    };

    const handleMouseUp = () => {
      dragRef.current.isDragging = false;
    };

    // Touch equivalents for mobile (mousemove/mousedown never fire on touch devices)
    const handleTouchStart = (e) => {
      if (e.target.closest('button, a, input, textarea, label, [role="button"]')) return;
      const t = e.touches[0];
      dragRef.current.isDragging = true;
      dragRef.current.hasMoved = false;
      dragRef.current.startX = t.clientX;
      dragRef.current.startY = t.clientY;
    };

    const handleTouchMove = (e) => {
      const t = e.touches[0];
      mouseRef.current.targetX = (t.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(t.clientY / window.innerHeight) * 2 + 1;

      if (dragRef.current.isDragging) {
        const deltaX = t.clientX - dragRef.current.startX;
        const deltaY = t.clientY - dragRef.current.startY;
        if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
          dragRef.current.hasMoved = true;
        }
        dragRef.current.targetRotY += deltaX * 0.008;
        dragRef.current.targetRotX += deltaY * 0.008;
        dragRef.current.startX = t.clientX;
        dragRef.current.startY = t.clientY;
      }
    };

    const handleTouchEnd = () => {
      dragRef.current.isDragging = false;
    };

    // Scroll Listener
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = scrollY / maxScroll;
      scrollRef.current.target = progress;
      scrollRef.current.scrollY = scrollY;
    };

    // Resize Listener
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    handleScroll();

    // Animation Loop
    let animId;
    let currentScaleVal = 1.0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clockRef.current.getDelta();
      const time = clockRef.current.getElapsedTime();

      // Smooth mouse
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.07;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.07;

      // Smooth user 360° drag rotation
      dragRef.current.rotX += (dragRef.current.targetRotX - dragRef.current.rotX) * 0.1;
      dragRef.current.rotY += (dragRef.current.targetRotY - dragRef.current.rotY) * 0.1;

      // Smooth scroll & velocity
      const currentScroll = scrollRef.current.current;
      const targetScroll = scrollRef.current.target;
      const scrollDelta = targetScroll - currentScroll;
      scrollRef.current.current += scrollDelta * 0.065;
      scrollRef.current.velocity = scrollDelta * 12;

      const currentSec = activeSectionRef.current;
      const scrollY = scrollRef.current.scrollY;
      const isAtHeroTop = scrollY < 100 && currentSec === 'hero';
      const isPastSkills = currentSec !== 'hero' && currentSec !== 'skills';

      let targetX = 2.3;
      let targetYBase = 0.9;
      let targetRotY = -0.35;
      let targetScale = 1.0;

      if (isPastSkills) {
        // Exiting view when past Skills
        targetX = -2.6;
        targetYBase = 4.0;
        targetScale = 0.0;
      } else if (isAtHeroTop || window.innerWidth < 1024) {
        // DOCKED IN HERO BOX (mobile: stay glued to the dock so it scrolls away with the box)
        const dockPos = getHeroDockWorldPos();
        targetX = dockPos.x;
        targetYBase = dockPos.y;
        targetRotY = -0.3;
        targetScale = 1.0;
      } else {
        // BREAKOUT: In Skills Section (Left side)
        targetX = -2.6;
        targetYBase = 0.15;
        targetRotY = 0.35;
        targetScale = 1.0;
      }

      // Responsive scaling for mobile
      if (window.innerWidth < 1024 && !isPastSkills) {
        targetX = 0;
        targetRotY = 0;
        targetScale = 0.85;
      }

      if (mainGroupRef.current) {
        const mg = mainGroupRef.current;

        // Smooth spatial gliding
        mg.position.x += (targetX - mg.position.x) * 0.055;

        // Smooth scale
        currentScaleVal += (targetScale - currentScaleVal) * 0.06;
        mg.scale.set(currentScaleVal, currentScaleVal, currentScaleVal);

        // Hover levitation physics
        const hoverIntensity = isAtHeroTop ? 0.05 : 0.12;
        const hoverY = Math.sin(time * 2.2) * hoverIntensity;
        mg.position.y += (targetYBase + hoverY - mg.position.y) * 0.08;

        // Dynamic aerodynamic banking when scrolling fast
        const bankZ = -((targetX - mg.position.x) * 0.18) - (mouseRef.current.x * 0.2);
        const pitchX = -mouseRef.current.y * 0.3 + scrollRef.current.velocity * 0.6;
        const yawY = targetRotY + mouseRef.current.x * 0.45;

        mg.rotation.z += (bankZ - mg.rotation.z) * 0.07;
        mg.rotation.x += (pitchX - mg.rotation.x) * 0.07;
        mg.rotation.y += (yawY - mg.rotation.y) * 0.07;

        // Apply 360° user drag rotation to the internal rotation group
        if (userRotationGroupRef.current) {
          userRotationGroupRef.current.rotation.y = dragRef.current.rotY;
          userRotationGroupRef.current.rotation.x = dragRef.current.rotX;
        }

        // Rocky Xenonite Geodesic Habitat subtle rotation/refraction pulse
        if (rockyHabitatDomeRef.current) {
          rockyHabitatDomeRef.current.rotation.y = time * 0.15;
          rockyHabitatDomeRef.current.rotation.z = Math.sin(time * 0.5) * 0.05;
        }

        // Thruster pulse
        if (thrusterGlowRef.current) {
          thrusterGlowRef.current.intensity = 2.6 + Math.sin(time * 14) * 0.9;
        }

        if (thrusterParticlesRef.current) {
          thrusterParticlesRef.current.rotation.y = time * 1.2;
        }
      }

      // Procedural Pod
      if (podProceduralRef.current) {
        podProceduralRef.current.update(delta, time, mouseRef.current.x, mouseRef.current.y);
      }

      // Robot animation mixer
      if (mixerRef.current) {
        mixerRef.current.update(delta);
      }

      // Dust rotation
      dustPoints.rotation.y = time * 0.02;

      // Laser fade
      if (laserBeamRef.current && laserBeamRef.current.material.opacity > 0) {
        laserBeamRef.current.material.opacity = Math.max(0, laserBeamRef.current.material.opacity - delta * 2.5);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [getHeroDockWorldPos]);

  // 2. Load Selected 3D Model
  useEffect(() => {
    if (!sceneRef.current || !userRotationGroupRef.current) return;
    const userGroup = userRotationGroupRef.current;

    // Reset user rotation on model change
    dragRef.current.rotX = 0;
    dragRef.current.rotY = 0;
    dragRef.current.targetRotX = 0;
    dragRef.current.targetRotY = 0;

    // Remove previous models & habitat
    if (podProceduralRef.current) {
      userGroup.remove(podProceduralRef.current.group);
      podProceduralRef.current = null;
    }
    if (podGlbRef.current) {
      userGroup.remove(podGlbRef.current);
      podGlbRef.current = null;
    }
    if (rockyGlbRef.current) {
      userGroup.remove(rockyGlbRef.current);
      rockyGlbRef.current = null;
    }
    if (rockyHabitatDomeRef.current) {
      userGroup.remove(rockyHabitatDomeRef.current);
      rockyHabitatDomeRef.current = null;
    }
    if (robotGlbRef.current) {
      userGroup.remove(robotGlbRef.current);
      robotGlbRef.current = null;
    }
    if (mixerRef.current) {
      mixerRef.current.stopAllAction();
      mixerRef.current = null;
    }
    actionsRef.current = {};

    const loader = new GLTFLoader();

    if (modelType === 'rocky_glb') {
      setIsLoading(true);

      // Build Rocky's Geodesic Icosahedron Xenonite Glass Sphere Habitat (From Project Hail Mary Reference)
      const habitatGroup = new THREE.Group();

      // 1. Geodesic Icosahedron Glass Panels (20 Facets)
      const icoGeo = new THREE.IcosahedronGeometry(1.5, 0);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xc2ebff,
        roughness: 0.08,
        metalness: 0.15,
        transmission: 0.82,
        opacity: 0.42,
        transparent: true,
        ior: 1.45,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const glassMesh = new THREE.Mesh(icoGeo, glassMat);
      habitatGroup.add(glassMesh);

      // 2. Thick Xenonite Metallic Edge Struts
      const edgesGeo = new THREE.EdgesGeometry(icoGeo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: 0xf0faff,
        linewidth: 3,
        transparent: true,
        opacity: 0.9,
      });
      const edgesLines = new THREE.LineSegments(edgesGeo, edgesMat);
      habitatGroup.add(edgesLines);

      // 3. Metallic Corner Vertex Nodes (Spheres at each vertex of the icosahedron)
      const vertexGeo = new THREE.SphereGeometry(0.045, 12, 12);
      const vertexMat = new THREE.MeshStandardMaterial({
        color: 0x90d4f7,
        metalness: 0.85,
        roughness: 0.25,
      });
      const posAttr = icoGeo.attributes.position;
      const uniqueVertices = [];
      for (let i = 0; i < posAttr.count; i++) {
        const v = new THREE.Vector3(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
        if (!uniqueVertices.some((u) => u.distanceTo(v) < 0.01)) {
          uniqueVertices.push(v);
          const nodeMesh = new THREE.Mesh(vertexGeo, vertexMat);
          nodeMesh.position.copy(v);
          habitatGroup.add(nodeMesh);
        }
      }

      // 4. Warm Xenonite Internal Ambient Atmosphere Light
      const habitatLight = new THREE.PointLight(0x00f0ff, 1.8, 4);
      habitatLight.position.set(0, 0, 0);
      habitatGroup.add(habitatLight);

      userGroup.add(habitatGroup);
      rockyHabitatDomeRef.current = habitatGroup;

      loader.load(
        '/models/project_hail_mary_rocky.glb',
        (gltf) => {
          setIsLoading(false);
          const model = gltf.scene;

          const box = new THREE.Box3().setFromObject(model);
          const center = new THREE.Vector3();
          box.getCenter(center);
          model.position.sub(center);

          const wrapper = new THREE.Group();
          wrapper.add(model);
          wrapper.scale.set(1.18, 1.18, 1.18); // Perfect fit inside Xenonite Sphere
          wrapper.position.set(0, -0.05, 0);

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              if (child.material) {
                child.material.roughness = 0.45;
                child.material.metalness = 0.6;
              }
            }
          });

          userGroup.add(wrapper);
          rockyGlbRef.current = wrapper;
          setAvailableAnimations([]);

          // Trigger Rocky's voice chords & welcoming line
          const introQuote = "Amaze! Fist my bump! Question? I am Rocky, Eridian Engineer!";
          sounds.playRockyVoice(introQuote);
          if (onPodSpeak) {
            onPodSpeak(introQuote);
          }
        },
        undefined,
        (err) => {
          console.error("Failed to load project_hail_mary_rocky.glb:", err);
          setIsLoading(false);
        }
      );
    } else if (modelType === 'pod042_glb') {
      setIsLoading(true);
      loader.load(
        '/models/nier_automata_pod_042.glb',
        (gltf) => {
          setIsLoading(false);
          const model = gltf.scene;

          const box = new THREE.Box3().setFromObject(model);
          const center = new THREE.Vector3();
          box.getCenter(center);
          model.position.sub(center);

          const wrapper = new THREE.Group();
          wrapper.add(model);
          wrapper.scale.set(0.56, 0.56, 0.56);
          wrapper.position.set(0, 0, 0);

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              if (child.material) {
                child.material.roughness = 0.32;
                child.material.metalness = 0.78;
              }
            }
          });

          userGroup.add(wrapper);
          podGlbRef.current = wrapper;
          setAvailableAnimations([]);

          if (onPodSpeak) {
            onPodSpeak("Tactical Support Unit [Pod 042] 3D Mesh synchronized.");
          }
        },
        undefined,
        (err) => {
          console.warn("Failed to load /models/nier_automata_pod_042.glb, falling back:", err);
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
          model.scale.set(0.6, 0.6, 0.6);
          model.position.set(0, -1.35, 0);
          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
          userGroup.add(model);
          robotGlbRef.current = model;

          const mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;

          const animNames = gltf.animations.map((a) => a.name);
          setAvailableAnimations(animNames);

          const actions = {};
          gltf.animations.forEach((clip) => {
            actions[clip.name] = mixer.clipAction(clip);
          });
          actionsRef.current = actions;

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
      userGroup.add(pod.group);
      pod.group.position.set(0, 0, 0);
      setAvailableAnimations([]);
      if (onPodSpeak) {
        onPodSpeak("Procedural Tactical Pod 042 active.");
      }
    }
  }, [modelType, scanTheme]);

  // Switch animation clip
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

  // Section-based reaction for RobotExpressive
  useEffect(() => {
    if (modelType === 'robotExpressive' && actionsRef.current) {
      if (activeSection === 'hero') playAnimation('Wave');
      else if (activeSection === 'skills') playAnimation('ThumbsUp');
    }
  }, [activeSection, modelType, playAnimation]);

  // Click reaction (only if not dragging)
  const handleFloatingClick = (e) => {
    if (dragRef.current.hasMoved) return; // Ignore if it was a drag gesture
    if (e) e.stopPropagation();

    if (modelType === 'rocky_glb') {
      const rockyQuotes = [
        "Amaze! Fist my bump! Question?",
        "Good, good, good! Human and Eridian work together!",
        "Xenonite structure solid! Telemetry verified!",
        "You sleep, I watch! Amaze!",
        "I have 49 hands, human has two hands. Funny! Fist bump!",
        "Understand? Yes? Amaze!",
        "I am scary space monster. You are leaky space blob. Fist bump!",
        "Thank. You save my life. I save your life.",
        "Science! We do science! Amaze!"
      ];
      const selected = rockyQuotes[Math.floor(Math.random() * rockyQuotes.length)];
      sounds.playRockyVoice(selected);
      if (onPodSpeak) {
        onPodSpeak(selected);
      }
    } else if (modelType === 'pod042_glb' || modelType === 'pod042_procedural') {
      sounds.playLaser();
      setLaserActive(true);
      setTimeout(() => setLaserActive(false), 600);

      if (laserBeamRef.current) {
        laserBeamRef.current.material.opacity = 0.9;
      }
      if (podProceduralRef.current) {
        podProceduralRef.current.fireLaser();
      }

      if (onPodSpeak) {
        const quotes = [
          "Target confirmed. Tactical laser emitter discharged with 100% precision.",
          "Proposal: Continue reviewing engineering capabilities and system architecture.",
          "Energy pulse discharged. Subsystems operating at peak efficiency.",
          "YoRHa tactical analysis confirms optimal frontend performance."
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

  // Custom GLB file upload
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
          const userGroup = userRotationGroupRef.current;
          if (podProceduralRef.current) {
            userGroup.remove(podProceduralRef.current.group);
            podProceduralRef.current = null;
          }
          if (podGlbRef.current) {
            userGroup.remove(podGlbRef.current);
            podGlbRef.current = null;
          }
          if (rockyGlbRef.current) {
            userGroup.remove(rockyGlbRef.current);
            rockyGlbRef.current = null;
          }
          if (rockyHabitatDomeRef.current) {
            userGroup.remove(rockyHabitatDomeRef.current);
            rockyHabitatDomeRef.current = null;
          }
          if (robotGlbRef.current) {
            userGroup.remove(robotGlbRef.current);
            robotGlbRef.current = null;
          }
          const model = gltf.scene;
          model.scale.set(0.8, 0.8, 0.8);
          model.position.set(0, -1.2, 0);
          userGroup.add(model);
          robotGlbRef.current = model;

          if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model);
            mixerRef.current = mixer;
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            setAvailableAnimations(gltf.animations.map((a) => a.name));
          }
          if (onPodSpeak) {
            onPodSpeak(`Custom asset [${file.name}] successfully rendered.`);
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

  // Toggle Radar Scan Mode
  const toggleScanMode = (e) => {
    if (e) e.stopPropagation();
    sounds.playScan();
    setIsScanning(!isScanning);
    if (!isScanning && onPodSpeak) {
      onPodSpeak("Scan mode initiated. Analyzing environmental parameters and telemetry.");
    }
  };

  return (
    <>
      {/* 1. Global Viewport 3D Canvas Layer */}
      <div
        ref={containerRef}
        onClick={handleFloatingClick}
        className="fixed inset-0 z-20 pointer-events-none cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'none' }}
      />

      {/* Laser Discharge Overlay Flash */}
      {laserActive && (
        <div className="fixed inset-0 bg-yorha-accent/10 z-25 pointer-events-none animate-pulse transition-opacity" />
      )}

      {/* Radar Scan Laser Bar */}
      {isScanning && (
        <div className="fixed inset-x-0 h-1 bg-gradient-to-r from-transparent via-yorha-accent to-transparent animate-scan shadow-cyan-glow pointer-events-none z-30" />
      )}

      {/* Loading Indicator */}
      {isLoading && (
        <div className="fixed top-20 right-6 z-50 px-4 py-2 rounded-2xl bg-yorha-card/90 border border-yorha-accent backdrop-blur-md flex items-center gap-3 shadow-cyan-glow">
          <div className="w-4 h-4 border-2 border-yorha-border border-t-yorha-accent rounded-full animate-spin" />
          <span className="font-mono text-xs text-yorha-accent tracking-wider uppercase animate-pulse">
            Transmitting 3D Telemetry...
          </span>
        </div>
      )}

      {/* 2. Floating Tactical HUD Control Dock (Active during Hero & Skills) */}
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-[100] pointer-events-auto flex flex-col items-end gap-2.5 animate-fadeIn">
          
          {/* Floating Interactive 360° Drag & Click Trigger Hint */}
          <button
            type="button"
            onClick={handleFloatingClick}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yorha-card/95 border border-yorha-border text-xs font-mono text-yorha-accent shadow-2xl hover:border-yorha-accent cursor-pointer transition-all hover:scale-105"
          >
            <Sparkles className="w-3.5 h-3.5 text-yorha-gold animate-spin" />
            <span>
              {modelType === 'rocky_glb'
                ? '🛸 Drag to Rotate 360° • Click Rocky for Fist Bump & Alien Voice'
                : modelType === 'robotExpressive'
                ? '🤖 Drag to Rotate 360° • Click Robot for Fun Reactions'
                : '🎯 Drag to Rotate 360° • Click Pod to Fire Laser'}
            </span>
          </button>

          {/* HUD Control Bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-3xl bg-yorha-card/95 border border-yorha-border/90 backdrop-blur-xl shadow-2xl">
            
            {/* Model Switcher Tabs */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                setModelType('rocky_glb');
              }}
              className={`px-3 py-1.5 rounded-2xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                modelType === 'rocky_glb'
                  ? 'bg-yorha-gold text-black shadow-yorha font-bold'
                  : 'text-gray-300 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Rocky 👽 (Main)</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                setModelType('pod042_glb');
              }}
              className={`px-3 py-1.5 rounded-2xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                modelType === 'pod042_glb'
                  ? 'bg-yorha-accent text-black shadow-cyan-glow'
                  : 'text-gray-300 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Pod 042</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                setModelType('robotExpressive');
              }}
              className={`px-3 py-1.5 rounded-2xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                modelType === 'robotExpressive'
                  ? 'bg-yorha-accent text-black shadow-cyan-glow'
                  : 'text-gray-300 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Robot 3D</span>
            </button>

            {/* Quick Animation Switcher when Robot is active */}
            {modelType === 'robotExpressive' && (
              <div className="flex items-center gap-1 pl-1 border-l border-yorha-border/60">
                {['Wave', 'Dance', 'Jump', 'ThumbsUp', 'Running', 'Walking'].map((animName) => (
                  <button
                    key={animName}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playAnimation(animName);
                    }}
                    className={`px-2 py-1 rounded-xl text-[11px] font-mono transition-all cursor-pointer ${
                      robotAnimation === animName
                        ? 'bg-yorha-gold text-black font-bold'
                        : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                    }`}
                  >
                    {animName}
                  </button>
                ))}
              </div>
            )}

            {/* Scan Mode Toggle */}
            <button
              type="button"
              onClick={toggleScanMode}
              title="Toggle Scan Mode"
              className={`p-2 rounded-2xl text-xs font-mono border transition-all cursor-pointer ${
                isScanning
                  ? 'bg-yorha-accent/20 border-yorha-accent text-yorha-accent shadow-cyan-glow'
                  : 'bg-yorha-surface border-yorha-border text-gray-400 hover:text-white hover:border-yorha-accent'
              }`}
            >
              <Crosshair className="w-4 h-4" />
            </button>

            {/* Custom GLB Upload */}
            <label className="cursor-pointer p-2 rounded-2xl bg-yorha-surface border border-yorha-border text-gray-400 hover:text-white hover:border-yorha-accent transition-all flex items-center justify-center">
              <Upload className="w-4 h-4" />
              <input
                type="file"
                accept=".glb,.gltf"
                onChange={handleCustomFileUpload}
                className="hidden"
              />
            </label>
          </div>

        </div>
      )}
    </>
  );
}
