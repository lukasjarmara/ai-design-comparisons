/* FOX.CZ Interactive 3D Hardware Stage
 * Classic global script (works offline over file:// and inside iframes, zero ES module fetches).
 * Matches the real FOX.CZ PETG Carbon holder, CNC-engraved black lacquered aluminium cooling plate,
 * and optional Carlinkit Tbox (sold separately).
 */
(function () {
  'use strict';

  function initFox3D() {
    var mount = document.getElementById('fox-3d-stage');
    var canvas = document.getElementById('fox-3d-canvas');
    var fallback = document.getElementById('fox-3d-fallback');
    var tboxBadge = document.getElementById('stage-tbox-flag');

    if (!mount || !canvas) return;

    function showFallback(reason) {
      if (fallback) fallback.hidden = false;
      if (canvas) canvas.style.display = 'none';
      mount.classList.add('is-fallback');
      if (reason && window.console && console.warn) {
        console.warn('FOX 3D fallback:', reason);
      }
    }

    if (typeof window.THREE === 'undefined') {
      showFallback('Three.js not loaded');
      return;
    }

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var THREE = window.THREE;

    // WebGL context check
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (e) {
      showFallback('WebGL unavailable');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var scene = new THREE.Scene();

    // Camera (aspect updated on resize)
    var camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.2, 120);

    // Offline procedural studio softbox environment map (zero external HDR fetches)
    function createStudioEnv() {
      var envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x0c0f14);

      function addPanel(w, h, color, intensity, x, y, z, rx, ry, rz) {
        var mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(color).multiplyScalar(intensity),
          side: THREE.DoubleSide
        });
        var mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        mesh.position.set(x, y, z);
        mesh.rotation.set(rx || 0, ry || 0, rz || 0);
        envScene.add(mesh);
      }

      // Main overhead softbox
      addPanel(16, 12, 0xffffff, 1.85, 0, 14, 2, Math.PI / 2, 0, 0);
      // Warm key side panel
      addPanel(10, 8, 0xfff3dc, 1.45, 13, 6, 8, 0, -Math.PI / 2.6, 0);
      // Cool automotive rim strip
      addPanel(14, 6, 0xa8ccff, 1.35, -13, 7, -6, 0, Math.PI / 2.4, 0);
      // Subtle Buzz-yellow horizon kiss
      addPanel(8, 2.2, 0xe8ca3a, 1.25, -8, 1.5, 12, 0, Math.PI / 5, 0);
      // Soft front fill bounce
      addPanel(12, 5, 0xd9e1ec, 0.72, 2, 3, 14, 0, Math.PI, 0);
      // Low neutral ground bounce
      addPanel(24, 24, 0x262c36, 0.65, 0, -9, 0, -Math.PI / 2, 0, 0);

      var pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      var rt = pmrem.fromScene(envScene, 0.04);
      pmrem.dispose();
      return rt.texture;
    }

    scene.environment = createStudioEnv();

    // Studio Lighting Rig
    var hemi = new THREE.HemisphereLight(0xcfe0f5, 0x161a22, 0.42);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xfff6e8, 2.2);
    keyLight.position.set(11, 18, 12);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 4;
    keyLight.shadow.camera.far = 48;
    keyLight.shadow.camera.left = -13;
    keyLight.shadow.camera.right = 13;
    keyLight.shadow.camera.top = 13;
    keyLight.shadow.camera.bottom = -13;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    keyLight.shadow.radius = 3.2;
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0x9bc4ff, 1.05);
    rimLight.position.set(-13, 9, -10);
    scene.add(rimLight);

    var accentRim = new THREE.PointLight(0xe8ca3a, 0.55, 28, 1.8);
    accentRim.position.set(-7.5, 4.5, 9.5);
    scene.add(accentRim);

    // Subtle matte studio shadow plane
    var floorGeo = new THREE.CircleGeometry(30, 64);
    var floorMat = new THREE.ShadowMaterial({ opacity: 0.48 });
    var floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.82;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle circular brushed studio plinth ring
    var plinthGeo = new THREE.RingGeometry(6.8, 6.86, 96);
    var plinthMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.09,
      side: THREE.DoubleSide
    });
    var plinthRing = new THREE.Mesh(plinthGeo, plinthMat);
    plinthRing.rotation.x = -Math.PI / 2;
    plinthRing.position.y = -0.815;
    scene.add(plinthRing);

    // Procedural PETG Carbon texture (micro carbon-filled grain + subtle 3D print layer lines)
    function createPetgMaps() {
      var size = 512;
      var cColor = document.createElement('canvas');
      cColor.width = cColor.height = size;
      var ctxC = cColor.getContext('2d');

      var cBump = document.createElement('canvas');
      cBump.width = cBump.height = size;
      var ctxB = cBump.getContext('2d');

      ctxC.fillStyle = '#24282f';
      ctxC.fillRect(0, 0, size, size);
      ctxB.fillStyle = '#808080';
      ctxB.fillRect(0, 0, size, size);

      // Subtle horizontal FDM print layer ridges
      for (var y = 0; y < size; y += 3) {
        var wave = Math.sin(y * 1.15) * 8;
        var bVal = Math.max(0, Math.min(255, Math.round(128 + wave)));
        ctxB.fillStyle = 'rgb(' + bVal + ',' + bVal + ',' + bVal + ')';
        ctxB.fillRect(0, y, size, 2);
      }

      // Deterministic pseudo-random carbon-fiber speckle grain
      var seed = 1337;
      function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
      }

      for (var i = 0; i < 18000; i++) {
        var px = rand() * size;
        var py = rand() * size;
        var lum = 28 + Math.floor(rand() * 24);
        ctxC.fillStyle = 'rgba(' + lum + ',' + (lum + 2) + ',' + (lum + 6) + ',0.35)';
        ctxC.fillRect(px, py, 2, 1.5);

        var bv = 100 + Math.floor(rand() * 64);
        ctxB.fillStyle = 'rgba(' + bv + ',' + bv + ',' + bv + ',0.28)';
        ctxB.fillRect(px, py, 1.5, 1.5);
      }

      var map = new THREE.CanvasTexture(cColor);
      map.encoding = THREE.sRGBEncoding;
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(2.2, 2.2);

      var bump = new THREE.CanvasTexture(cBump);
      bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
      bump.repeat.set(2.2, 2.2);

      return { map: map, bumpMap: bump };
    }

    var petgMaps = createPetgMaps();
    var petgMat = new THREE.MeshStandardMaterial({
      color: 0x262a31,
      map: petgMaps.map,
      bumpMap: petgMaps.bumpMap,
      bumpScale: 0.032,
      roughness: 0.68,
      metalness: 0.16,
      envMapIntensity: 0.88
    });

    // Helper: rounded rect shape centered at (0,0)
    function roundedRectShape(w, h, r) {
      var s = new THREE.Shape();
      var hw = w / 2, hh = h / 2;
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

    // Master assembly group
    var assembly = new THREE.Group();
    scene.add(assembly);

    // =========================================================================
    // 1. PETG Carbon Holder (faithful to 7-box.webp, 9-product.webp, 34-_KRZ8801.webp)
    // =========================================================================
    var holderGroup = new THREE.Group();
    assembly.add(holderGroup);

    var W = 10.6;
    var D = 10.2;
    var wallT = 0.78;
    var floorT = 0.36;
    var bodyH = 2.96;

    // 1a. Bottom floor plate with centered circular GSM/GPS cutout
    var floorShape = new THREE.Shape();
    var fw = W - 0.56;
    var fd = D - 0.25;
    floorShape.moveTo(-fw / 2, -fd / 2);
    floorShape.lineTo(fw / 2, -fd / 2);
    floorShape.lineTo(fw / 2, fd / 2);
    floorShape.lineTo(-fw / 2, fd / 2);
    floorShape.closePath();

    var gsmHole = new THREE.Path();
    gsmHole.absarc(0, -0.55, 2.08, 0, Math.PI * 2, true);
    floorShape.holes.push(gsmHole);

    var floorPlateGeo = new THREE.ExtrudeGeometry(floorShape, {
      depth: floorT,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 48
    });
    floorPlateGeo.rotateX(-Math.PI / 2);
    var floorPlate = new THREE.Mesh(floorPlateGeo, petgMat);
    floorPlate.position.set(0, 0, 0.08);
    floorPlate.castShadow = true;
    floorPlate.receiveShadow = true;
    holderGroup.add(floorPlate);

    // 1b. Left and right U-channel side walls with inward top retention lips
    function makeSideWall(side) {
      // Profile in YZ cross-section
      var prof = new THREE.Shape();
      // Outer bottom-left corner at x = 0, inward toward +x (mirrored for right side)
      var h = bodyH - floorT;
      prof.moveTo(0, 0);
      prof.lineTo(wallT + 0.12, 0);
      prof.lineTo(wallT + 0.12, 0.22);
      prof.lineTo(wallT * 0.72, 0.22);
      // Inner vertical pocket wall holding Tbox
      prof.lineTo(wallT * 0.72, h - 0.36);
      // Slight step for aluminium cooling plate shelf
      prof.lineTo(wallT + 0.56, h - 0.36);
      prof.lineTo(wallT + 0.56, h);
      // Outer top edge chamfer
      prof.lineTo(0.14, h);
      prof.lineTo(0, h - 0.16);
      prof.closePath();

      var wallLen = D - 2.0;
      var geo = new THREE.ExtrudeGeometry(prof, {
        depth: wallLen,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.035,
        bevelSegments: 2
      });

      // Orient so depth runs along Z (-D/2 to +D/2 - 2.0)
      var mesh = new THREE.Mesh(geo, petgMat);
      if (side === -1) {
        mesh.position.set(-fw / 2 - 0.08, floorT, -D / 2 + 0.08);
      } else {
        mesh.scale.x = -1;
        mesh.position.set(fw / 2 + 0.08, floorT, -D / 2 + 0.08);
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    }

    holderGroup.add(makeSideWall(-1));
    holderGroup.add(makeSideWall(1));

    // Inner rear side-channel support rails (subtle vertical ribs visible in 7-box.webp)
    var ribGeo = new THREE.BoxGeometry(0.18, 1.85, 6.2);
    var leftRib = new THREE.Mesh(ribGeo, petgMat);
    leftRib.position.set(-4.18, floorT + 1.05, -0.8);
    leftRib.castShadow = true;
    holderGroup.add(leftRib);

    var rightRib = new THREE.Mesh(ribGeo, petgMat);
    rightRib.position.set(4.18, floorT + 1.05, -0.8);
    rightRib.castShadow = true;
    holderGroup.add(rightRib);

    // 1c. Top front bridge collar with:
    //     - Semicircular finger cutout (center)
    //     - Left & right keyhole cable-routing grooves (matches 9-product.webp!)
    var collarW = W;
    var collarD = 2.48;
    var collarShape = new THREE.Shape();
    var ch = collarW / 2;
    var cb = -collarD / 2; // rear edge facing the Tbox slot (faces -Z after rotateX)
    var cf = collarD / 2;  // front edge joining diamond vent fascia

    // Build rear edge left-to-right with keyhole notches and center finger cutout
    var kx = 3.55; // keyhole X offset
    collarShape.moveTo(-ch, cb);
    collarShape.lineTo(-kx - 0.14, cb);
    // Left keyhole notch
    collarShape.lineTo(-kx - 0.14, cb + 0.34);
    collarShape.absarc(-kx, cb + 0.56, 0.25, Math.PI * 1.18, -Math.PI * 0.18, true);
    collarShape.lineTo(-kx + 0.14, cb + 0.34);
    collarShape.lineTo(-kx + 0.14, cb);
    // Edge to center finger cutout
    collarShape.lineTo(-1.42, cb);
    collarShape.absarc(0, cb, 1.42, Math.PI, 0, true);
    // Edge to right keyhole notch
    collarShape.lineTo(kx - 0.14, cb);
    collarShape.lineTo(kx - 0.14, cb + 0.34);
    collarShape.absarc(kx, cb + 0.56, 0.25, Math.PI * 1.18, -Math.PI * 0.18, true);
    collarShape.lineTo(kx + 0.14, cb + 0.34);
    collarShape.lineTo(kx + 0.14, cb);
    // Complete outer edge
    collarShape.lineTo(ch, cb);
    collarShape.lineTo(ch, cf);
    collarShape.lineTo(-ch, cf);
    collarShape.closePath();

    var collarGeo = new THREE.ExtrudeGeometry(collarShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 2,
      curveSegments: 36
    });
    collarGeo.rotateX(Math.PI / 2);
    var collar = new THREE.Mesh(collarGeo, petgMat);
    collar.position.set(0, bodyH + 0.16, D / 2 - collarD / 2 - 0.06);
    collar.castShadow = true;
    collar.receiveShadow = true;
    holderGroup.add(collar);

    // 1d. Signature Front Angled Fascia with REAL staggered diamond cooling vents (matches ID. Buzz bumper!)
    var fasciaW = W + 0.04;
    var fasciaH = 4.02;
    var fasciaShape = roundedRectShape(fasciaW, fasciaH, 0.55);

    // Punch staggered rhombus / diamond holes matching 7-box.webp & 34-_KRZ8801.webp
    var rows = 5;
    var rowStep = 0.60;
    var colStep = 0.72;
    var dw = 0.24; // diamond half-width
    var dh = 0.21; // diamond half-height
    var startY = 1.24;

    for (var r = 0; r < rows; r++) {
      var isOffset = r % 2 === 1;
      var cols = isOffset ? 11 : 12;
      var totalW = (cols - 1) * colStep;
      var yPos = startY - r * rowStep;

      for (var c = 0; c < cols; c++) {
        var xPos = -totalW / 2 + c * colStep;
        // Skip extreme bottom corners to honor rounded fascia edge
        if (r === rows - 1 && (c === 0 || c === cols - 1)) continue;

        var hole = new THREE.Path();
        hole.moveTo(xPos, yPos + dh);
        hole.lineTo(xPos + dw, yPos);
        hole.lineTo(xPos, yPos - dh);
        hole.lineTo(xPos - dw, yPos);
        hole.closePath();
        fasciaShape.holes.push(hole);
      }
    }

    var fasciaGeo = new THREE.ExtrudeGeometry(fasciaShape, {
      depth: 0.48,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.03,
      bevelSegments: 2,
      curveSegments: 20
    });
    var fascia = new THREE.Mesh(fasciaGeo, petgMat);
    // Align top of fascia with collar front edge and tilt slightly back
    fascia.position.set(0, bodyH - fasciaH / 2 + 0.14, D / 2 - 0.18);
    fascia.rotation.x = -0.14;
    fascia.castShadow = true;
    fascia.receiveShadow = true;
    holderGroup.add(fascia);

    // Side gussets tucked flush BEHIND the tilted front fascia, connecting back to side walls
    var gussetShape = new THREE.Shape();
    gussetShape.moveTo(0, 0);
    gussetShape.lineTo(1.85, 0);
    gussetShape.lineTo(1.85, bodyH - 0.14);
    gussetShape.lineTo(0.28, bodyH - 0.14);
    gussetShape.closePath();
    var gussetGeo = new THREE.ExtrudeGeometry(gussetShape, {
      depth: 0.42,
      bevelEnabled: false
    });
    // Rotate so +X of shape points into -Z (back toward the side walls)
    gussetGeo.rotateY(Math.PI / 2);

    var leftGusset = new THREE.Mesh(gussetGeo, petgMat);
    leftGusset.position.set(-W / 2 + 0.08, 0.26, D / 2 - 0.16);
    leftGusset.castShadow = true;
    holderGroup.add(leftGusset);

    var rightGusset = new THREE.Mesh(gussetGeo, petgMat);
    rightGusset.position.set(W / 2 - 0.50, 0.26, D / 2 - 0.16);
    rightGusset.castShadow = true;
    holderGroup.add(rightGusset);

    // =========================================================================
    // 2. Black Lacquered CNC-Engraved Aluminium Cooling Plate (matches 8-alSheet.webp)
    // =========================================================================
    var plateGroup = new THREE.Group();
    assembly.add(plateGroup);

    var plateW = 8.2;
    var plateD = 8.2;
    var plateT = 0.16;

    // Bare brushed silver aluminium edge
    var alumEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd9dfe8,
      metalness: 0.94,
      roughness: 0.24,
      envMapIntensity: 1.35
    });

    // Bottom anodized backing
    var plateBackMat = new THREE.MeshStandardMaterial({
      color: 0x11151d,
      metalness: 0.65,
      roughness: 0.36,
      envMapIntensity: 0.9
    });

    // Default top face before texture loads
    var plateTopMat = new THREE.MeshStandardMaterial({
      color: 0x101622,
      metalness: 0.42,
      roughness: 0.30,
      envMapIntensity: 1.15
    });

    // Load real base64 FOX.CZ plate graphic (100% CORS-safe on file://)
    if (window.FOX_TEXTURES && window.FOX_TEXTURES.plate) {
      var plateImg = new Image();
      plateImg.onload = function () {
        var topTex = new THREE.Texture(plateImg);
        topTex.encoding = THREE.sRGBEncoding;
        topTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        topTex.needsUpdate = true;

        // Derive metallic + roughness maps so white CNC lines gleam bright silver!
        var mCanvas = document.createElement('canvas');
        mCanvas.width = 512;
        mCanvas.height = 512;
        var mCtx = mCanvas.getContext('2d');
        mCtx.drawImage(plateImg, 0, 0, 512, 512);
        var imgData = mCtx.getImageData(0, 0, 512, 512);
        var d = imgData.data;

        var rCanvas = document.createElement('canvas');
        rCanvas.width = 512;
        rCanvas.height = 512;
        var rCtx = rCanvas.getContext('2d');
        var rData = rCtx.createImageData(512, 512);
        var rd = rData.data;

        for (var i = 0; i < d.length; i += 4) {
          var lum = d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
          var isEngraved = lum > 118;
          var metal = isEngraved ? 248 : 34;
          var rough = isEngraved ? 54 : 112;
          d[i] = d[i + 1] = d[i + 2] = metal;
          d[i + 3] = 255;
          rd[i] = rd[i + 1] = rd[i + 2] = rough;
          rd[i + 3] = 255;
        }
        mCtx.putImageData(imgData, 0, 0);
        rCtx.putImageData(rData, 0, 0);

        var metalTex = new THREE.CanvasTexture(mCanvas);
        var roughTex = new THREE.CanvasTexture(rCanvas);

        plateTopMat.map = topTex;
        plateTopMat.color.setHex(0xb8c0cc);
        plateTopMat.metalness = 1.0;
        plateTopMat.metalnessMap = metalTex;
        plateTopMat.roughness = 1.0;
        plateTopMat.roughnessMap = roughTex;
        plateTopMat.bumpMap = metalTex;
        plateTopMat.bumpScale = 0.022;
        plateTopMat.envMapIntensity = 0.92;
        plateTopMat.needsUpdate = true;
      };
      plateImg.src = window.FOX_TEXTURES.plate;
    }

    var plateBoxGeo = new THREE.BoxGeometry(plateW, plateT, plateD);
    var plateMats = [
      alumEdgeMat, alumEdgeMat,
      plateTopMat, plateBackMat,
      alumEdgeMat, alumEdgeMat
    ];
    var plateMesh = new THREE.Mesh(plateBoxGeo, plateMats);
    plateMesh.castShadow = true;
    plateMesh.receiveShadow = true;
    plateGroup.add(plateMesh);

    // =========================================================================
    // 3. Carlinkit Tbox AI Box (optional visual — ALWAYS marked "Sold separately")
    // =========================================================================
    var tboxGroup = new THREE.Group();
    assembly.add(tboxGroup);

    var tbW = 7.85;
    var tbD = 7.85;
    var tbH = 1.72;
    var tbShape = roundedRectShape(tbW, tbD, 1.15);
    var tbGeo = new THREE.ExtrudeGeometry(tbShape, {
      depth: tbH,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 4,
      curveSegments: 24
    });
    tbGeo.rotateX(-Math.PI / 2);

    var tbBodyMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d10,
      roughness: 0.68,
      metalness: 0.08,
      envMapIntensity: 0.42
    });
    var tbMesh = new THREE.Mesh(tbGeo, tbBodyMat);
    tbMesh.castShadow = true;
    tbMesh.receiveShadow = true;
    tboxGroup.add(tbMesh);

    // Top face artwork (real cropped Carlinkit Tbox photo from FOX.CZ assets)
    var tbTopMat = new THREE.MeshStandardMaterial({
      color: 0x20242c,
      roughness: 0.42,
      metalness: 0.25,
      envMapIntensity: 1.0
    });
    if (window.FOX_TEXTURES && window.FOX_TEXTURES.tbox) {
      var tbImg = new Image();
      tbImg.onload = function () {
        var tex = new THREE.Texture(tbImg);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        tex.needsUpdate = true;
        tbTopMat.map = tex;
        tbTopMat.color.setHex(0xffffff);
        tbTopMat.needsUpdate = true;
      };
      tbImg.src = window.FOX_TEXTURES.tbox;
    }

    var tbTopPlane = new THREE.Mesh(new THREE.PlaneGeometry(tbW - 0.18, tbD - 0.18), tbTopMat);
    tbTopPlane.rotation.x = -Math.PI / 2;
    tbTopPlane.position.y = tbH + 0.125;
    tboxGroup.add(tbTopPlane);

    // Recessed front USB-C port metallic rim on Tbox
    var usbRim = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.34, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x8f98a6, metalness: 0.85, roughness: 0.28 })
    );
    usbRim.position.set(0, tbH * 0.52, tbD / 2 + 0.08);
    tboxGroup.add(usbRim);

    var usbHole = new THREE.Mesh(
      new THREE.BoxGeometry(0.72, 0.18, 0.14),
      new THREE.MeshBasicMaterial({ color: 0x050608 })
    );
    usbHole.position.set(0, tbH * 0.52, tbD / 2 + 0.09);
    tboxGroup.add(usbHole);

    // =========================================================================
    // View Presets & Smooth Damped Animation State
    // =========================================================================
    var showTbox = false;

    var presets = {
      hero: {
        yaw: 0.52,
        pitch: 0.54,
        dist: 31.8,
        targetX: -3.8, // generous breathing room away from left headline & bottom dock
        targetY: 1.55,
        plateY: 4.15,
        plateRotZ: 0.0,
        plateRotX: 0.02,
        tboxY: 0.52
      },
      exploded: {
        yaw: 0.64,
        pitch: 0.44,
        dist: 34.5,
        targetX: -3.5,
        targetY: 2.85,
        plateY: 6.4,
        plateRotZ: 0.0,
        plateRotX: 0.0,
        tboxY: 3.3,
        forceTbox: true
      },
      cutouts: {
        yaw: 0.04,
        pitch: 1.32,
        dist: 28.5,
        targetX: -2.6,
        targetY: 1.1,
        plateY: 2.65,
        plateRotZ: 0.0,
        plateRotX: 0.0,
        tboxY: 0.52
      },
      vents: {
        yaw: -0.42,
        pitch: 0.24,
        dist: 25.5,
        targetX: -2.8,
        targetY: 1.2,
        plateY: 3.45,
        plateRotZ: 0.0,
        plateRotX: 0.0,
        tboxY: 0.52
      }
    };

    var activePreset = 'hero';

    var state = {
      yaw: presets.hero.yaw,
      pitch: presets.hero.pitch,
      dist: presets.hero.dist,
      targetX: presets.hero.targetX,
      targetY: presets.hero.targetY,
      plateY: presets.hero.plateY,
      plateRotX: presets.hero.plateRotX,
      tboxY: presets.hero.tboxY,
      tboxOpacity: 0.0
    };

    var goal = {
      yaw: presets.hero.yaw,
      pitch: presets.hero.pitch,
      dist: presets.hero.dist,
      targetX: presets.hero.targetX,
      targetY: presets.hero.targetY,
      plateY: presets.hero.plateY,
      plateRotX: presets.hero.plateRotX,
      tboxY: presets.hero.tboxY
    };

    function isMobileViewport() {
      return window.innerWidth <= 900;
    }

    function applyPresetTargets(name) {
      var p = presets[name] || presets.hero;
      activePreset = name;
      var mobile = isMobileViewport();

      goal.yaw = p.yaw;
      goal.pitch = p.pitch;
      goal.dist = mobile ? p.dist * 1.18 : p.dist;
      goal.targetX = mobile ? 0 : p.targetX;
      goal.targetY = mobile ? p.targetY + 0.35 : p.targetY;
      goal.plateY = p.plateY;
      goal.plateRotX = p.plateRotX;
      goal.tboxY = p.tboxY;

      if (p.forceTbox && !showTbox) {
        setTboxVisible(true);
      }

      if (prefersReduced) {
        state.yaw = goal.yaw;
        state.pitch = goal.pitch;
        state.dist = goal.dist;
        state.targetX = goal.targetX;
        state.targetY = goal.targetY;
        state.plateY = goal.plateY;
        state.plateRotX = goal.plateRotX;
        state.tboxY = goal.tboxY;
      }
    }

    var tboxToggleBtn = document.getElementById('toggle-tbox');
    function setTboxVisible(visible) {
      showTbox = visible;
      tboxGroup.visible = true;
      if (tboxToggleBtn) {
        tboxToggleBtn.setAttribute('aria-pressed', String(visible));
        tboxToggleBtn.textContent = visible ? 'Hide Tbox (sold separately)' : 'Show Tbox (sold separately)';
      }
      if (tboxBadge) {
        tboxBadge.classList.toggle('is-visible', visible);
      }
      if (visible && activePreset === 'hero') {
        goal.plateY = 4.95;
      } else if (!visible && activePreset === 'hero') {
        goal.plateY = 4.15;
      }
    }

    // Wire preset buttons
    var presetBtns = Array.prototype.slice.call(document.querySelectorAll('[data-3d-preset]'));
    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var name = btn.getAttribute('data-3d-preset');
        presetBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        applyPresetTargets(name);
      });
    });

    if (tboxToggleBtn) {
      tboxToggleBtn.addEventListener('click', function () {
        setTboxVisible(!showTbox);
      });
    }

    // Zoom buttons (scroll-safe alternative to wheel hijacking)
    var zoomInBtn = document.getElementById('zoom-in-3d');
    var zoomOutBtn = document.getElementById('zoom-out-3d');
    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', function () {
        goal.dist = Math.max(15.5, goal.dist - 3.2);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', function () {
        goal.dist = Math.min(39, goal.dist + 3.2);
      });
    }

    // Smooth pointer orbit (never hijacks page scroll on touch outside canvas)
    var dragging = false;
    var lastX = 0;
    var lastY = 0;
    var userInteracted = false;

    canvas.addEventListener('pointerdown', function (e) {
      dragging = true;
      userInteracted = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      goal.yaw -= dx * 0.0085;
      goal.pitch = Math.max(0.08, Math.min(1.44, goal.pitch + dy * 0.0075));
    });

    function endDrag() {
      if (!dragging) return;
      dragging = false;
      canvas.style.cursor = 'grab';
    }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Wheel zoom only when Ctrl/Meta pressed (preserves normal page scroll!)
    canvas.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        goal.dist = Math.max(15.5, Math.min(39, goal.dist + e.deltaY * 0.02));
      }
    }, { passive: false });

    // Resize handling
    function resize() {
      var rect = mount.getBoundingClientRect();
      var w = Math.max(1, Math.round(rect.width));
      var h = Math.max(1, Math.round(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      applyPresetTargets(activePreset);
    }

    resize();
    window.addEventListener('resize', resize);

    // Initial placement
    holderGroup.position.set(0, 0, 0);
    plateGroup.position.set(0, state.plateY, -0.55);
    tboxGroup.position.set(0, state.tboxY, -0.55);
    tboxGroup.visible = false;
    state.tboxScale = 0.001;

    // Animation loop
    var rafId = null;
    var startTime = performance.now();

    function damp(curr, target, factor) {
      return curr + (target - curr) * factor;
    }

    function renderFrame(now) {
      rafId = requestAnimationFrame(renderFrame);
      var elapsed = (now - startTime) * 0.001;
      var k = prefersReduced ? 1.0 : 0.09;

      state.yaw = damp(state.yaw, goal.yaw, k);
      state.pitch = damp(state.pitch, goal.pitch, k);
      state.dist = damp(state.dist, goal.dist, k);
      state.targetX = damp(state.targetX, goal.targetX, k);
      state.targetY = damp(state.targetY, goal.targetY, k);
      state.plateY = damp(state.plateY, goal.plateY, k);
      state.plateRotX = damp(state.plateRotX, goal.plateRotX, k);
      state.tboxY = damp(state.tboxY, goal.tboxY, k);

      var targetScale = showTbox ? 1.0 : 0.001;
      state.tboxScale = damp(state.tboxScale, targetScale, k * 1.25);
      tboxGroup.visible = state.tboxScale > 0.02;
      tboxGroup.scale.setScalar(state.tboxScale);

      // Gentle ambient breathing motion before user drags (disabled for reduced motion)
      var swayYaw = (!prefersReduced && !userInteracted && !dragging) ? Math.sin(elapsed * 0.55) * 0.075 : 0;
      var floatY = (!prefersReduced) ? Math.sin(elapsed * 1.1) * 0.08 : 0;

      plateGroup.position.y = state.plateY + (activePreset === 'hero' ? floatY : 0);
      plateGroup.position.z = -0.52;
      plateGroup.rotation.x = state.plateRotX;
      tboxGroup.position.y = state.tboxY;
      tboxGroup.position.z = -0.52;

      var totalYaw = state.yaw + swayYaw;
      var cx = state.targetX + Math.sin(totalYaw) * Math.cos(state.pitch) * state.dist;
      var cy = state.targetY + Math.sin(state.pitch) * state.dist;
      var cz = Math.cos(totalYaw) * Math.cos(state.pitch) * state.dist;

      camera.position.set(cx, cy, cz);
      camera.lookAt(state.targetX, state.targetY, 0);

      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(renderFrame);

    // Expose tiny debug hook for automated visual verification
    window.__FOX_3D__ = {
      setPreset: function (name) {
        var btn = document.querySelector('[data-3d-preset="' + name + '"]');
        if (btn) btn.click();
        else applyPresetTargets(name);
      },
      setTbox: setTboxVisible,
      snapNow: function () {
        state.yaw = goal.yaw;
        state.pitch = goal.pitch;
        state.dist = goal.dist;
        state.targetX = goal.targetX;
        state.targetY = goal.targetY;
        state.plateY = goal.plateY;
        state.plateRotX = goal.plateRotX;
        state.tboxY = goal.tboxY;
        state.tboxScale = showTbox ? 1.0 : 0.001;
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFox3D);
  } else {
    initFox3D();
  }
})();
