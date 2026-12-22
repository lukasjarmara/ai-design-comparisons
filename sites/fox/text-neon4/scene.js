/* FOX.CZ — Real-time Three.js Hardware & 5-Chapter Scroll Film
 * Standalone classic script (no ES modules, 100% file:// compatible).
 */
(function () {
  'use strict';

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    var t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function damp(current, target, lambda, dt) {
    return lerp(current, target, 1 - Math.exp(-lambda * dt));
  }

  /* --------------------------------------------------------------------------
   * Procedural Studio Environment (no HDR fetch, works offline on file://)
   * ----------------------------------------------------------------------- */
  function createStudioEnvMap(renderer) {
    var pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x16181c);

    // Overhead softbox
    var topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    topLight.position.set(0, 9, 2);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    // Left key strip (warm)
    var leftStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 14),
      new THREE.MeshBasicMaterial({ color: 0xfff3e6, side: THREE.DoubleSide })
    );
    leftStrip.position.set(-10, 3, 4);
    leftStrip.lookAt(0, 0, 0);
    envScene.add(leftStrip);

    // Right rim strip (cool crisp)
    var rightStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 14),
      new THREE.MeshBasicMaterial({ color: 0xdbe9ff, side: THREE.DoubleSide })
    );
    rightStrip.position.set(11, 2, -3);
    rightStrip.lookAt(0, 0, 0);
    envScene.add(rightStrip);

    // Front subtle bounce
    var frontFill = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 6),
      new THREE.MeshBasicMaterial({ color: 0x6a7078, side: THREE.DoubleSide })
    );
    frontFill.position.set(0, -5, 10);
    frontFill.lookAt(0, 0, 0);
    envScene.add(frontFill);

    var rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  /* --------------------------------------------------------------------------
   * Procedural Textures (PETG Carbon, Engraved Plate, Tbox, Contact Shadow)
   * ----------------------------------------------------------------------- */
  function createPetgTextures() {
    var size = 512;
    var bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    var bctx = bumpCanvas.getContext('2d');

    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    // Subtle FDM layer lines + PETG Carbon matte fleck grain
    var imgData = bctx.getImageData(0, 0, size, size);
    var d = imgData.data;
    var seed = 1337;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    for (var y = 0; y < size; y++) {
      var layerWave = Math.sin(y * 0.85) * 7;
      for (var x = 0; x < size; x++) {
        var idx = (y * size + x) * 4;
        var grain = (rand() - 0.5) * 34;
        var fleck = rand() > 0.965 ? 36 : 0;
        var v = clamp(128 + layerWave + grain + fleck, 0, 255);
        d[idx] = d[idx + 1] = d[idx + 2] = v;
        d[idx + 3] = 255;
      }
    }
    bctx.putImageData(imgData, 0, 0);

    var bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(3.5, 3.5);

    return { bumpMap: bumpTex };
  }

  function createEngravedPlateTextures() {
    var size = 1024;
    var colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    var cctx = colorCanvas.getContext('2d');

    var metalCanvas = document.createElement('canvas');
    metalCanvas.width = size;
    metalCanvas.height = size;
    var mctx = metalCanvas.getContext('2d');

    var bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    var bctx = bumpCanvas.getContext('2d');

    function drawBase() {
      // Deep black satin lacquered aluminium base
      cctx.fillStyle = '#0e1218';
      cctx.fillRect(0, 0, size, size);

      // Very fine horizontal brushed sheen
      cctx.strokeStyle = 'rgba(255,255,255,0.018)';
      cctx.lineWidth = 1;
      for (var y = 0; y < size; y += 3) {
        cctx.beginPath();
        cctx.moveTo(0, y);
        cctx.lineTo(size, y);
        cctx.stroke();
      }

      // Metalness: 0.38 for black lacquer
      mctx.fillStyle = '#606060';
      mctx.fillRect(0, 0, size, size);

      // Bump: flat high surface (engraving will be recessed darker)
      bctx.fillStyle = '#d8d8d8';
      bctx.fillRect(0, 0, size, size);
    }

    function drawFoxLabel(ctx, color) {
      ctx.save();
      ctx.fillStyle = color;
      ctx.font = '800 41px "Anybody", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // Matches the license plate rectangle inside the VW ID. Buzz silhouette
      ctx.fillText('FOX.CZ', size * 0.5, size * 0.676);
      ctx.restore();
    }

    drawBase();

    var colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.encoding = THREE.sRGBEncoding;
    colorTex.anisotropy = 8;

    var metalTex = new THREE.CanvasTexture(metalCanvas);
    metalTex.anisotropy = 8;

    var bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.anisotropy = 8;

    // Composite the official VW ID. Buzz line art from inline data URI
    if (window.FOX_ENGRAVE_DATA_URI) {
      var img = new Image();
      img.onload = function () {
        var pad = size * 0.085;
        var drawW = size - pad * 2;
        var aspect = img.naturalHeight / img.naturalWidth;
        var drawH = drawW * aspect;
        var drawY = (size - drawH) * 0.52;

        // Create clean mask from white pixels of source engraving
        var maskCanvas = document.createElement('canvas');
        maskCanvas.width = size;
        maskCanvas.height = size;
        var kctx = maskCanvas.getContext('2d');
        kctx.fillStyle = '#000000';
        kctx.fillRect(0, 0, size, size);
        kctx.drawImage(img, pad, drawY, drawW, drawH);

        var src = kctx.getImageData(0, 0, size, size);
        var cd = cctx.getImageData(0, 0, size, size);
        var md = mctx.getImageData(0, 0, size, size);
        var bd = bctx.getImageData(0, 0, size, size);

        for (var i = 0; i < src.data.length; i += 4) {
          var lum = src.data[i] / 255; // white engraving lines = 1
          if (lum > 0.12) {
            var k = clamp((lum - 0.12) / 0.72, 0, 1);
            // Bright CNC-milled raw aluminium silver
            cd.data[i] = Math.round(lerp(cd.data[i], 230, k));
            cd.data[i + 1] = Math.round(lerp(cd.data[i + 1], 234, k));
            cd.data[i + 2] = Math.round(lerp(cd.data[i + 2], 240, k));
            // Full metalness on milled lines
            var mv = Math.round(lerp(md.data[i], 250, k));
            md.data[i] = md.data[i + 1] = md.data[i + 2] = mv;
            // Recessed groove in bump map
            var bv = Math.round(lerp(bd.data[i], 45, k));
            bd.data[i] = bd.data[i + 1] = bd.data[i + 2] = bv;
          }
        }

        cctx.putImageData(cd, 0, 0);
        mctx.putImageData(md, 0, 0);
        bctx.putImageData(bd, 0, 0);

        // Draw crisp CNC FOX.CZ inside the license plate rectangle
        var plateY = drawY + drawH * 0.733;
        cctx.save();
        cctx.fillStyle = '#e6eaf0';
        cctx.font = '800 40px "Anybody", "Arial Black", sans-serif';
        cctx.textAlign = 'center';
        cctx.textBaseline = 'middle';
        cctx.fillText('FOX.CZ', size * 0.5, plateY);
        cctx.restore();

        mctx.save();
        mctx.fillStyle = '#fafafa';
        mctx.font = '800 40px "Anybody", "Arial Black", sans-serif';
        mctx.textAlign = 'center';
        mctx.textBaseline = 'middle';
        mctx.fillText('FOX.CZ', size * 0.5, plateY);
        mctx.restore();

        bctx.save();
        bctx.fillStyle = '#2e2e2e';
        bctx.font = '800 40px "Anybody", "Arial Black", sans-serif';
        bctx.textAlign = 'center';
        bctx.textBaseline = 'middle';
        bctx.fillText('FOX.CZ', size * 0.5, plateY);
        bctx.restore();

        colorTex.needsUpdate = true;
        metalTex.needsUpdate = true;
        bumpTex.needsUpdate = true;
      };
      img.src = window.FOX_ENGRAVE_DATA_URI;
    } else {
      drawFoxLabel(cctx, '#e6eaf0');
    }

    return { map: colorTex, metalnessMap: metalTex, bumpMap: bumpTex };
  }

  function createTboxTopTexture() {
    var size = 512;
    var canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    var ctx = canvas.getContext('2d');

    ctx.fillStyle = '#181a1e';
    ctx.fillRect(0, 0, size, size);

    // Fine cross-hatched diamond pattern matching 12-carlinkitTbox.webp
    ctx.strokeStyle = 'rgba(255,255,255,0.065)';
    ctx.lineWidth = 1.6;
    var step = 22;
    for (var i = -size; i < size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + size, 0);
      ctx.stroke();
    }

    // Central glossy-matte disc
    var cx = size / 2;
    var cy = size / 2;
    var r = size * 0.255;

    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.fillStyle = '#6f7782';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#252930';
    ctx.fill();

    // CarlinKit wordmark
    ctx.fillStyle = '#f2f4f7';
    ctx.font = 'italic 800 32px "Mona Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CarlinKit', cx, cy);

    var tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createContactShadowTexture() {
    var size = 256;
    var canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    var ctx = canvas.getContext('2d');
    var grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(15, 12, 10, 0.36)');
    grad.addColorStop(0.55, 'rgba(15, 12, 10, 0.14)');
    grad.addColorStop(1, 'rgba(15, 12, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }

  /* --------------------------------------------------------------------------
   * Geometry Helpers
   * ----------------------------------------------------------------------- */
  function roundedRectShape(w, h, r) {
    var s = new THREE.Shape();
    var hw = w / 2;
    var hh = h / 2;
    s.moveTo(-hw + r, -hh);
    s.lineTo(hw - r, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + r);
    s.lineTo(hw, hh - r);
    s.quadraticCurveTo(hw, hh, hw - r, hh);
    s.lineTo(-hw + r, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - r);
    s.lineTo(-hw, -hh + r);
    s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    return s;
  }

  /* --------------------------------------------------------------------------
   * Build the 3-Part Hardware Assembly
   * ----------------------------------------------------------------------- */
  function buildHardwareAssembly() {
    var root = new THREE.Group();
    var petgTex = createPetgTextures();
    var plateTex = createEngravedPlateTextures();
    var tboxTex = createTboxTopTexture();

    // Shared materials — deep matte black PETG Carbon with crisp specular edge highlights
    var petgMat = new THREE.MeshStandardMaterial({
      color: 0x0b0c0f,
      roughness: 0.78,
      metalness: 0.08,
      bumpMap: petgTex.bumpMap,
      bumpScale: 0.036,
      envMapIntensity: 0.48
    });

    // Cutaway rail material (becomes translucent in Chapter 4)
    var petgCutMat = petgMat.clone();
    petgCutMat.transparent = true;
    petgCutMat.opacity = 1;

    // 1. PETG CARBON HOLDER
    var holderGroup = new THREE.Group();
    holderGroup.name = 'holder';

    // 1a. Floor plate with circular opening (matching 7-box.webp & 9-product.webp)
    var floorW = 9.4;
    var floorD = 8.4;
    var floorShape = roundedRectShape(floorW, floorD, 0.28);
    var floorHole = new THREE.Path();
    floorHole.absarc(0, 0.35, 1.92, 0, Math.PI * 2, true);
    floorShape.holes.push(floorHole);

    var floorGeo = new THREE.ExtrudeGeometry(floorShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 36
    });
    floorGeo.rotateX(Math.PI / 2);
    var floorMesh = new THREE.Mesh(floorGeo, petgMat);
    floorMesh.position.set(0, -0.78, 0.15);
    holderGroup.add(floorMesh);

    // 1b. Left and Right Tapered C-Channel Rails with Closed Ends
    function buildRail(side, mat) {
      // side: -1 left, +1 right
      var railGroup = new THREE.Group();
      var railLen = 7.9;

      // Outer wall
      var outerWallGeo = new THREE.BoxGeometry(0.56, 1.88, railLen);
      var outerWall = new THREE.Mesh(outerWallGeo, mat);
      outerWall.position.set(side * 4.44, 0.06, 0.4);
      railGroup.add(outerWall);

      // Top retaining lip overhanging inward
      var topLipGeo = new THREE.BoxGeometry(0.96, 0.26, railLen);
      var topLip = new THREE.Mesh(topLipGeo, mat);
      topLip.position.set(side * 4.24, 0.94, 0.4);
      railGroup.add(topLip);

      // Tapered inner guide rib (holds Tbox snugly)
      var innerRibGeo = new THREE.BoxGeometry(0.24, 1.12, railLen - 0.5);
      var innerRib = new THREE.Mesh(innerRibGeo, mat);
      innerRib.position.set(side * 4.14, 0.05, 0.35);
      railGroup.add(innerRib);

      // Closed rear end-cap on the C-channel rail
      var capGeo = new THREE.BoxGeometry(0.96, 1.94, 0.32);
      var cap = new THREE.Mesh(capGeo, mat);
      cap.position.set(side * 4.24, 0.08, 4.26);
      railGroup.add(cap);

      // Subtle bevelled outer top chamfer strip
      var chamferGeo = new THREE.BoxGeometry(0.22, 0.18, railLen + 0.06);
      var chamfer = new THREE.Mesh(chamferGeo, mat);
      chamfer.position.set(side * 4.66, 0.96, 0.4);
      chamfer.rotation.z = side * -0.45;
      railGroup.add(chamfer);

      return railGroup;
    }

    var leftRail = buildRail(-1, petgMat);
    var rightRail = buildRail(1, petgCutMat);
    holderGroup.add(leftRail);
    holderGroup.add(rightRail);

    // 1c. Top Collar / Bridge with Finger Cut-out & Two Keyhole Cable Grooves
    // Built in 2D (x: -4.72..+4.72, y: 0..2.0 where y=0 is front, y=2.0 is rear edge)
    var cw = 4.72;
    var cd = 1.92;
    var collar = new THREE.Shape();
    collar.moveTo(-cw, 0);
    collar.lineTo(cw, 0);
    collar.lineTo(cw, cd);

    // Right keyhole cable groove (at x = +3.08, entering from y = cd)
    var kx = 3.08;
    collar.lineTo(kx + 0.11, cd);
    collar.lineTo(kx + 0.11, cd - 0.34);
    collar.absarc(kx, cd - 0.52, 0.23, 0.65, Math.PI * 2 - 0.65, true);
    collar.lineTo(kx - 0.11, cd - 0.34);
    collar.lineTo(kx - 0.11, cd);

    // Central semi-circular finger cut-out notch (radius 1.08)
    collar.lineTo(1.08, cd);
    collar.absarc(0, cd, 1.08, 0, Math.PI, true);

    // Left keyhole cable groove (at x = -3.08)
    collar.lineTo(-kx + 0.11, cd);
    collar.lineTo(-kx + 0.11, cd - 0.34);
    collar.absarc(-kx, cd - 0.52, 0.23, 0.65, Math.PI * 2 - 0.65, true);
    collar.lineTo(-kx - 0.11, cd - 0.34);
    collar.lineTo(-kx - 0.11, cd);

    collar.lineTo(-cw, cd);
    collar.closePath();

    var collarGeo = new THREE.ExtrudeGeometry(collar, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 28
    });
    collarGeo.rotateX(Math.PI / 2);
    var collarMesh = new THREE.Mesh(collarGeo, petgMat);
    collarMesh.position.set(0, 1.07, -3.98);
    holderGroup.add(collarMesh);

    // 1d. Sloping 45-Degree Front Vent Face with ~75 Real Diamond Vent Openings
    var faceW = 9.52;
    var faceH = 3.08;
    var faceShape = new THREE.Shape();
    var fhw = faceW / 2;
    var fhh = faceH / 2;
    var fr = 0.42;
    faceShape.moveTo(-fhw + fr, -fhh);
    faceShape.lineTo(fhw - fr, -fhh);
    faceShape.quadraticCurveTo(fhw, -fhh, fhw, -fhh + fr);
    faceShape.lineTo(fhw, fhh);
    faceShape.lineTo(-fhw, fhh);
    faceShape.lineTo(-fhw, -fhh + fr);
    faceShape.quadraticCurveTo(-fhw, -fhh, -fhw + fr, -fhh);

    // Punch ~75 staggered diamond (rhombus) openings
    var rows = 6;
    var cols = 13;
    var pitchX = 0.65;
    var pitchY = 0.42;
    var dHalfW = 0.215;
    var dHalfH = 0.145;
    var ventCount = 0;

    for (var r = 0; r < rows; r++) {
      var stagger = (r % 2) * (pitchX * 0.5);
      var rowCols = r % 2 === 0 ? cols : cols - 1;
      for (var c = 0; c < rowCols; c++) {
        var cx = (c - (rowCols - 1) / 2) * pitchX;
        var cy = (r - (rows - 1) / 2) * pitchY + 0.02;
        // Skip extreme bottom corners so rounded border remains intact
        if (r === 0 && Math.abs(cx) > 3.75) continue;
        if (Math.abs(cx) > fhw - 0.52) continue;

        var hole = new THREE.Path();
        hole.moveTo(cx, cy + dHalfH);
        hole.lineTo(cx + dHalfW, cy);
        hole.lineTo(cx, cy - dHalfH);
        hole.lineTo(cx - dHalfW, cy);
        hole.closePath();
        faceShape.holes.push(hole);
        ventCount++;
      }
    }

    var ventGeo = new THREE.ExtrudeGeometry(faceShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.026,
      bevelSegments: 2
    });
    ventGeo.center();
    var ventMesh = new THREE.Mesh(ventGeo, petgMat);
    // Position at front, sloping cleanly at 45 degrees from top collar down-forward
    ventMesh.position.set(0, 0.02, -5.02);
    ventMesh.rotation.x = Math.PI / 4;
    holderGroup.add(ventMesh);

    // 1e. Triangular Side Cheek Gussets closing the 45° front overhang
    var cheekShape = new THREE.Shape();
    cheekShape.moveTo(0, 0);        // top-front edge
    cheekShape.lineTo(2.15, 0);     // top-back (meets rail)
    cheekShape.lineTo(2.15, -1.96); // bottom-back (meets floor)
    cheekShape.lineTo(0.08, -1.96); // bottom-front (meets vent lip)
    cheekShape.closePath();

    var cheekGeo = new THREE.ExtrudeGeometry(cheekShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1
    });

    var leftCheek = new THREE.Mesh(cheekGeo, petgMat);
    leftCheek.rotation.y = -Math.PI / 2;
    leftCheek.position.set(-4.32, 0.98, -3.96);
    holderGroup.add(leftCheek);

    var rightCheek = new THREE.Mesh(cheekGeo, petgCutMat);
    rightCheek.rotation.y = -Math.PI / 2;
    rightCheek.position.set(4.74, 0.98, -3.96);
    holderGroup.add(rightCheek);

    // Inner front pocket backing wall (subtle shadow depth behind vents)
    var frontFloorBridge = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.24, 1.95),
      petgMat
    );
    frontFloorBridge.position.set(0, -0.88, -4.75);
    holderGroup.add(frontFloorBridge);

    root.add(holderGroup);

    // 2. CARLINKIT TBOX (rounded square body, Not Included)
    var tboxGroup = new THREE.Group();
    tboxGroup.name = 'tbox';

    var tboxShape = roundedRectShape(7.72, 7.72, 1.15);
    var tboxGeo = new THREE.ExtrudeGeometry(tboxShape, {
      depth: 1.06,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.14,
      bevelSegments: 4,
      curveSegments: 24
    });
    tboxGeo.rotateX(Math.PI / 2);
    tboxGeo.center();

    var tboxMat = new THREE.MeshStandardMaterial({
      color: 0x0e1014,
      roughness: 0.58,
      metalness: 0.12,
      emissive: new THREE.Color(0xff4208),
      emissiveIntensity: 0,
      envMapIntensity: 0.55
    });
    var tboxMesh = new THREE.Mesh(tboxGeo, tboxMat);
    tboxGroup.add(tboxMesh);

    // Top patterned cap plane
    var tboxTopShape = roundedRectShape(7.42, 7.42, 1.05);
    var tboxTopGeo = new THREE.ShapeGeometry(tboxTopShape, 20);
    // Normalize UVs to 0..1
    var posAttr = tboxTopGeo.attributes.position;
    var uvArr = new Float32Array(posAttr.count * 2);
    for (var vi = 0; vi < posAttr.count; vi++) {
      uvArr[vi * 2] = (posAttr.getX(vi) + 3.71) / 7.42;
      uvArr[vi * 2 + 1] = (posAttr.getY(vi) + 3.71) / 7.42;
    }
    tboxTopGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    tboxTopGeo.rotateX(-Math.PI / 2);

    var tboxTopMat = new THREE.MeshStandardMaterial({
      map: tboxTex,
      roughness: 0.44,
      metalness: 0.22,
      emissive: new THREE.Color(0xff4a0a),
      emissiveIntensity: 0
    });
    var tboxTopMesh = new THREE.Mesh(tboxTopGeo, tboxTopMat);
    tboxTopMesh.position.y = 0.675;
    tboxGroup.add(tboxTopMesh);

    // Front USB-C port detail on the Tbox
    var usbcRecess = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.34, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x050608, roughness: 0.4, metalness: 0.8 })
    );
    usbcRecess.position.set(0, 0, -3.96);
    tboxGroup.add(usbcRecess);

    var usbcRim = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.22, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x9aa2ad, roughness: 0.3, metalness: 0.9 })
    );
    usbcRim.position.set(0, 0, -3.96);
    tboxGroup.add(usbcRim);

    tboxGroup.position.set(0, -0.02, 0.25);
    root.add(tboxGroup);

    // 3. BLACK LACQUERED ALUMINIUM COOLING PLATE (with CNC VW ID. Buzz & FOX.CZ)
    var plateGroup = new THREE.Group();
    plateGroup.name = 'plate';

    var plateRimMat = new THREE.MeshStandardMaterial({
      color: 0xd0d6de,
      roughness: 0.26,
      metalness: 0.92,
      envMapIntensity: 1.4
    });

    var plateFaceMat = new THREE.MeshStandardMaterial({
      map: plateTex.map,
      metalnessMap: plateTex.metalnessMap,
      bumpMap: plateTex.bumpMap,
      bumpScale: 0.036,
      roughness: 0.24,
      metalness: 0.88,
      emissive: new THREE.Color(0xff6b1a),
      emissiveIntensity: 0,
      envMapIntensity: 1.25
    });

    var plateBackMat = new THREE.MeshStandardMaterial({
      color: 0x11151b,
      roughness: 0.32,
      metalness: 0.65,
      emissive: new THREE.Color(0xff5512),
      emissiveIntensity: 0
    });

    var plateGeo = new THREE.BoxGeometry(8.18, 0.15, 8.18);
    // BoxGeometry material order: +x, -x, +y (top), -y (bottom), +z, -z
    var plateMesh = new THREE.Mesh(plateGeo, [
      plateRimMat,
      plateRimMat,
      plateFaceMat,
      plateBackMat,
      plateRimMat,
      plateRimMat
    ]);
    plateGroup.add(plateMesh);
    plateGroup.position.set(0, 0.78, 0.32);
    root.add(plateGroup);

    // 4. THERMAL AIRFLOW RIBBONS & PARTICLES (visible only in Chapter 4)
    var thermalGroup = new THREE.Group();
    thermalGroup.visible = false;
    var airflowStreams = [];

    for (var s = 0; s < 7; s++) {
      var sx = (s - 3) * 1.05;
      var curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.72, 0.22, 1.4),
        new THREE.Vector3(sx * 0.82, 0.78, -1.2),
        new THREE.Vector3(sx * 0.92, 0.92, -3.5),
        new THREE.Vector3(sx * 0.98, 1.75, -5.2),
        new THREE.Vector3(sx * 1.05, 3.05, -6.5)
      ]);
      var tubeGeo = new THREE.TubeGeometry(curve, 28, 0.055, 8, false);
      var tubeMat = new THREE.MeshBasicMaterial({
        color: s % 2 === 0 ? 0xff7b29 : 0xffb347,
        transparent: true,
        opacity: 0
      });
      var tube = new THREE.Mesh(tubeGeo, tubeMat);
      thermalGroup.add(tube);

      // Animated rising heat droplet along each stream
      var beadGeo = new THREE.SphereGeometry(0.11, 10, 10);
      var beadMat = new THREE.MeshBasicMaterial({
        color: 0xffd27a,
        transparent: true,
        opacity: 0
      });
      var bead = new THREE.Mesh(beadGeo, beadMat);
      thermalGroup.add(bead);

      airflowStreams.push({
        curve: curve,
        tubeMat: tubeMat,
        bead: bead,
        beadMat: beadMat,
        phase: s / 7
      });
    }
    root.add(thermalGroup);

    return {
      root: root,
      holderGroup: holderGroup,
      tboxGroup: tboxGroup,
      plateGroup: plateGroup,
      thermalGroup: thermalGroup,
      airflowStreams: airflowStreams,
      materials: {
        petgCutMat: petgCutMat,
        tboxMat: tboxMat,
        tboxTopMat: tboxTopMat,
        plateFaceMat: plateFaceMat,
        plateBackMat: plateBackMat
      },
      ventCount: ventCount
    };
  }

  /* --------------------------------------------------------------------------
   * Main Scene Controller
   * ----------------------------------------------------------------------- */
  function initFoxScene(options) {
    var canvas = options.canvas;
    var onAnchorUpdate = options.onAnchorUpdate || function () {};
    var onChapterState = options.onChapterState || function () {};

    // Allow explicit fallback testing via ?fallback=1
    if (window.location.search.indexOf('fallback=1') !== -1) {
      return null;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      return null;
    }

    if (!renderer || !renderer.getContext()) {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    var scene = new THREE.Scene();
    var envMap = createStudioEnvMap(renderer);
    scene.environment = envMap;

    var camera = new THREE.PerspectiveCamera(34, 1, 0.5, 100);
    camera.position.set(0, 0, 24);

    // Studio 3-point lighting tuned for deep black PETG Carbon + satin lacquered aluminium
    var hemi = new THREE.HemisphereLight(0xeef2f7, 0x161412, 0.42);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xfffaf2, 1.38);
    keyLight.position.set(9, 13, 12);
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0xd6e6ff, 1.25);
    rimLight.position.set(-10, 7, -8);
    scene.add(rimLight);

    var warmBounce = new THREE.DirectionalLight(0xff8e52, 0.28);
    warmBounce.position.set(-6, -8, 6);
    scene.add(warmBounce);

    var hw = buildHardwareAssembly();
    scene.add(hw.root);

    // Subtle grounded contact shadow plane
    var shadowMat = new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    var shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, -3.1, 0);
    scene.add(shadowPlane);

    // State
    var width = 1;
    var height = 1;
    var isMobile = false;
    var activeHotspot = null;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // User interactive orbit offset (hero chapter)
    var userRotX = 0;
    var userRotY = 0;
    var targetUserRotX = 0;
    var targetUserRotY = 0;

    // Current animated pose values (front 45-deg diamond vent face + engraved plate clearly visible)
    var cur = {
      px: 2.35, py: 0.15, pz: 0,
      rx: 0.62, ry: 2.48, rz: -0.08,
      scale: 0.98,
      camZ: 23.8,
      plateY: 0.78, plateZ: 0.32,
      tboxY: -0.02, tboxZ: 0.25,
      holderY: 0,
      cutaway: 0,
      thermal: 0,
      shadowOp: 0.65,
      canvasOp: 1.0
    };

    // Hero macro camera/model presets (oriented around front-facing vent & collar)
    var HERO_PRESETS = {
      vents: {
        px: 1.5, py: 0.2, pz: 2.4,
        rx: 0.26, ry: 2.86, rz: 0.0,
        scale: 1.38, camZ: 18.6
      },
      grooves: {
        px: 1.4, py: 0.15, pz: 1.8,
        rx: 0.94, ry: 2.66, rz: 0.04,
        scale: 1.38, camZ: 18.4
      },
      finger: {
        px: 1.4, py: 0.1, pz: 1.8,
        rx: 1.02, ry: 3.10, rz: 0.0,
        scale: 1.42, camZ: 18.2
      },
      plate: {
        px: 1.4, py: 0.0, pz: 1.6,
        rx: 1.28, ry: -0.18, rz: -0.03,
        scale: 1.34, camZ: 18.8
      }
    };

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      isMobile = width < 820;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    // Scroll choreography state (computed from chapter DOM bounding boxes)
    var chapters = options.chapters; // [ch1, ch2, ch3, ch4, ch5]

    function chapterProgress(el) {
      if (!el) return 0;
      var rect = el.getBoundingClientRect();
      var total = rect.height;
      if (total <= 0) return 0;
      return clamp(-rect.top / total, 0, 1);
    }

    function computeTargetPose(now) {
      var p1 = chapterProgress(chapters[0]);
      var p2 = chapterProgress(chapters[1]);
      var p3 = chapterProgress(chapters[2]);
      var p4 = chapterProgress(chapters[3]);
      var p5 = chapterProgress(chapters[4]);

      // Determine continuous timeline t in [0..5]
      // Using chapter bounding rects for exact scroll alignment
      var r2 = chapters[1].getBoundingClientRect();
      var r3 = chapters[2].getBoundingClientRect();
      var r4 = chapters[3].getBoundingClientRect();
      var r5 = chapters[4].getBoundingClientRect();
      var vh = window.innerHeight || height;

      // Blend weights for transitions between adjacent chapters
      var w2 = smoothstep(vh * 0.92, vh * 0.12, r2.top);
      var w3 = smoothstep(vh * 0.92, vh * 0.12, r3.top);
      var w4 = smoothstep(vh * 0.92, vh * 0.12, r4.top);
      var w5 = smoothstep(vh * 0.92, vh * 0.12, r5.top);

      // Subtle idle float on hero only
      var floatY = (!reducedMotion && !activeHotspot && w2 < 0.1) ? Math.sin(now * 0.0014) * 0.14 : 0;

      // Default Chapter 1 (Hero): tilted 3/4 showing sloping diamond vents AND silver engraved plate
      var t = {
        px: isMobile ? 0.0 : 2.35,
        py: (isMobile ? 0.35 : 0.15) + floatY,
        pz: 0,
        rx: 0.62,
        ry: 2.48,
        rz: -0.08,
        scale: isMobile ? 0.56 : 0.98,
        camZ: isMobile ? 25.5 : 23.6,
        plateY: 0.78, plateZ: 0.32,
        tboxY: -0.02, tboxZ: 0.25,
        holderY: 0,
        cutaway: 0,
        thermal: 0,
        shadowOp: 0.62,
        canvasOp: 1.0
      };

      // Apply Hero Macro Detail Preset when active in Chapter 1
      if (activeHotspot && HERO_PRESETS[activeHotspot] && w2 < 0.25) {
        var hp = HERO_PRESETS[activeHotspot];
        t.px = isMobile ? 0 : hp.px;
        t.py = isMobile ? 0.25 : hp.py;
        t.pz = hp.pz;
        t.rx = hp.rx;
        t.ry = hp.ry;
        t.rz = hp.rz;
        t.scale = isMobile ? hp.scale * 0.54 : hp.scale;
        t.camZ = isMobile ? hp.camZ + 3.5 : hp.camZ;
        t.shadowOp = 0.25;
      }

      // Chapter 2: Exploded View ("We send two parts. You add the Tbox.")
      if (w2 > 0.001) {
        var explodeAmt = smoothstep(0.05, 0.52, p2);
        var c2 = {
          px: isMobile ? 0 : -2.15,
          py: isMobile ? 0.45 : -0.35,
          pz: 0,
          rx: 0.58,
          ry: -0.58 + p2 * 0.28,
          rz: 0,
          scale: isMobile ? 0.52 : 0.84,
          camZ: isMobile ? 28.5 : 25.5,
          plateY: 0.78 + explodeAmt * 3.15,
          plateZ: 0.32,
          tboxY: -0.02 + explodeAmt * 0.42,
          tboxZ: 0.25,
          holderY: -explodeAmt * 2.35,
          cutaway: 0,
          thermal: 0,
          shadowOp: 0.15 * (1 - explodeAmt)
        };
        t.px = lerp(t.px, c2.px, w2);
        t.py = lerp(t.py, c2.py, w2);
        t.pz = lerp(t.pz, c2.pz, w2);
        t.rx = lerp(t.rx, c2.rx, w2);
        t.ry = lerp(t.ry, c2.ry, w2);
        t.rz = lerp(t.rz, c2.rz, w2);
        t.scale = lerp(t.scale, c2.scale, w2);
        t.camZ = lerp(t.camZ, c2.camZ, w2);
        t.plateY = lerp(t.plateY, c2.plateY, w2);
        t.tboxY = lerp(t.tboxY, c2.tboxY, w2);
        t.holderY = lerp(t.holderY, c2.holderY, w2);
        t.shadowOp = lerp(t.shadowOp, c2.shadowOp, w2);
      }

      // Chapter 3: Assembly ("Slides in without tools") — Model on LEFT, text on RIGHT
      if (w3 > 0.001) {
        // Phase A (0 -> 0.4): plate lays down onto Tbox (both pulled back behind holder)
        // Phase B (0.4 -> 0.85): Tbox + plate slide together into holder along rails
        var layDown = smoothstep(0.05, 0.38, p3);
        var slideIn = smoothstep(0.38, 0.82, p3);
        var pullBack = (1 - slideIn) * 6.4;

        var c3 = {
          px: isMobile ? 0 : -3.45,
          py: isMobile ? 1.55 : -0.1,
          pz: 0,
          rx: 0.62,
          ry: 0.68 - slideIn * 0.28,
          rz: 0,
          scale: isMobile ? 0.64 : 0.90,
          camZ: isMobile ? 27.5 : 24.5,
          plateY: lerp(2.85, 0.78, layDown),
          plateZ: 0.32 + pullBack,
          tboxY: -0.02,
          tboxZ: 0.25 + pullBack,
          holderY: 0,
          cutaway: 0,
          thermal: 0,
          shadowOp: 0.35
        };
        t.px = lerp(t.px, c3.px, w3);
        t.py = lerp(t.py, c3.py, w3);
        t.pz = lerp(t.pz, c3.pz, w3);
        t.rx = lerp(t.rx, c3.rx, w3);
        t.ry = lerp(t.ry, c3.ry, w3);
        t.rz = lerp(t.rz, c3.rz, w3);
        t.scale = lerp(t.scale, c3.scale, w3);
        t.camZ = lerp(t.camZ, c3.camZ, w3);
        t.plateY = lerp(t.plateY, c3.plateY, w3);
        t.plateZ = lerp(t.plateZ, c3.plateZ, w3);
        t.tboxY = lerp(t.tboxY, c3.tboxY, w3);
        t.tboxZ = lerp(t.tboxZ, c3.tboxZ, w3);
        t.holderY = lerp(t.holderY, c3.holderY, w3);
        t.shadowOp = lerp(t.shadowOp, c3.shadowOp, w3);
      }

      // Chapter 4: Thermal Cutaway ("The heat has a way out") — Text LEFT, Cutaway RIGHT
      if (w4 > 0.001) {
        var heatRise = smoothstep(0.08, 0.42, p4);
        var c4 = {
          px: isMobile ? 0 : 3.25,
          py: isMobile ? -1.4 : -0.35,
          pz: 0,
          rx: 0.42,
          ry: -1.12 + p4 * 0.35,
          rz: 0,
          scale: isMobile ? 0.66 : 0.96,
          camZ: isMobile ? 26.5 : 23.0,
          plateY: 0.78,
          plateZ: 0.32,
          tboxY: -0.02,
          tboxZ: 0.25,
          holderY: 0,
          cutaway: heatRise,
          thermal: heatRise,
          shadowOp: 0.0
        };
        t.px = lerp(t.px, c4.px, w4);
        t.py = lerp(t.py, c4.py, w4);
        t.pz = lerp(t.pz, c4.pz, w4);
        t.rx = lerp(t.rx, c4.rx, w4);
        t.ry = lerp(t.ry, c4.ry, w4);
        t.rz = lerp(t.rz, c4.rz, w4);
        t.scale = lerp(t.scale, c4.scale, w4);
        t.camZ = lerp(t.camZ, c4.camZ, w4);
        t.plateY = lerp(t.plateY, c4.plateY, w4);
        t.plateZ = lerp(t.plateZ, c4.plateZ, w4);
        t.tboxY = lerp(t.tboxY, c4.tboxY, w4);
        t.tboxZ = lerp(t.tboxZ, c4.tboxZ, w4);
        t.holderY = lerp(t.holderY, c4.holderY, w4);
        t.cutaway = lerp(t.cutaway, c4.cutaway, w4);
        t.thermal = lerp(t.thermal, c4.thermal, w4);
        t.shadowOp = lerp(t.shadowOp, c4.shadowOp, w4);
      }

      // Chapter 5: Installed Dashboard Match & Dissolve ("Then it looks like part of the car")
      if (w5 > 0.001) {
        var dissolve = smoothstep(0.24, 0.50, p5);
        // Pose aligned with the installed vent angle in 31-ads.webp
        var c5 = {
          px: isMobile ? 0 : -1.85,
          py: isMobile ? 0.6 : -0.25,
          pz: 0,
          rx: 0.78,
          ry: 2.84,
          rz: 0.22,
          scale: isMobile ? 0.56 : 0.84,
          camZ: isMobile ? 26.0 : 23.5,
          plateY: 0.78,
          plateZ: 0.32,
          tboxY: -0.02,
          tboxZ: 0.25,
          holderY: 0,
          cutaway: 0,
          thermal: 0,
          shadowOp: 0,
          canvasOp: 1 - dissolve
        };
        t.px = lerp(t.px, c5.px, w5);
        t.py = lerp(t.py, c5.py, w5);
        t.pz = lerp(t.pz, c5.pz, w5);
        t.rx = lerp(t.rx, c5.rx, w5);
        t.ry = lerp(t.ry, c5.ry, w5);
        t.rz = lerp(t.rz, c5.rz, w5);
        t.scale = lerp(t.scale, c5.scale, w5);
        t.camZ = lerp(t.camZ, c5.camZ, w5);
        t.cutaway = lerp(t.cutaway, c5.cutaway, w5);
        t.thermal = lerp(t.thermal, c5.thermal, w5);
        t.canvasOp = lerp(1, c5.canvasOp, w5);
      }

      // Report chapter states to UI (leader lines, photo dissolve, etc.)
      onChapterState({
        w2: w2, p2: p2,
        w3: w3, p3: p3,
        w4: w4, p4: p4,
        w5: w5, p5: p5,
        dissolve: w5 > 0.01 ? smoothstep(0.24, 0.50, p5) : 0,
        explodeVis: w2 * (1 - w3) * smoothstep(0.14, 0.38, p2)
      });

      return { target: t, inHero: w2 < 0.25 };
    }

    // Project 3D world anchor to screen % for Chapter 2 leader lines
    var projVec = new THREE.Vector3();
    function projectPoint(obj, localX, localY, localZ) {
      projVec.set(localX, localY, localZ);
      obj.localToWorld(projVec);
      projVec.project(camera);
      return {
        x: (projVec.x * 0.5 + 0.5) * width,
        y: (-projVec.y * 0.5 + 0.5) * height
      };
    }

    // Render loop
    var lastTime = performance.now();
    var rafId = 0;

    function tick(now) {
      rafId = requestAnimationFrame(tick);
      var dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      var state = computeTargetPose(now);
      var t = state.target;

      // Gently decay user drag rotation when leaving Chapter 1
      if (!state.inHero) {
        targetUserRotX = damp(targetUserRotX, 0, 5, dt);
        targetUserRotY = damp(targetUserRotY, 0, 5, dt);
      }

      var speed = reducedMotion ? 22 : 7.5;
      cur.px = damp(cur.px, t.px, speed, dt);
      cur.py = damp(cur.py, t.py, speed, dt);
      cur.pz = damp(cur.pz, t.pz, speed, dt);
      cur.rx = damp(cur.rx, t.rx, speed, dt);
      cur.ry = damp(cur.ry, t.ry, speed, dt);
      cur.rz = damp(cur.rz, t.rz, speed, dt);
      cur.scale = damp(cur.scale, t.scale, speed, dt);
      cur.camZ = damp(cur.camZ, t.camZ, speed, dt);
      cur.plateY = damp(cur.plateY, t.plateY, speed, dt);
      cur.plateZ = damp(cur.plateZ, t.plateZ, speed, dt);
      cur.tboxY = damp(cur.tboxY, t.tboxY, speed, dt);
      cur.tboxZ = damp(cur.tboxZ, t.tboxZ, speed, dt);
      cur.holderY = damp(cur.holderY, t.holderY, speed, dt);
      cur.cutaway = damp(cur.cutaway, t.cutaway, speed, dt);
      cur.thermal = damp(cur.thermal, t.thermal, speed, dt);
      cur.shadowOp = damp(cur.shadowOp, t.shadowOp, speed, dt);
      cur.canvasOp = damp(cur.canvasOp, t.canvasOp, speed * 1.4, dt);

      userRotX = damp(userRotX, targetUserRotX, 10, dt);
      userRotY = damp(userRotY, targetUserRotY, 10, dt);

      camera.position.z = cur.camZ;
      hw.root.position.set(cur.px, cur.py, cur.pz);
      hw.root.rotation.set(cur.rx + userRotX, cur.ry + userRotY, cur.rz);
      hw.root.scale.setScalar(cur.scale);

      hw.plateGroup.position.set(0, cur.plateY, cur.plateZ);
      hw.tboxGroup.position.set(0, cur.tboxY, cur.tboxZ);
      hw.holderGroup.position.set(0, cur.holderY, 0);

      // Contact shadow follows hero X
      shadowPlane.position.x = cur.px;
      shadowPlane.position.y = cur.py - 2.95 * cur.scale;
      shadowPlane.scale.setScalar(cur.scale);
      shadowMat.opacity = cur.shadowOp;
      shadowPlane.visible = cur.shadowOp > 0.01;

      // Thermal cutaway & glow (Chapter 4)
      hw.materials.petgCutMat.opacity = lerp(1, 0.16, cur.cutaway);
      hw.materials.petgCutMat.depthWrite = cur.cutaway < 0.2;

      var heatPulse = reducedMotion ? 1 : (0.86 + 0.14 * Math.sin(now * 0.004));
      hw.materials.tboxMat.emissiveIntensity = cur.thermal * 0.72 * heatPulse;
      hw.materials.tboxTopMat.emissiveIntensity = cur.thermal * 0.48 * heatPulse;
      hw.materials.plateFaceMat.emissiveIntensity = cur.thermal * 0.34 * heatPulse;
      hw.materials.plateBackMat.emissiveIntensity = cur.thermal * 0.52 * heatPulse;

      hw.thermalGroup.visible = cur.thermal > 0.03;
      if (hw.thermalGroup.visible) {
        for (var i = 0; i < hw.airflowStreams.length; i++) {
          var st = hw.airflowStreams[i];
          st.tubeMat.opacity = cur.thermal * 0.44;
          st.beadMat.opacity = cur.thermal * 0.92;
          var u = reducedMotion ? 0.65 : ((now * 0.00055 + st.phase) % 1);
          st.curve.getPointAt(u, st.bead.position);
        }
      }

      canvas.style.opacity = cur.canvasOp.toFixed(3);

      // Update world matrices before projecting anchor points
      hw.root.updateMatrixWorld(true);
      onAnchorUpdate({
        plate: projectPoint(hw.plateGroup, 4.1, 0.1, 0),
        tbox: projectPoint(hw.tboxGroup, 3.85, 0.0, 0),
        holder: projectPoint(hw.holderGroup, 4.6, -0.35, -1.5),
        width: width,
        height: height
      });

      renderer.render(scene, camera);
    }

    resize();
    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(tick);

    return {
      setHotspot: function (name) {
        activeHotspot = activeHotspot === name ? null : name;
        targetUserRotX = 0;
        targetUserRotY = 0;
        return activeHotspot;
      },
      getHotspot: function () {
        return activeHotspot;
      },
      nudgeRotation: function (dx, dy) {
        targetUserRotY = clamp(targetUserRotY + dx, -1.55, 1.55);
        targetUserRotX = clamp(targetUserRotX + dy, -0.75, 0.85);
      },
      resetRotation: function () {
        targetUserRotX = 0;
        targetUserRotY = 0;
      },
      resize: resize,
      destroy: function () {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        renderer.dispose();
      }
    };
  }

  window.initFoxScene = initFoxScene;
})();
