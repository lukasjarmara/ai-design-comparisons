// Builds the 3D Spa-Francorchamps circuit, terrain, pit lane, sky, and weather lighting.
(function () {
  const DEG = Math.PI / 180;

  function makeAsphaltTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2c2f36';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle rubbered racing line down center
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0.0, 'rgba(20,22,26,0.0)');
    grad.addColorStop(0.28, 'rgba(15,17,20,0.22)');
    grad.addColorStop(0.5, 'rgba(10,12,15,0.34)');
    grad.addColorStop(0.72, 'rgba(15,17,20,0.22)');
    grad.addColorStop(1.0, 'rgba(20,22,26,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Fine aggregate grain
    const img = ctx.getImageData(0, 0, 256, 256);
    const d = img.data;
    let seed = 1337;
    for (let i = 0; i < d.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const n = ((seed >>> 24) - 128) * 0.09;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    }
    ctx.putImageData(img, 0, 0);

    // White track limit lines near edges
    ctx.fillStyle = 'rgba(232, 236, 242, 0.85)';
    ctx.fillRect(6, 0, 5, 256);
    ctx.fillRect(245, 0, 5, 256);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function makeKerbTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 128;
    const ctx = c.getContext('2d');
    // Classic Spa red & yellow kerbs
    ctx.fillStyle = '#d92626';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(0, 64, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeCheckerTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 32;
    const ctx = c.getContext('2d');
    const sz = 16;
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 8; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? '#f1f5f9' : '#111318';
        ctx.fillRect(x * sz, y * sz, sz, sz);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createWorld(scene, track, ground) {
    const N = track.x.length;
    const L = track.length;
    const baseH = ground.low;
    const sectorEnds = track.sectors || [2240, 5120];

    // Precompute track frame arrays in Three.js space (X = x, Y = h - baseH, Z = -y)
    const cx = new Float32Array(N);
    const cy = new Float32Array(N);
    const cz = new Float32Array(N);
    const lx = new Float32Array(N);
    const ly = new Float32Array(N);
    const lz = new Float32Array(N);
    const rx = new Float32Array(N);
    const ry = new Float32Array(N);
    const rz = new Float32Array(N);
    const tnx = new Float32Array(N);
    const tny = new Float32Array(N);
    const tnz = new Float32Array(N);
    const rtx = new Float32Array(N);
    const rty = new Float32Array(N);
    const rtz = new Float32Array(N);
    const upx = new Float32Array(N);
    const upy = new Float32Array(N);
    const upz = new Float32Array(N);
    const wLeft = new Float32Array(N);
    const wRight = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const iPrev = (i - 1 + N) % N;
      const iNext = (i + 1) % N;
      const x = track.x[i];
      const z = -track.y[i];
      const y = track.height[i] - baseH;
      cx[i] = x;
      cy[i] = y;
      cz[i] = z;

      let dx = track.x[iNext] - track.x[iPrev];
      let dy = track.height[iNext] - track.height[iPrev];
      let dz = -(track.y[iNext] - track.y[iPrev]);
      const dLen = Math.hypot(dx, dy, dz) || 1;
      dx /= dLen; dy /= dLen; dz /= dLen;
      tnx[i] = dx; tny[i] = dy; tnz[i] = dz;

      // Horizontal right vector: normalize(tangent x (0,1,0)) = (-dz, 0, dx)
      let hx = -dz, hz = dx;
      const hLen = Math.hypot(hx, hz) || 1;
      hx /= hLen; hz /= hLen;

      // Bank: positive bank means left side is higher -> right tilts down
      const bankRad = (track.bank[i] || 0) * DEG;
      const cb = Math.cos(bankRad), sb = Math.sin(bankRad);
      const rvx = hx * cb, rvy = -sb, rvz = hz * cb;
      rtx[i] = rvx; rty[i] = rvy; rtz[i] = rvz;

      // Surface normal = right x tangent
      let ux = rvy * dz - rvz * dy;
      let uy = rvz * dx - rvx * dz;
      let uz = rvx * dy - rvy * dx;
      const uLen = Math.hypot(ux, uy, uz) || 1;
      upx[i] = ux / uLen; upy[i] = uy / uLen; upz[i] = uz / uLen;

      // Left / right road edges
      const tlx = track.left[0][i], tlz = -track.left[1][i];
      const trx = track.right[0][i], trz = -track.right[1][i];
      const dl = Math.hypot(tlx - x, tlz - z);
      const dr = Math.hypot(trx - x, trz - z);
      wLeft[i] = dl;
      wRight[i] = dr;
      lx[i] = tlx; ly[i] = y + dl * sb; lz[i] = tlz;
      rx[i] = trx; ry[i] = y - dr * sb; rz[i] = trz;
    }

    function sampleTrack(distM, out) {
      const m = ((distM % L) + L) % L;
      const f = (m / L) * N;
      const i0 = Math.floor(f) % N;
      const i1 = (i0 + 1) % N;
      const t = f - Math.floor(f);
      const mt = 1 - t;

      out.px = cx[i0] * mt + cx[i1] * t;
      out.py = cy[i0] * mt + cy[i1] * t;
      out.pz = cz[i0] * mt + cz[i1] * t;

      let tx = tnx[i0] * mt + tnx[i1] * t;
      let ty = tny[i0] * mt + tny[i1] * t;
      let tz = tnz[i0] * mt + tnz[i1] * t;
      const tl = Math.hypot(tx, ty, tz) || 1;
      out.tx = tx / tl; out.ty = ty / tl; out.tz = tz / tl;

      let rvx = rtx[i0] * mt + rtx[i1] * t;
      let rvy = rty[i0] * mt + rty[i1] * t;
      let rvz = rtz[i0] * mt + rtz[i1] * t;
      const rl = Math.hypot(rvx, rvy, rvz) || 1;
      out.rx = rvx / rl; out.ry = rvy / rl; out.rz = rvz / rl;

      let ux = upx[i0] * mt + upx[i1] * t;
      let uy = upy[i0] * mt + upy[i1] * t;
      let uz = upz[i0] * mt + upz[i1] * t;
      const ul = Math.hypot(ux, uy, uz) || 1;
      out.ux = ux / ul; out.uy = uy / ul; out.uz = uz / ul;

      out.wLeft = wLeft[i0] * mt + wLeft[i1] * t;
      out.wRight = wRight[i0] * mt + wRight[i1] * t;
      return out;
    }

    // Build smooth Spa pit lane spline on the right side of Start/Finish straight
    const pit = track.pit || { entry: 6489, box: 6915, exit: 366 };
    const pitEntryS = pit.entry - L; // -436
    const pitBoxS = pit.box - L;     // -10
    const pitExitS = pit.exit;       // +366
    const tmpS = {};
    function pitAnchor(m, rightOff) {
      sampleTrack(m, tmpS);
      return new THREE.Vector3(
        tmpS.px + tmpS.rx * rightOff,
        tmpS.py + 0.04,
        tmpS.pz + tmpS.rz * rightOff
      );
    }
    const pitMidExit1 = pitAnchor(200, 12.5);
    const pitMidExit2 = pitAnchor(315, 11.5);
    const pitLaSourceCut = pitMidExit1.clone().lerp(pitMidExit2, 0.5);

    const pitAnchors = [
      pitAnchor(pit.entry, 6.2),
      pitAnchor(6590, 12.0),
      pitAnchor(6720, 15.0),
      pitAnchor(6840, 15.5),
      pitAnchor(pit.box, 15.5),
      pitAnchor(70, 15.0),
      pitAnchor(155, 13.5),
      pitLaSourceCut,
      pitAnchor(pit.exit, 6.5)
    ];
    const pitCurve = new THREE.CatmullRomCurve3(pitAnchors, false, 'centripetal', 0.5);
    const pitTotalLen = pitCurve.getLength();

    // Precompute pit lookup table for fast sampling
    const PIT_SEGS = 96;
    const pitPts = pitCurve.getSpacedPoints(PIT_SEGS);
    const pitTans = [];
    for (let i = 0; i <= PIT_SEGS; i++) {
      const p0 = pitPts[Math.max(0, i - 1)];
      const p1 = pitPts[Math.min(PIT_SEGS, i + 1)];
      pitTans.push(new THREE.Vector3().subVectors(p1, p0).normalize());
    }

    function samplePit(distM, stallPullIn, out) {
      let s = distM >= 5500 ? distM - L : distM;
      let u = (s - pitEntryS) / (pitExitS - pitEntryS);
      u = Math.max(0, Math.min(1, u));
      const f = u * PIT_SEGS;
      const i0 = Math.min(PIT_SEGS - 1, Math.floor(f));
      const i1 = i0 + 1;
      const t = f - i0;
      const mt = 1 - t;

      const px = pitPts[i0].x * mt + pitPts[i1].x * t;
      const py = pitPts[i0].y * mt + pitPts[i1].y * t;
      const pz = pitPts[i0].z * mt + pitPts[i1].z * t;
      let tx = pitTans[i0].x * mt + pitTans[i1].x * t;
      let ty = pitTans[i0].y * mt + pitTans[i1].y * t;
      let tz = pitTans[i0].z * mt + pitTans[i1].z * t;
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl; ty /= tl; tz /= tl;

      let rvx = -tz, rvz = tx;
      const rl = Math.hypot(rvx, rvz) || 1;
      rvx /= rl; rvz /= rl;

      out.px = px + rvx * stallPullIn;
      out.py = py;
      out.pz = pz + rvz * stallPullIn;
      out.tx = tx; out.ty = ty; out.tz = tz;
      out.rx = rvx; out.ry = 0; out.rz = rvz;
      out.ux = 0; out.uy = 1; out.uz = 0;
      return out;
    }

    // Spatial hash of track & pit points to depress terrain gently beneath asphalt (prevents z-fighting/clipping)
    const CELL = 20;
    const roadHash = new Map();
    function addRoadPoint(x, y, z) {
      const gx = Math.floor(x / CELL), gz = Math.floor(z / CELL);
      const key = (gx + 5000) * 10000 + (gz + 5000);
      let arr = roadHash.get(key);
      if (!arr) { arr = []; roadHash.set(key, arr); }
      arr.push(x, y, z);
    }
    for (let i = 0; i < N; i++) {
      addRoadPoint(cx[i], cy[i], cz[i]);
      addRoadPoint(lx[i], ly[i], lz[i]);
      addRoadPoint(rx[i], ry[i], rz[i]);
    }
    for (let i = 0; i <= PIT_SEGS; i++) {
      const p = pitPts[i];
      addRoadPoint(p.x, p.y, p.z);
    }

    function nearestRoadInfo(x, z) {
      const gx = Math.floor(x / CELL), gz = Math.floor(z / CELL);
      let bestD2 = 1e9;
      let bestY = 0;
      for (let ox = -1; ox <= 1; ox++) {
        for (let oz = -1; oz <= 1; oz++) {
          const arr = roadHash.get((gx + ox + 5000) * 10000 + (gz + oz + 5000));
          if (!arr) continue;
          for (let k = 0; k < arr.length; k += 3) {
            const dx = arr[k] - x, dz = arr[k + 2] - z;
            const d2 = dx * dx + dz * dz;
            if (d2 < bestD2) {
              bestD2 = d2;
              bestY = arr[k + 1];
            }
          }
        }
      }
      return { dist: Math.sqrt(bestD2), y: bestY };
    }

    // 1. Terrain mesh from PIT_GROUND (1 draw call)
    const nx = ground.nx, ny = ground.ny, gStep = ground.step;
    const gPos = new Float32Array(nx * ny * 3);
    const gUv = new Float32Array(nx * ny * 2);
    const gIdx = new Uint32Array((nx - 1) * (ny - 1) * 6);

    for (let j = 0; j < ny; j++) {
      const wy = ground.y0 + j * gStep;
      const vz = -wy;
      const vCoord = j / (ny - 1);
      for (let i = 0; i < nx; i++) {
        const vx = ground.x0 + i * gStep;
        let vh = ground.heights[j * nx + i] - baseH;
        const near = nearestRoadInfo(vx, vz);
        if (near.dist < 18) {
          const target = near.y - 0.55;
          if (vh > target) {
            const blend = Math.max(0, Math.min(1, (18 - near.dist) / 10));
            vh = vh * (1 - blend) + target * blend;
          }
        }
        const vi = (j * nx + i);
        gPos[vi * 3] = vx;
        gPos[vi * 3 + 1] = vh;
        gPos[vi * 3 + 2] = vz;
        gUv[vi * 2] = i / (nx - 1);
        gUv[vi * 2 + 1] = vCoord;
      }
    }

    let ptr = 0;
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i;
        const b = a + 1;
        const c = a + nx;
        const d = c + 1;
        // Winding so normals point +Y (upward): a(x0,z0), b(x1,z0), c(x0,z1 where z1 < z0)
        gIdx[ptr++] = a; gIdx[ptr++] = b; gIdx[ptr++] = c;
        gIdx[ptr++] = b; gIdx[ptr++] = d; gIdx[ptr++] = c;
      }
    }

    const terrainGeo = new THREE.BufferGeometry();
    terrainGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
    terrainGeo.setAttribute('uv', new THREE.BufferAttribute(gUv, 2));
    terrainGeo.setIndex(new THREE.BufferAttribute(gIdx, 1));
    terrainGeo.computeVertexNormals();

    const aerialTex = new THREE.Texture();
    const aerialImg = new Image();
    aerialImg.onload = () => {
      aerialTex.image = aerialImg;
      aerialTex.colorSpace = THREE.SRGBColorSpace;
      aerialTex.anisotropy = 4;
      aerialTex.needsUpdate = true;
      if (world.onAssetReady) world.onAssetReady();
    };
    aerialImg.src = ground.photo;

    const terrainMat = new THREE.MeshLambertMaterial({
      map: aerialTex,
      color: new THREE.Color(0xedf0eb)
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // 2. Road surface split into 3 sector meshes for independent Spa wetness (3 draw calls)
    const asphaltTex = makeAsphaltTexture();
    const s1Idx = Math.round((sectorEnds[0] / L) * N);
    const s2Idx = Math.round((sectorEnds[1] / L) * N);
    const sectorRanges = [
      [0, s1Idx],
      [s1Idx, s2Idx],
      [s2Idx, N]
    ];
    const roadMats = [];

    for (let s = 0; s < 3; s++) {
      const start = sectorRanges[s][0];
      const end = sectorRanges[s][1];
      const count = end - start;
      const pos = new Float32Array((count + 1) * 2 * 3);
      const nrm = new Float32Array((count + 1) * 2 * 3);
      const uv = new Float32Array((count + 1) * 2 * 2);
      const idx = new Uint16Array(count * 6);

      for (let k = 0; k <= count; k++) {
        const i = (start + k) % N;
        const vOff = k * 2;
        pos[vOff * 3] = lx[i];
        pos[vOff * 3 + 1] = ly[i] + 0.05;
        pos[vOff * 3 + 2] = lz[i];
        pos[(vOff + 1) * 3] = rx[i];
        pos[(vOff + 1) * 3 + 1] = ry[i] + 0.05;
        pos[(vOff + 1) * 3 + 2] = rz[i];

        nrm[vOff * 3] = upx[i]; nrm[vOff * 3 + 1] = upy[i]; nrm[vOff * 3 + 2] = upz[i];
        nrm[(vOff + 1) * 3] = upx[i]; nrm[(vOff + 1) * 3 + 1] = upy[i]; nrm[(vOff + 1) * 3 + 2] = upz[i];

        const vDist = ((start + k) * track.step) / 14;
        uv[vOff * 2] = 0; uv[vOff * 2 + 1] = vDist;
        uv[(vOff + 1) * 2] = 1; uv[(vOff + 1) * 2 + 1] = vDist;

        if (k < count) {
          const base = k * 2;
          const q = k * 6;
          idx[q] = base; idx[q + 1] = base + 1; idx[q + 2] = base + 2;
          idx[q + 3] = base + 1; idx[q + 4] = base + 3; idx[q + 5] = base + 2;
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));

      const mat = new THREE.MeshStandardMaterial({
        map: asphaltTex,
        roughness: 0.86,
        metalness: 0.06,
        color: new THREE.Color(0xc8cdd4)
      });
      roadMats.push(mat);
      scene.add(new THREE.Mesh(geo, mat));
    }

    // 3. Pit lane asphalt ribbon (1 draw call)
    {
      const pPos = new Float32Array((PIT_SEGS + 1) * 2 * 3);
      const pUv = new Float32Array((PIT_SEGS + 1) * 2 * 2);
      const pIdx = new Uint16Array(PIT_SEGS * 6);
      const halfPitW = 4.2;
      for (let i = 0; i <= PIT_SEGS; i++) {
        const p = pitPts[i];
        const t = pitTans[i];
        let rxv = -t.z, rzv = t.x;
        const rl = Math.hypot(rxv, rzv) || 1;
        rxv /= rl; rzv /= rl;
        const vOff = i * 2;
        pPos[vOff * 3] = p.x - rxv * halfPitW;
        pPos[vOff * 3 + 1] = p.y + 0.03;
        pPos[vOff * 3 + 2] = p.z - rzv * halfPitW;
        pPos[(vOff + 1) * 3] = p.x + rxv * (halfPitW + 1.8);
        pPos[(vOff + 1) * 3 + 1] = p.y + 0.03;
        pPos[(vOff + 1) * 3 + 2] = p.z + rzv * (halfPitW + 1.8);
        const vd = (i / PIT_SEGS) * (pitTotalLen / 12);
        pUv[vOff * 2] = 0; pUv[vOff * 2 + 1] = vd;
        pUv[(vOff + 1) * 2] = 1; pUv[(vOff + 1) * 2 + 1] = vd;
        if (i < PIT_SEGS) {
          const b = i * 2, q = i * 6;
          pIdx[q] = b; pIdx[q + 1] = b + 1; pIdx[q + 2] = b + 2;
          pIdx[q + 3] = b + 1; pIdx[q + 4] = b + 3; pIdx[q + 5] = b + 2;
        }
      }
      const pitGeo = new THREE.BufferGeometry();
      pitGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pitGeo.setAttribute('uv', new THREE.BufferAttribute(pUv, 2));
      pitGeo.setIndex(new THREE.BufferAttribute(pIdx, 1));
      pitGeo.computeVertexNormals();
      const pitMat = new THREE.MeshStandardMaterial({
        map: asphaltTex,
        roughness: 0.84,
        metalness: 0.08,
        color: new THREE.Color(0x9ea5b0)
      });
      roadMats.push(pitMat);
      scene.add(new THREE.Mesh(pitGeo, pitMat));
    }

    // 4. Classic Spa red/yellow kerbs on corners (1 merged draw call)
    {
      const kerbGeos = [];
      const kerbW = 1.65;
      for (const c of (track.corners || [])) {
        const iFrom = Math.floor((c.from / L) * N) % N;
        const iTo = Math.ceil((c.to / L) * N) % N;
        const segs = ((iTo - iFrom + N) % N) + 1;
        if (segs < 2 || segs > 120) continue;
        const isRight = c.direction === 'right';
        const pos = new Float32Array(segs * 2 * 3);
        const uv = new Float32Array(segs * 2 * 2);
        const idx = [];
        for (let k = 0; k < segs; k++) {
          const i = (iFrom + k) % N;
          const ex = isRight ? rx[i] : lx[i];
          const ey = (isRight ? ry[i] : ly[i]) + 0.09;
          const ez = isRight ? rz[i] : lz[i];
          const sign = isRight ? 1 : -1;
          const ox = ex + rtx[i] * sign * kerbW;
          const oy = ey + rty[i] * sign * kerbW;
          const oz = ez + rtz[i] * sign * kerbW;

          const b = k * 2;
          if (isRight) {
            pos[b * 3] = ex; pos[b * 3 + 1] = ey; pos[b * 3 + 2] = ez;
            pos[(b + 1) * 3] = ox; pos[(b + 1) * 3 + 1] = oy; pos[(b + 1) * 3 + 2] = oz;
          } else {
            pos[b * 3] = ox; pos[b * 3 + 1] = oy; pos[b * 3 + 2] = oz;
            pos[(b + 1) * 3] = ex; pos[(b + 1) * 3 + 1] = ey; pos[(b + 1) * 3 + 2] = ez;
          }
          uv[b * 2] = 0; uv[b * 2 + 1] = k * 1.1;
          uv[(b + 1) * 2] = 1; uv[(b + 1) * 2 + 1] = k * 1.1;
          if (k < segs - 1) {
            idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        kerbGeos.push(g);
      }
      if (kerbGeos.length) {
        const mergedKerbs = THREE.mergeGeometries(kerbGeos, false);
        kerbGeos.forEach(g => g.dispose());
        const kerbMat = new THREE.MeshLambertMaterial({ map: makeKerbTexture() });
        scene.add(new THREE.Mesh(mergedKerbs, kerbMat));
      }
    }

    // 5. Start/Finish line, Gantry, Pit Wall & Pit Building (3 draw calls total)
    const nightEmissiveMats = [];
    {
      // Checkered start/finish strip at m = 0
      const sf = sampleTrack(0, {});
      const sfW = sf.wLeft + sf.wRight;
      const sfGeo = new THREE.PlaneGeometry(sfW, 3.0);
      sfGeo.rotateX(-Math.PI / 2);
      const sfMesh = new THREE.Mesh(sfGeo, new THREE.MeshLambertMaterial({ map: makeCheckerTexture() }));
      const sfYaw = Math.atan2(sf.tx, sf.tz);
      sfMesh.position.set(
        (lx[0] + rx[0]) * 0.5,
        (ly[0] + ry[0]) * 0.5 + 0.11,
        (lz[0] + rz[0]) * 0.5
      );
      sfMesh.rotation.y = sfYaw;
      scene.add(sfMesh);

      // Gantry + Pit building structural parts (merged)
      const structParts = [];
      const glowParts = [];
      const m4 = new THREE.Matrix4();
      const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), sfYaw);
      const pCenter = new THREE.Vector3(
        (lx[0] + rx[0]) * 0.5,
        (ly[0] + ry[0]) * 0.5,
        (lz[0] + rz[0]) * 0.5
      );

      function addBox(list, w, h, d, localX, localY, localZ, basePos, quat) {
        const g = new THREE.BoxGeometry(w, h, d);
        const p = new THREE.Vector3(localX, localY, localZ).applyQuaternion(quat).add(basePos);
        m4.compose(p, quat, new THREE.Vector3(1, 1, 1));
        g.applyMatrix4(m4);
        list.push(g);
      }

      // Start/finish gantry spanning track
      const span = sfW + 4.5;
      addBox(structParts, 0.9, 9.5, 1.2, -span * 0.5, 4.75, 0, pCenter, qYaw);
      addBox(structParts, 0.9, 9.5, 1.2, span * 0.5, 4.75, 0, pCenter, qYaw);
      addBox(structParts, span + 1.2, 2.0, 1.4, 0, 8.8, 0, pCenter, qYaw);
      // Gantry light strip
      addBox(glowParts, span - 2.0, 0.45, 1.55, 0, 8.2, 0, pCenter, qYaw);

      // Pit building along right side of pit straight (from m = 6780 to m = 60)
      const pitBldMid = sampleTrack(6910, {});
      const pbYaw = Math.atan2(pitBldMid.tx, pitBldMid.tz);
      const pbQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), pbYaw);
      const pbBase = new THREE.Vector3(
        pitBldMid.px + pitBldMid.rx * 29,
        pitBldMid.py,
        pitBldMid.pz + pitBldMid.rz * 29
      );
      // Main endurance pit complex (180m long)
      addBox(structParts, 14, 10.5, 185, 0, 5.25, 0, pbBase, pbQuat);
      // Overhang roof facing pit lane (+X is left = toward pit lane & track)
      addBox(structParts, 4.5, 0.8, 185, 8.5, 4.4, 0, pbBase, pbQuat);
      // Pit wall separating track & pit lane
      addBox(structParts, 0.7, 1.25, 220, 21.5, 0.65, 10, pbBase, pbQuat);
      // Garage bay warm light strip facing pit lane
      addBox(glowParts, 0.4, 2.2, 178, 7.1, 2.1, 0, pbBase, pbQuat);
      // Upper race-control windows glow facing pit lane
      addBox(glowParts, 0.4, 1.6, 160, 7.1, 7.6, 0, pbBase, pbQuat);

      const structGeo = THREE.mergeGeometries(structParts, false);
      structParts.forEach(g => g.dispose());
      scene.add(new THREE.Mesh(structGeo, new THREE.MeshLambertMaterial({ color: 0x262c36 })));

      const glowGeo = THREE.mergeGeometries(glowParts, false);
      glowParts.forEach(g => g.dispose());
      const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe6b8) });
      nightEmissiveMats.push(glowMat);
      scene.add(new THREE.Mesh(glowGeo, glowMat));
    }

    // 6. Ardennes Conifer Forest (1 InstancedMesh draw call, ~650 trees)
    let forestMesh = null;
    {
      function makeTreeGeo() {
        const parts = [];
        const c1 = new THREE.ConeGeometry(4.2, 11, 5);
        c1.translate(0, 7.5, 0);
        const c2 = new THREE.ConeGeometry(3.0, 8.5, 5);
        c2.translate(0, 12.5, 0);
        const trunk = new THREE.CylinderGeometry(0.6, 0.8, 3.2, 5);
        trunk.translate(0, 1.6, 0);

        function paint(geo, hex) {
          const n = geo.attributes.position.count;
          const col = new Float32Array(n * 3);
          const c = new THREE.Color(hex);
          for (let i = 0; i < n; i++) {
            col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
          }
          geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
          return geo.index ? geo.toNonIndexed() : geo;
        }
        parts.push(paint(c1, 0x1d3b24), paint(c2, 0x264d2d), paint(trunk, 0x463222));
        const merged = THREE.mergeGeometries(parts, false);
        parts.forEach(g => g.dispose());
        return merged;
      }

      const treePos = [];
      let seed = 424242;
      const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

      // Sample candidate positions around the track corridor
      for (let i = 0; i < N; i += 2) {
        if (treePos.length >= 680) break;
        for (const side of [-1, 1]) {
          if (rand() > 0.42) continue;
          const dist = 36 + rand() * 140;
          const tx = cx[i] + rtx[i] * side * dist + (rand() - 0.5) * 18;
          const tz = cz[i] + rtz[i] * side * dist + (rand() - 0.5) * 18;

          // Check bounds inside terrain
          const gi = Math.round((tx - ground.x0) / gStep);
          const gj = Math.round((-tz - ground.y0) / gStep);
          if (gi < 2 || gi >= nx - 2 || gj < 2 || gj >= ny - 2) continue;

          // Ensure well clear of any road/pit segment
          const near = nearestRoadInfo(tx, tz);
          if (near.dist < 32) continue;

          const ty = ground.heights[gj * nx + gi] - baseH - 0.4;
          const sc = 0.72 + rand() * 0.75;
          const rot = rand() * Math.PI * 2;
          treePos.push(tx, ty, tz, sc, rot);
        }
      }

      const treeCount = treePos.length / 5;
      const treeGeo = makeTreeGeo();
      const treeMat = new THREE.MeshLambertMaterial({ vertexColors: true });
      forestMesh = new THREE.InstancedMesh(treeGeo, treeMat, treeCount);
      const dummy = new THREE.Object3D();
      for (let k = 0; k < treeCount; k++) {
        dummy.position.set(treePos[k * 5], treePos[k * 5 + 1], treePos[k * 5 + 2]);
        const s = treePos[k * 5 + 3];
        dummy.scale.set(s, s * (0.9 + (k % 5) * 0.06), s);
        dummy.rotation.set(0, treePos[k * 5 + 4], 0);
        dummy.updateMatrix();
        forestMesh.setMatrixAt(k, dummy.matrix);
      }
      forestMesh.instanceMatrix.needsUpdate = true;
      forestMesh.frustumCulled = false;
      scene.add(forestMesh);
    }

    // 7. Sky Dome (1 draw call) + Sun/Moon & Fog
    const skyUniforms = {
      uTopColor: { value: new THREE.Color(0x3a6ea5) },
      uHorizonColor: { value: new THREE.Color(0xaec6df) },
      uSunDir: { value: new THREE.Vector3(0.4, 0.5, 0.5).normalize() },
      uSunColor: { value: new THREE.Color(0xfff1d6) },
      uSunGlow: { value: 0.35 }
    };
    const skyMat = new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uSunGlow;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y * 1.45, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.58));
          float sunAmt = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 24.0) * uSunGlow;
          col += uSunColor * pow(sunAmt, 4.0) * uSunGlow * 0.22;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(4200, 20, 12), skyMat);
    skyMesh.position.set(340, 0, 960);
    scene.add(skyMesh);

    const hemiLight = new THREE.HemisphereLight(0xcbe0ff, 0x3b4a36, 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.7);
    sunLight.position.set(600, 500, 400);
    scene.add(sunLight);

    const fog = new THREE.FogExp2(0xaec6df, 0.00024);
    scene.fog = fog;

    // Environment lighting state colors
    const cDayTop = new THREE.Color(0x2d66a8);
    const cDayHor = new THREE.Color(0xb6cfe8);
    const cDuskTop = new THREE.Color(0x1f2848);
    const cDuskHor = new THREE.Color(0xd97d4b);
    const cNightTop = new THREE.Color(0x050812);
    const cNightHor = new THREE.Color(0x0e1628);
    const cRainTop = new THREE.Color(0x3a4350);
    const cRainHor = new THREE.Color(0x697482);
    const cRainNightHor = new THREE.Color(0x111722);
    const tmpC1 = new THREE.Color();
    const tmpC2 = new THREE.Color();
    const dryAsphaltCol = new THREE.Color(0xc8cdd4);
    const wetAsphaltCol = new THREE.Color(0x525a66);

    function smoothstep(a, b, x) {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    }

    function updateEnvironment(hour, weather) {
      // Compute sun elevation from hour (dawn ~6:30, noon ~13:30, sunset ~20:30)
      const angle = ((hour - 6.5) / 14.0) * Math.PI; // 0 at 6:30, PI at 20:30
      const sunSin = Math.sin(angle);
      const isNight = hour >= 20.5 || hour <= 6.5;

      // 0 = full day, 1 = full night (dark from about 20:30 to 6:30)
      let night = 0;
      if (hour >= 19.85 && hour < 21.0) {
        night = smoothstep(19.85, 21.0, hour);
      } else if (hour >= 21.0 || hour < 5.75) {
        night = 1;
      } else if (hour >= 5.75 && hour < 7.0) {
        night = 1 - smoothstep(5.75, 7.0, hour);
      }

      // Golden hour / dusk factor peaking near 20:05 and 6:30
      const dusk = Math.max(
        1 - Math.min(1, Math.abs(hour - 20.05) / 1.0),
        1 - Math.min(1, Math.abs(hour - 6.5) / 1.0)
      );

      const maxRain = Math.max(weather.rain[0], weather.rain[1], weather.rain[2]);
      const avgWet = (weather.wet[0] + weather.wet[1] + weather.wet[2]) / 300;
      const rainFactor = Math.min(1, maxRain / 4.5);

      // Sky top & horizon colors
      tmpC1.copy(cDayTop).lerp(cDuskTop, dusk * 0.78).lerp(cNightTop, night);
      tmpC2.copy(cDayHor).lerp(cDuskHor, dusk * 0.78).lerp(cNightHor, night);

      if (rainFactor > 0.01) {
        tmpC1.lerp(night > 0.6 ? cNightTop : cRainTop, rainFactor * 0.68);
        tmpC2.lerp(night > 0.6 ? cRainNightHor : cRainHor, rainFactor * 0.72);
      }

      skyUniforms.uTopColor.value.copy(tmpC1);
      skyUniforms.uHorizonColor.value.copy(tmpC2);
      fog.color.copy(tmpC2);
      fog.density = 0.00016 + rainFactor * 0.00046 + night * 0.00012;

      // Sun direction & intensity
      const sunAz = ((hour - 6.5) / 14.0) * Math.PI * 1.15 - 0.6;
      const sunEl = isNight ? 0.35 : Math.max(0.10, sunSin * 0.92);
      skyUniforms.uSunDir.value.set(Math.cos(sunAz), sunEl, Math.sin(sunAz)).normalize();
      skyUniforms.uSunGlow.value = (1 - night) * (1 - rainFactor * 0.85) * (0.28 + dusk * 0.52);
      skyUniforms.uSunColor.value.setHex(dusk > 0.25 ? 0xffa45b : 0xfff3d8);

      sunLight.position.copy(skyUniforms.uSunDir.value).multiplyScalar(1200);
      sunLight.position.x += 340;
      sunLight.position.z += 960;

      const daySunInt = (1.85 - rainFactor * 0.70) * (1 - night);
      const moonInt = 0.62 * night;
      sunLight.intensity = daySunInt + moonInt;
      sunLight.color.setHex(night > 0.65 ? 0x8eb4f0 : dusk > 0.25 ? 0xffb878 : 0xfff6e6);

      hemiLight.intensity = (1.12 - rainFactor * 0.18) * (1 - night * 0.50);
      hemiLight.color.setHex(night > 0.65 ? 0x4566a3 : rainFactor > 0.4 ? 0xaab6c4 : 0xd4e7ff);
      hemiLight.groundColor.setHex(night > 0.65 ? 0x1a2438 : 0x45543f);

      // Night pit building & gantry glow
      const glowLevel = 0.35 + night * 0.65 + rainFactor * 0.2;
      for (const m of nightEmissiveMats) {
        m.color.setRGB(
          Math.min(1, 0.98 * glowLevel),
          Math.min(1, 0.86 * glowLevel),
          Math.min(1, 0.64 * glowLevel)
        );
      }

      // Per-sector wet asphalt appearance (slightly lifted at night so track silhouette stays readable)
      const nightLift = night * 0.14;
      for (let s = 0; s < 3; s++) {
        const w = Math.min(1, (weather.wet[s] || 0) / 85);
        const mat = roadMats[s];
        mat.roughness = 0.86 - w * 0.70;
        mat.metalness = 0.06 + w * 0.36;
        mat.color.copy(dryAsphaltCol).lerp(wetAsphaltCol, w * 0.68);
        if (nightLift > 0.01) mat.color.offsetHSL(0, 0, nightLift);
      }
      // Pit lane uses sector 1/3 average wetness
      const pitWet = Math.min(1, ((weather.wet[0] + weather.wet[2]) * 0.5) / 85);
      roadMats[3].roughness = 0.84 - pitWet * 0.68;
      roadMats[3].metalness = 0.08 + pitWet * 0.34;

      world.nightFactor = night;
      world.rainFactor = rainFactor;
      world.avgWet = avgWet;
    }

    // Circuit center for overview camera
    const center = new THREE.Vector3(340, 48, 960);

    const world = {
      baseH,
      N,
      L,
      center,
      sectorEnds,
      nightFactor: 0,
      rainFactor: 0,
      avgWet: 0,
      sampleTrack,
      samplePit,
      updateEnvironment,
      setForestVisible(v) { if (forestMesh) forestMesh.visible = v; },
      onAssetReady: null
    };
    return world;
  }

  window.PitWorld = { createWorld };
})();
