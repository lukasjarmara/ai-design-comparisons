// Builds race cars (Hypercar & GT3), Safety Car, lighting/spray/rain effects, and smooth track/pit motion.
(function () {
  const TEAM_COLORS = {
    'Opus': { body: 0xef233c, stripe: 0xffffff, css: '#ef233c' },
    'Astra': { body: 0x00d2be, stripe: 0x0f172a, css: '#00d2be' },
    'Neon': { body: 0xff9e00, stripe: 0x18181b, css: '#ff9e00' }
  };

  const HOUSE_PALETTE = [
    { body: 0xd1d5db, stripe: 0x1f2937, css: '#cbd5e1' },
    { body: 0x3b82f6, stripe: 0xf8fafc, css: '#60a5fa' },
    { body: 0x10b981, stripe: 0x064e3b, css: '#34d399' },
    { body: 0x8b5cf6, stripe: 0xf5f3ff, css: '#a78bfa' },
    { body: 0xe2e8f0, stripe: 0xdc2626, css: '#e2e8f0' },
    { body: 0x64748b, stripe: 0xfbbf24, css: '#94a3b8' },
    { body: 0x0ea5e9, stripe: 0x0c4a6e, css: '#38bdf8' },
    { body: 0x84cc16, stripe: 0x1a2e05, css: '#a3e635' },
    { body: 0xec4899, stripe: 0x1f2937, css: '#f472b6' },
    { body: 0xf97316, stripe: 0x1c1917, css: '#fb923c' }
  ];

  function getCarColors(car, houseIdx) {
    if (car.team && TEAM_COLORS[car.team]) return TEAM_COLORS[car.team];
    if (car.team) return { body: 0xa855f7, stripe: 0xffffff, css: '#a855f7' };
    return HOUSE_PALETTE[houseIdx % HOUSE_PALETTE.length];
  }

  function paintGeo(geo, hex) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const count = g.attributes.position.count;
    const col = new Float32Array(count * 3);
    const c = new THREE.Color(hex);
    for (let i = 0; i < count; i++) {
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }

  function addPart(parts, geo, hex, x, y, z, rx, ry, rz) {
    if (rx) geo.rotateX(rx);
    if (ry) geo.rotateY(ry);
    if (rz) geo.rotateZ(rz);
    geo.translate(x, y, z);
    parts.push(paintGeo(geo, hex));
  }

  // Forward is +Z, Up is +Y, Right is -X (so Three.js lookAt aligns +Z forward)
  function buildHypercarGeo(bodyHex, stripeHex) {
    const p = [];
    const dark = 0x16191f;
    const glass = 0x0b1018;
    const tyre = 0x141518;

    // Low floor & splitter
    addPart(p, new THREE.BoxGeometry(1.98, 0.14, 4.95), dark, 0, 0.20, 0);
    // Main sculpted lower tub
    addPart(p, new THREE.BoxGeometry(1.94, 0.34, 4.45), bodyHex, 0, 0.42, -0.05);
    // Low pointed nose
    addPart(p, new THREE.BoxGeometry(1.36, 0.22, 1.05), bodyHex, 0, 0.34, 2.02, 0.12);
    // Raised front wheel arches
    addPart(p, new THREE.BoxGeometry(0.46, 0.28, 1.35), bodyHex, -0.76, 0.62, 1.48);
    addPart(p, new THREE.BoxGeometry(0.46, 0.28, 1.35), bodyHex, 0.76, 0.62, 1.48);
    // Rear haunches
    addPart(p, new THREE.BoxGeometry(0.50, 0.30, 1.55), bodyHex, -0.74, 0.64, -1.35);
    addPart(p, new THREE.BoxGeometry(0.50, 0.30, 1.55), bodyHex, 0.74, 0.64, -1.35);
    // Teardrop LMP/LMH canopy cockpit
    addPart(p, new THREE.BoxGeometry(0.96, 0.42, 1.75), glass, 0, 0.76, 0.20);
    addPart(p, new THREE.BoxGeometry(0.84, 0.16, 1.10), bodyHex, 0, 0.98, 0.05);
    // Center racing stripe
    addPart(p, new THREE.BoxGeometry(0.28, 0.04, 4.55), stripeHex, 0, 0.61, 0.08);
    // Prominent dorsal shark fin
    addPart(p, new THREE.BoxGeometry(0.08, 0.42, 1.55), stripeHex, 0, 0.84, -1.35);
    // Full-width rear wing + endplates
    addPart(p, new THREE.BoxGeometry(1.96, 0.07, 0.44), dark, 0, 0.96, -2.26, -0.08);
    addPart(p, new THREE.BoxGeometry(0.06, 0.56, 0.62), bodyHex, -0.97, 0.78, -2.22);
    addPart(p, new THREE.BoxGeometry(0.06, 0.56, 0.62), bodyHex, 0.97, 0.78, -2.22);
    // 4 wheels
    for (const wx of [-0.95, 0.95]) {
      for (const wz of [1.46, -1.46]) {
        const w = new THREE.CylinderGeometry(0.34, 0.34, 0.34, 8);
        w.rotateZ(Math.PI / 2);
        addPart(p, w, tyre, wx, 0.34, wz);
      }
    }
    const merged = THREE.mergeGeometries(p, false);
    p.forEach(g => g.dispose());
    return merged;
  }

  function buildGT3Geo(bodyHex, stripeHex, isSafetyCar) {
    const p = [];
    const dark = 0x16191f;
    const glass = 0x0b1018;
    const tyre = 0x141518;

    // Floor & splitter
    addPart(p, new THREE.BoxGeometry(1.96, 0.14, 4.65), dark, 0, 0.22, 0);
    // Main GT coupe body (taller shoulder line than Hypercar)
    addPart(p, new THREE.BoxGeometry(1.94, 0.48, 4.55), bodyHex, 0, 0.52, 0);
    // Sloped hood
    addPart(p, new THREE.BoxGeometry(1.76, 0.18, 1.35), bodyHex, 0, 0.78, 1.35, 0.08);
    // Wider GT cabin & greenhouse
    addPart(p, new THREE.BoxGeometry(1.48, 0.48, 1.95), glass, 0, 0.98, -0.15);
    addPart(p, new THREE.BoxGeometry(1.36, 0.12, 1.35), bodyHex, 0, 1.24, -0.22);
    // Racing stripe
    addPart(p, new THREE.BoxGeometry(0.32, 0.04, 4.45), stripeHex, 0, 0.77, 0.02);
    // Swan-neck GT rear wing
    if (!isSafetyCar) {
      addPart(p, new THREE.BoxGeometry(1.92, 0.07, 0.36), dark, 0, 1.18, -2.14, -0.06);
      addPart(p, new THREE.BoxGeometry(0.06, 0.46, 0.18), dark, -0.42, 0.94, -2.06);
      addPart(p, new THREE.BoxGeometry(0.06, 0.46, 0.18), dark, 0.42, 0.94, -2.06);
      addPart(p, new THREE.BoxGeometry(0.06, 0.32, 0.46), stripeHex, -0.95, 1.14, -2.14);
      addPart(p, new THREE.BoxGeometry(0.06, 0.32, 0.46), stripeHex, 0.95, 1.14, -2.14);
    } else {
      // Safety car roof light bar mount
      addPart(p, new THREE.BoxGeometry(1.10, 0.12, 0.24), 0x22262f, 0, 1.34, -0.10);
    }
    // 4 wheels
    for (const wx of [-0.94, 0.94]) {
      for (const wz of [1.38, -1.38]) {
        const w = new THREE.CylinderGeometry(0.34, 0.34, 0.32, 8);
        w.rotateZ(Math.PI / 2);
        addPart(p, w, tyre, wx, 0.34, wz);
      }
    }
    const merged = THREE.mergeGeometries(p, false);
    p.forEach(g => g.dispose());
    return merged;
  }

  function makeSoftCircleTexture(r, g, b, alpha) {
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
    grad.addColorStop(0.55, `rgba(${r},${g},${b},${alpha * 0.45})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }

  function makeHeadlightTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(64, 124, 64, 4);
    grad.addColorStop(0, 'rgba(255,250,232,0.85)');
    grad.addColorStop(0.35, 'rgba(255,246,216,0.38)');
    grad.addColorStop(1, 'rgba(255,244,210,0.0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(44, 126);
    ctx.lineTo(84, 126);
    ctx.lineTo(124, 4);
    ctx.lineTo(4, 4);
    ctx.closePath();
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  function createCars(scene, world, raceCars) {
    const count = raceCars.length; // 16
    const totalVehicles = count + 1; // +1 for Safety Car
    const carMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.30,
      metalness: 0.20,
      emissive: new THREE.Color(0x181d26),
      emissiveIntensity: 0.85
    });

    const entries = [];
    const colorMap = {};
    let houseIdx = 0;

    for (let i = 0; i < count; i++) {
      const c = raceCars[i];
      const col = getCarColors(c, houseIdx);
      if (!c.team) houseIdx++;
      colorMap[c.id] = col;

      const geo = c.class === 'hypercar'
        ? buildHypercarGeo(col.body, col.stripe)
        : buildGT3Geo(col.body, col.stripe, false);
      const mesh = new THREE.Mesh(geo, carMat);
      mesh.frustumCulled = false;
      scene.add(mesh);

      entries.push({
        id: c.id,
        class: c.class,
        team: c.team,
        mesh,
        pos: new THREE.Vector3(),
        forward: new THREE.Vector3(0, 0, 1),
        right: new THREE.Vector3(1, 0, 0),
        up: new THREE.Vector3(0, 1, 0),
        quat: new THREE.Quaternion(),
        lat: 0,
        stallPull: 0,
        lastAt: -1,
        speed: 0,
        status: 'racing',
        inPit: false
      });
    }

    // Safety Car (index = count)
    const scGeo = buildGT3Geo(0xe5e7eb, 0xf59e0b, true);
    const scMesh = new THREE.Mesh(scGeo, carMat);
    scMesh.visible = false;
    scMesh.frustumCulled = false;
    scene.add(scMesh);

    // Safety Car flashing roof beacons (1 small mesh, only visible under SC)
    const beaconGeo = new THREE.BoxGeometry(1.02, 0.16, 0.22);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
    const scBeacon = new THREE.Mesh(beaconGeo, beaconMat);
    scBeacon.position.set(0, 1.44, -0.10);
    scMesh.add(scBeacon);

    const scEntry = {
      id: -1,
      mesh: scMesh,
      pos: new THREE.Vector3(),
      forward: new THREE.Vector3(0, 0, 1),
      right: new THREE.Vector3(1, 0, 0),
      up: new THREE.Vector3(0, 1, 0),
      quat: new THREE.Quaternion(),
      visible: false
    };

    // Shared InstancedMesh 1: Contact Shadows (1 draw call)
    const shadowGeo = new THREE.PlaneGeometry(2.8, 5.8);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: makeSoftCircleTexture(0, 0, 0, 0.65),
      transparent: true,
      depthWrite: false
    });
    const shadowInst = new THREE.InstancedMesh(shadowGeo, shadowMat, totalVehicles);
    shadowInst.frustumCulled = false;
    scene.add(shadowInst);

    // Shared InstancedMesh 2: Headlight Cones on asphalt (1 draw call)
    const beamGeo = new THREE.PlaneGeometry(11.0, 36);
    beamGeo.rotateX(-Math.PI / 2);
    beamGeo.translate(0, 0.16, 20.0);
    const beamMat = new THREE.MeshBasicMaterial({
      map: makeHeadlightTexture(),
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const beamInst = new THREE.InstancedMesh(beamGeo, beamMat, totalVehicles);
    beamInst.frustumCulled = false;
    scene.add(beamInst);

    // Shared InstancedMesh 3: Brake / Rear LED Light Bars (1 draw call)
    const brakeGeo = new THREE.BoxGeometry(1.55, 0.14, 0.12);
    brakeGeo.translate(0, 0.58, -2.35);
    const brakeMat = new THREE.MeshBasicMaterial({ color: 0xff1e27 });
    const brakeInst = new THREE.InstancedMesh(brakeGeo, brakeMat, totalVehicles);
    brakeInst.frustumCulled = false;
    scene.add(brakeInst);

    // Shared InstancedMesh 4: Wet Rooster-Tail Spray Plumes (1 draw call)
    const sprayGeo = new THREE.PlaneGeometry(2.6, 11.5);
    sprayGeo.rotateX(-Math.PI / 2);
    sprayGeo.translate(0, 0.65, -7.8);
    const sprayMat = new THREE.MeshBasicMaterial({
      map: makeSoftCircleTexture(210, 224, 240, 0.42),
      transparent: true,
      depthWrite: false
    });
    const sprayInst = new THREE.InstancedMesh(sprayGeo, sprayMat, totalVehicles);
    sprayInst.frustumCulled = false;
    scene.add(sprayInst);

    // Selected Car Ground Ring (1 draw call)
    const ringGeo = new THREE.RingGeometry(2.6, 3.2, 24);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const selRing = new THREE.Mesh(ringGeo, ringMat);
    selRing.visible = false;
    scene.add(selRing);

    // Camera-attached Rain Streaks (1 draw call)
    const RAIN_COUNT = 220;
    const rainPos = new Float32Array(RAIN_COUNT * 2 * 3);
    const rainSeeds = new Float32Array(RAIN_COUNT * 4);
    let rSeed = 98765;
    const rRand = () => { rSeed = (rSeed * 1664525 + 1013904223) >>> 0; return rSeed / 4294967296; };
    for (let i = 0; i < RAIN_COUNT; i++) {
      rainSeeds[i * 4] = (rRand() - 0.5) * 90;
      rainSeeds[i * 4 + 1] = rRand() * 48;
      rainSeeds[i * 4 + 2] = (rRand() - 0.5) * 90;
      rainSeeds[i * 4 + 3] = 0.8 + rRand() * 0.5;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
    const rainMat = new THREE.LineBasicMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.35,
      depthWrite: false
    });
    const rainLines = new THREE.LineSegments(rainGeo, rainMat);
    rainLines.frustumCulled = false;
    rainLines.visible = false;
    scene.add(rainLines);

    // Reusable math objects (zero allocations per frame!)
    const pose = {};
    const mBasis = new THREE.Matrix4();
    const vX = new THREE.Vector3();
    const vY = new THREE.Vector3();
    const vZ = new THREE.Vector3();
    const vScale = new THREE.Vector3();
    const vZero = new THREE.Vector3(0, 0, 0);
    const mInst = new THREE.Matrix4();
    const byId = new Map(entries.map(e => [e.id, e]));
    let lastSimTime = -1;
    let rainPhase = 0;
    let effectsQuality = 1; // 1 = full, 0 = reduced

    function sectorOf(atM) {
      if (atM < world.sectorEnds[0]) return 0;
      if (atM < world.sectorEnds[1]) return 1;
      return 2;
    }

    function setBasisQuat(tx, ty, tz, ux, uy, uz, outQuat) {
      // Forward = +Z, Up = +Y, Left = +X (right-handed: X = Y x Z)
      vZ.set(tx, ty, tz).normalize();
      vY.set(ux, uy, uz).normalize();
      vX.crossVectors(vY, vZ).normalize();
      vY.crossVectors(vZ, vX).normalize();
      mBasis.makeBasis(vX, vY, vZ);
      outQuat.setFromRotationMatrix(mBasis);
    }

    function update(s, dtWall, selectedId, showRing) {
      const simDt = lastSimTime < 0 ? 0 : Math.abs(s.time - lastSimTime);
      const jumped = lastSimTime < 0 || simDt > 4.0;
      lastSimTime = s.time;

      const damp = jumped ? 1 : Math.min(1, dtWall * 5.5);
      const night = world.nightFactor;
      const rain = world.rainFactor;
      const headOn = night > 0.10 || rain > 0.25;
      const beamAlpha = Math.min(0.92, night * 0.90 + rain * 0.35);
      beamMat.opacity = beamAlpha;
      beamInst.visible = headOn;

      // Build quick proximity map for clean side-by-side overtaking without clipping
      const activeCars = s.cars;
      const targetLat = new Float32Array(count);

      for (let i = 0; i < activeCars.length; i++) {
        const c = activeCars[i];
        const e = byId.get(c.id);
        if (!e) continue;
        if (c.status !== 'racing' && c.status !== 'finished') continue;

        let lat = 0;
        if (c.pulledOut) {
          // Pull out on a deterministic side based on id parity
          lat = (c.id % 2 === 0 ? -2.9 : 2.9);
        }
        targetLat[c.id] = lat;
      }

      // Pairwise longitudinal proximity de-confliction (16 cars -> max 120 checks, trivial!)
      const L = world.L;
      for (let i = 0; i < activeCars.length; i++) {
        const a = activeCars[i];
        if (a.status !== 'racing' && a.status !== 'finished') continue;
        for (let j = i + 1; j < activeCars.length; j++) {
          const b = activeCars[j];
          if (b.status !== 'racing' && b.status !== 'finished') continue;
          let dAt = b.at - a.at;
          if (dAt > L * 0.5) dAt -= L;
          if (dAt < -L * 0.5) dAt += L;
          if (Math.abs(dAt) < 13.5) {
            const diff = targetLat[b.id] - targetLat[a.id];
            if (Math.abs(diff) < 2.6) {
              const push = (a.id % 2 === 0) ? 1 : -1;
              if (b.pulledOut || b.class === 'hypercar') {
                targetLat[b.id] = targetLat[a.id] + push * 2.9;
              } else {
                targetLat[a.id] -= push * 1.45;
                targetLat[b.id] += push * 1.45;
              }
            }
          }
        }
      }

      // Update each car
      for (let i = 0; i < activeCars.length; i++) {
        const c = activeCars[i];
        const e = byId.get(c.id);
        if (!e) continue;
        const idx = c.id;
        e.speed = c.speed;
        e.status = c.status;
        e.inPit = c.status === 'pit';

        const sec = sectorOf(c.at);
        const wet = (s.weather.wet[sec] || 0) / 100;

        if (c.status === 'pit') {
          const wantPull = c.speed < 15 ? 3.0 : 0;
          e.stallPull += (wantPull - e.stallPull) * damp;
          world.samplePit(c.at, e.stallPull, pose);
          e.pos.set(pose.px, pose.py, pose.pz);
          e.forward.set(pose.tx, pose.ty, pose.tz);
          e.right.set(pose.rx, pose.ry, pose.rz);
          e.up.set(pose.ux, pose.uy, pose.uz);
          setBasisQuat(pose.tx, pose.ty, pose.tz, pose.ux, pose.uy, pose.uz, e.quat);
        } else {
          e.stallPull = 0;
          world.sampleTrack(c.at, pose);
          let desiredLat = targetLat[idx];
          if (c.status === 'out') {
            desiredLat = pose.wRight + 2.4;
          } else {
            const minL = -(pose.wLeft - 1.35);
            const maxR = (pose.wRight - 1.35);
            desiredLat = Math.max(minL, Math.min(maxR, desiredLat));
          }
          const prevLat = e.lat;
          e.lat += (desiredLat - e.lat) * damp;
          const latDelta = e.lat - prevLat;

          e.pos.set(
            pose.px + pose.rx * e.lat,
            pose.py + pose.ry * e.lat,
            pose.pz + pose.rz * e.lat
          );
          e.right.set(pose.rx, pose.ry, pose.rz);
          e.up.set(pose.ux, pose.uy, pose.uz);

          // Subtle yaw hint when pulling out laterally
          const yawTilt = (!jumped && c.speed > 30) ? Math.max(-0.14, Math.min(0.14, latDelta * 0.45)) : 0;
          const fx = pose.tx + pose.rx * yawTilt;
          const fy = pose.ty + pose.ry * yawTilt;
          const fz = pose.tz + pose.rz * yawTilt;
          e.forward.set(fx, fy, fz).normalize();
          setBasisQuat(e.forward.x, e.forward.y, e.forward.z, pose.ux, pose.uy, pose.uz, e.quat);
        }

        e.mesh.position.copy(e.pos);
        e.mesh.quaternion.copy(e.quat);

        // Contact shadow
        mInst.compose(e.pos, e.quat, vScale.set(1, 1, 1));
        mInst.elements[13] += 0.08;
        shadowInst.setMatrixAt(idx, mInst);

        // Headlights (always shown in dark/rain regardless of quality tier)
        if (headOn && c.status !== 'out') {
          mInst.compose(e.pos, e.quat, vScale.set(1, 1, 1));
          beamInst.setMatrixAt(idx, mInst);
        } else {
          mInst.compose(e.pos, e.quat, vZero);
          beamInst.setMatrixAt(idx, mInst);
        }

        // Brake / tail / rain light
        const showBrake = (c.pedal === 'brake' && c.speed > 15) || night > 0.25 || wet > 0.3;
        if (showBrake && c.status !== 'out') {
          const bScale = c.pedal === 'brake' ? 1.15 : 0.72;
          mInst.compose(e.pos, e.quat, vScale.set(bScale, bScale, 1));
          brakeInst.setMatrixAt(idx, mInst);
        } else {
          mInst.compose(e.pos, e.quat, vZero);
          brakeInst.setMatrixAt(idx, mInst);
        }

        // Wet rooster-tail spray
        if (wet > 0.14 && c.speed > 55 && c.status === 'racing' && effectsQuality > 0) {
          const sp = Math.min(1.5, wet * (c.speed / 190));
          mInst.compose(e.pos, e.quat, vScale.set(0.8 + sp * 0.4, 1, 0.6 + sp * 0.9));
          sprayInst.setMatrixAt(idx, mInst);
        } else {
          mInst.compose(e.pos, e.quat, vZero);
          sprayInst.setMatrixAt(idx, mInst);
        }

        // Selected car ring
        if (c.id === selectedId) {
          selRing.visible = showRing;
          if (showRing) {
            selRing.position.set(e.pos.x, e.pos.y + 0.14, e.pos.z);
            selRing.quaternion.copy(e.quat);
            ringMat.color.setHex(colorMap[c.id].body);
          }
        }
      }

      // Safety Car update
      const scActive = s.flag === 'safety';
      scEntry.visible = scActive;
      scMesh.visible = scActive;
      const scIdx = count;
      if (scActive && activeCars.length > 0) {
        const leader = activeCars[0];
        const scAt = (leader.at + 38) % L;
        world.sampleTrack(scAt, pose);
        scEntry.pos.set(pose.px, pose.py, pose.pz);
        scEntry.forward.set(pose.tx, pose.ty, pose.tz);
        scEntry.right.set(pose.rx, pose.ry, pose.rz);
        scEntry.up.set(pose.ux, pose.uy, pose.uz);
        setBasisQuat(pose.tx, pose.ty, pose.tz, pose.ux, pose.uy, pose.uz, scEntry.quat);
        scMesh.position.copy(scEntry.pos);
        scMesh.quaternion.copy(scEntry.quat);

        // Flashing amber light bar
        const flash = Math.floor(performance.now() / 220) % 2 === 0;
        beaconMat.color.setHex(flash ? 0xffb703 : 0x5c3a00);

        mInst.compose(scEntry.pos, scEntry.quat, vScale.set(1, 1, 1));
        mInst.elements[13] += 0.08;
        shadowInst.setMatrixAt(scIdx, mInst);
        if (headOn) {
          mInst.compose(scEntry.pos, scEntry.quat, vScale.set(1, 1, 1));
          beamInst.setMatrixAt(scIdx, mInst);
        } else {
          mInst.compose(scEntry.pos, scEntry.quat, vZero);
          beamInst.setMatrixAt(scIdx, mInst);
        }
        mInst.compose(scEntry.pos, scEntry.quat, vScale.set(0.85, 0.85, 1));
        brakeInst.setMatrixAt(scIdx, mInst);
        mInst.compose(scEntry.pos, scEntry.quat, vZero);
        sprayInst.setMatrixAt(scIdx, mInst);
      } else {
        mInst.compose(vZero, scEntry.quat, vZero);
        shadowInst.setMatrixAt(scIdx, mInst);
        beamInst.setMatrixAt(scIdx, mInst);
        brakeInst.setMatrixAt(scIdx, mInst);
        sprayInst.setMatrixAt(scIdx, mInst);
      }

      shadowInst.instanceMatrix.needsUpdate = true;
      beamInst.instanceMatrix.needsUpdate = true;
      brakeInst.instanceMatrix.needsUpdate = true;
      sprayInst.instanceMatrix.needsUpdate = true;
    }

    function updateRain(cameraPos, rainMm, dtWall) {
      if (rainMm < 0.08) {
        rainLines.visible = false;
        return;
      }
      rainLines.visible = true;
      const intensity = Math.min(1, rainMm / 4.0);
      rainMat.opacity = 0.16 + intensity * 0.36;
      const cap = effectsQuality === 0 ? Math.floor(RAIN_COUNT * 0.45) : RAIN_COUNT;
      const activeCount = Math.floor(cap * (0.3 + intensity * 0.7));
      rainPhase = (rainPhase + dtWall * 34) % 48;

      const arr = rainGeo.attributes.position.array;
      const cx = cameraPos.x, cy = cameraPos.y, cz = cameraPos.z;
      for (let i = 0; i < activeCount; i++) {
        const sx = rainSeeds[i * 4];
        const sy = ((rainSeeds[i * 4 + 1] - rainPhase * rainSeeds[i * 4 + 3]) % 48 + 48) % 48 - 18;
        const sz = rainSeeds[i * 4 + 2];
        const k = i * 6;
        arr[k] = cx + sx;
        arr[k + 1] = cy + sy;
        arr[k + 2] = cz + sz;
        arr[k + 3] = cx + sx + 0.35;
        arr[k + 4] = cy + sy - 2.3;
        arr[k + 5] = cz + sz + 0.25;
      }
      rainGeo.setDrawRange(0, activeCount * 2);
      rainGeo.attributes.position.needsUpdate = true;
    }

    // Fast ray-to-sphere picking for all 16 cars (works smoothly even from Circuit overview)
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const vToCar = new THREE.Vector3();
    function pickCar(clientX, clientY, domEl, camera) {
      const rect = domEl.getBoundingClientRect();
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const ray = raycaster.ray;

      let bestId = null;
      let bestDist = Infinity;
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        const distToCam = camera.position.distanceTo(e.pos);
        // Scale hit radius with distance so picking works effortlessly from both Follow and Circuit overview
        const hitRadius = Math.max(3.6, distToCam * 0.024);
        vToCar.copy(e.pos);
        vToCar.y += 0.8;
        const perpDist = ray.distanceToPoint(vToCar);
        if (perpDist < hitRadius && distToCam < bestDist) {
          bestDist = distToCam;
          bestId = e.id;
        }
      }
      return bestId;
    }

    return {
      entries,
      byId,
      colorMap,
      scEntry,
      update,
      updateRain,
      pickCar,
      setEffectsQuality(q) { effectsQuality = q; }
    };
  }

  window.PitCars = { createCars };
})();
