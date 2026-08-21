import * as THREE from 'three';

/**
 * Procedural 3D Model of NieR: Automata Pod 042 (Tactical Support Unit)
 * Features articulated chassis, dual robotic arms, optical scanner eye, thrusters, and animated laser emitter.
 */
export class Pod042 {
  constructor(colorTheme = 'classic') {
    this.group = new THREE.Group();
    this.colorTheme = colorTheme;
    
    // Animation components
    this.leftArm = null;
    this.rightArm = null;
    this.eyeMesh = null;
    this.eyeGlow = null;
    this.thrusterParticles = null;
    this.runeRing = null;
    this.laserBeam = null;
    this.laserTarget = null;
    this.isFiring = false;
    this.fireTimer = 0;
    
    this.buildModel();
  }

  buildModel() {
    // Colors based on NieR aesthetic
    const mainColor = this.colorTheme === 'yorha-dark' ? 0x222630 : (this.colorTheme === 'cyber-neon' ? 0x112233 : 0xd8d2bc);
    const metalDark = 0x2b2e38;
    const accentGold = 0xc5a059;
    const eyeColor = this.colorTheme === 'cyber-neon' ? 0x00ffff : 0xff9900;

    // Materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: mainColor,
      roughness: 0.35,
      metalness: 0.65,
    });

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: metalDark,
      roughness: 0.4,
      metalness: 0.85,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: accentGold,
      roughness: 0.25,
      metalness: 0.9,
    });

    const eyeMat = new THREE.MeshBasicMaterial({
      color: eyeColor,
    });

    // 1. MAIN BODY CHASSIS (Boxy curved NieR Pod Head)
    const bodyGeo = new THREE.BoxGeometry(1.6, 2.2, 1.2);
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    this.group.add(body);

    // Body panel accents (Darker rear housing)
    const rearGeo = new THREE.BoxGeometry(1.4, 1.8, 0.4);
    const rear = new THREE.Mesh(rearGeo, darkMetalMat);
    rear.position.set(0, 0.1, -0.65);
    this.group.add(rear);

    // Top antenna / sensor crest
    const crestGeo = new THREE.BoxGeometry(0.5, 0.4, 0.8);
    const crest = new THREE.Mesh(crestGeo, goldMat);
    crest.position.set(0, 1.2, 0);
    this.group.add(crest);

    const antennaGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.8, 8);
    const antenna = new THREE.Mesh(antennaGeo, darkMetalMat);
    antenna.position.set(0.35, 1.5, -0.2);
    antenna.rotation.z = -0.15;
    this.group.add(antenna);

    // 2. OPTICAL SCANNER EYE (Center visor)
    const eyeHousingGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.2, 16);
    const eyeHousing = new THREE.Mesh(eyeHousingGeo, darkMetalMat);
    eyeHousing.rotation.x = Math.PI / 2;
    eyeHousing.position.set(0, 0.2, 0.62);
    this.group.add(eyeHousing);

    const eyeGeo = new THREE.SphereGeometry(0.2, 16, 16);
    this.eyeMesh = new THREE.Mesh(eyeGeo, eyeMat);
    this.eyeMesh.position.set(0, 0.2, 0.68);
    this.group.add(this.eyeMesh);

    // Eye glow ring
    const glowGeo = new THREE.RingGeometry(0.25, 0.38, 16);
    const glowMat = new THREE.MeshBasicMaterial({
      color: eyeColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    this.eyeGlow = new THREE.Mesh(glowGeo, glowMat);
    this.eyeGlow.position.set(0, 0.2, 0.72);
    this.group.add(this.eyeGlow);

    // Front YoRHa Emblems / Horizontal slits
    for (let i = 0; i < 3; i++) {
      const slitGeo = new THREE.BoxGeometry(0.9, 0.06, 0.05);
      const slit = new THREE.Mesh(slitGeo, darkMetalMat);
      slit.position.set(0, -0.35 - i * 0.18, 0.61);
      this.group.add(slit);
    }

    // 3. MECHANICAL ARMS (Left & Right)
    this.leftArm = this.createArm(-1, bodyMat, darkMetalMat, goldMat);
    this.leftArm.position.set(-1.0, 0.3, 0);
    this.group.add(this.leftArm);

    this.rightArm = this.createArm(1, bodyMat, darkMetalMat, goldMat);
    this.rightArm.position.set(1.0, 0.3, 0);
    this.group.add(this.rightArm);

    // 4. THRUSTERS & JET NOZZLES (Bottom)
    for (let side of [-0.45, 0.45]) {
      const thrusterGeo = new THREE.CylinderGeometry(0.22, 0.32, 0.5, 12);
      const thruster = new THREE.Mesh(thrusterGeo, darkMetalMat);
      thruster.position.set(side, -1.3, -0.1);
      this.group.add(thruster);

      const nozzleGlowGeo = new THREE.CircleGeometry(0.2, 12);
      const nozzleGlowMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        side: THREE.DoubleSide,
      });
      const nozzleGlow = new THREE.Mesh(nozzleGlowGeo, nozzleGlowMat);
      nozzleGlow.rotation.x = Math.PI / 2;
      nozzleGlow.position.set(side, -1.55, -0.1);
      this.group.add(nozzleGlow);
    }

    // 5. HOLOGRAPHIC YORHA RUNE RING (Orbiting energy circle)
    const ringGeo = new THREE.TorusGeometry(1.7, 0.025, 8, 36);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.45,
    });
    this.runeRing = new THREE.Mesh(ringGeo, ringMat);
    this.runeRing.rotation.x = Math.PI / 2 + 0.2;
    this.runeRing.position.set(0, -0.8, 0);
    this.group.add(this.runeRing);

    // Outer faint dashed ring
    const outerRingGeo = new THREE.RingGeometry(2.0, 2.05, 32);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: accentGold,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.set(0, -1.2, 0);
    this.group.add(outerRing);

    // 6. TARGETING LASER BEAM (Hidden until fired)
    const laserGeo = new THREE.CylinderGeometry(0.04, 0.04, 15, 8);
    const laserMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.9,
    });
    this.laserBeam = new THREE.Mesh(laserGeo, laserMat);
    this.laserBeam.rotation.x = Math.PI / 2;
    this.laserBeam.position.set(0, 0.2, 8);
    this.laserBeam.visible = false;
    this.group.add(this.laserBeam);

    // 7. THRUSTER EXHAUST PARTICLES
    const particleCount = 40;
    const pGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.8;
      positions[i * 3 + 1] = -1.6 - Math.random() * 1.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.08,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    this.thrusterParticles = new THREE.Points(pGeo, pMat);
    this.group.add(this.thrusterParticles);
  }

  createArm(side, bodyMat, darkMat, goldMat) {
    const armGroup = new THREE.Group();

    // Shoulder sphere
    const shoulderGeo = new THREE.SphereGeometry(0.28, 12, 12);
    const shoulder = new THREE.Mesh(shoulderGeo, darkMat);
    armGroup.add(shoulder);

    // Upper arm cylinder
    const upperGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.9, 8);
    const upper = new THREE.Mesh(upperGeo, bodyMat);
    upper.position.set(side * 0.2, -0.45, 0);
    upper.rotation.z = side * 0.2;
    armGroup.add(upper);

    // Elbow joint
    const elbowGeo = new THREE.SphereGeometry(0.2, 10, 10);
    const elbow = new THREE.Mesh(elbowGeo, goldMat);
    elbow.position.set(side * 0.35, -0.9, 0.1);
    armGroup.add(elbow);

    // Forearm / Gun Pod Cannon
    const forearmGeo = new THREE.BoxGeometry(0.25, 0.8, 0.3);
    const forearm = new THREE.Mesh(forearmGeo, darkMat);
    forearm.position.set(side * 0.35, -1.35, 0.25);
    forearm.rotation.x = 0.3;
    armGroup.add(forearm);

    // Gun nozzle
    const nozzleGeo = new THREE.CylinderGeometry(0.06, 0.08, 0.3, 8);
    const nozzle = new THREE.Mesh(nozzleGeo, goldMat);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(side * 0.35, -1.65, 0.45);
    armGroup.add(nozzle);

    return armGroup;
  }

  // Trigger laser blaster effect
  fireLaser() {
    this.isFiring = true;
    this.fireTimer = 0.4; // seconds
    if (this.laserBeam) {
      this.laserBeam.visible = true;
    }
    // Arm recoil
    if (this.leftArm) this.leftArm.rotation.x = -0.4;
    if (this.rightArm) this.rightArm.rotation.x = -0.4;
    this.group.position.z -= 0.3;
  }

  update(delta, time, mouseX = 0, mouseY = 0) {
    // 1. Floating Hover Physics
    const hoverOffset = Math.sin(time * 2.2) * 0.12;
    this.group.position.y = hoverOffset;

    // 2. Smooth Cursor Tracking (Head and Body tilt)
    const targetRotY = mouseX * 0.45;
    const targetRotX = -mouseY * 0.3;
    this.group.rotation.y += (targetRotY - this.group.rotation.y) * 0.08;
    this.group.rotation.x += (targetRotX - this.group.rotation.x) * 0.08;

    // 3. Gentle Arm Idle Motion
    if (!this.isFiring) {
      if (this.leftArm) {
        this.leftArm.rotation.x = Math.sin(time * 1.8) * 0.12;
        this.leftArm.rotation.z = Math.cos(time * 1.5) * 0.08;
      }
      if (this.rightArm) {
        this.rightArm.rotation.x = Math.sin(time * 1.8 + 0.5) * 0.12;
        this.rightArm.rotation.z = -Math.cos(time * 1.5) * 0.08;
      }
    }

    // 4. Optical Eye Pulsing
    if (this.eyeGlow) {
      const pulse = 0.4 + Math.sin(time * 4.0) * 0.35;
      this.eyeGlow.material.opacity = pulse;
    }

    // 5. Orbiting Rune Ring
    if (this.runeRing) {
      this.runeRing.rotation.z += delta * 0.8;
    }

    // 6. Laser Firing Decay
    if (this.isFiring) {
      this.fireTimer -= delta;
      if (this.fireTimer <= 0) {
        this.isFiring = false;
        if (this.laserBeam) this.laserBeam.visible = false;
      } else {
        // Restore position from recoil
        this.group.position.z += delta * 1.2;
      }
    }

    // 7. Animate Thruster Exhaust Particles
    if (this.thrusterParticles) {
      const pos = this.thrusterParticles.geometry.attributes.position.array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i * 3 + 1] -= delta * 2.5;
        if (pos[i * 3 + 1] < -3.2) {
          pos[i * 3 + 1] = -1.6;
          pos[i * 3] = (Math.random() - 0.5) * 0.8;
          pos[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
        }
      }
      this.thrusterParticles.geometry.attributes.position.needsUpdate = true;
    }
  }
}
