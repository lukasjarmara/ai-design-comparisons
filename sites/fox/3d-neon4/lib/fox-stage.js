(function () {
  'use strict';

  function initFox3DStage() {
    var container = document.getElementById('fox3dStage');
    var canvas = document.getElementById('fox3dCanvas');
    var fallback = document.getElementById('fox3dFallback');
    if (!container || !canvas || typeof THREE === 'undefined') {
      if (fallback) fallback.hidden = false;
      if (canvas) canvas.hidden = true;
      return;
    }

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      if (fallback) fallback.hidden = false;
      canvas.hidden = true;
      return;
    }

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var scene = new THREE.Scene();

    var camera = new THREE.PerspectiveCamera(34, 1, 0.5, 160);
    camera.position.set(11.5, 7.5, 22.5);

    // Procedural Studio Environment Map for crisp metallic aluminium & PETG sheen
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x101318);

    var softboxGeo = new THREE.PlaneGeometry(36, 18);
    var topLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    var topBox = new THREE.Mesh(softboxGeo, topLightMat);
    topBox.position.set(0, 22, 6);
    topBox.rotation.x = Math.PI / 2;
    envScene.add(topBox);

    var sideStripGeo = new THREE.PlaneGeometry(14, 26);
    var coolStrip = new THREE.Mesh(sideStripGeo, new THREE.MeshBasicMaterial({ color: 0xdce8ff, side: THREE.DoubleSide }));
    coolStrip.position.set(-22, 6, 8);
    coolStrip.rotation.y = Math.PI / 2;
    envScene.add(coolStrip);

    var warmStrip = new THREE.Mesh(sideStripGeo, new THREE.MeshBasicMaterial({ color: 0xff9b70, side: THREE.DoubleSide }));
    warmStrip.position.set(24, 2, -4);
    warmStrip.rotation.y = -Math.PI / 2;
    envScene.add(warmStrip);

    var envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    // Studio Lighting Rig
    var hemi = new THREE.HemisphereLight(0xeef3fb, 0x1b1e24, 0.72);
    scene.add(hemi);

    var keyLight = new THREE.DirectionalLight(0xfffaf2, 1.55);
    keyLight.position.set(14, 22, 18);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 4;
    keyLight.shadow.camera.far = 55;
    keyLight.shadow.camera.left = -15;
    keyLight.shadow.camera.right = 15;
    keyLight.shadow.camera.top = 15;
    keyLight.shadow.camera.bottom = -15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    var rimLight = new THREE.DirectionalLight(0xc4d9ff, 1.05);
    rimLight.position.set(-16, 12, -14);
    scene.add(rimLight);

    var orangeBounce = new THREE.PointLight(0xe05522, 0.65, 36);
    orangeBounce.position.set(12, -4, 9);
    scene.add(orangeBounce);

    // Subtle shadow-catcher studio floor
    var floorGeo = new THREE.PlaneGeometry(60, 60);
    var floorMat = new THREE.ShadowMaterial({ opacity: 0.34 });
    var floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -6.15;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    // Subtle calibration ring on studio floor
    var ringGeo = new THREE.RingGeometry(7.2, 7.28, 72);
    var ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide
    });
    var floorRing = new THREE.Mesh(ringGeo, ringMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -6.13;
    scene.add(floorRing);

    // --- Procedural PETG Carbon micro-grain texture ---
    function createPetgTextures() {
      var c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, 256, 256);

      // Fine horizontal 3D-print layer micro-lines + carbon matte speckle
      for (var y = 0; y < 256; y += 2) {
        var shade = 122 + Math.floor(Math.sin(y * 0.8) * 10);
        ctx.fillStyle = 'rgb(' + shade + ',' + shade + ',' + shade + ')';
        ctx.fillRect(0, y, 256, 1);
      }
      for (var i = 0; i < 4200; i++) {
        var rx = Math.random() * 256;
        var ry = Math.random() * 256;
        var v = 95 + Math.floor(Math.random() * 65);
        ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.32)';
        ctx.fillRect(rx, ry, 1.5, 1.5);
      }

      var tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      return tex;
    }

    var petgBump = createPetgTextures();
    var petgMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x23262c).convertSRGBToLinear(),
      roughness: 0.72,
      metalness: 0.14,
      envMapIntensity: 0.85,
      bumpMap: petgBump,
      bumpScale: 0.032
    });

    // --- Root assembly group ---
    var rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // =========================================================
    // PART 1: PETG CARBON HOLDER (faithful to 7-box.webp & 33-_KRZ8841.webp)
    // =========================================================
    var holderGroup = new THREE.Group();
    rootGroup.add(holderGroup);

    var W = 9.4;
    var H = 10.4;
    var D = 3.6;
    var wall = 0.36;

    // 1a. Back wall with centered large circular cutout (matches 7-box.webp)
    var backShape = new THREE.Shape();
    backShape.moveTo(-W / 2, -H / 2);
    backShape.lineTo(W / 2, -H / 2);
    backShape.lineTo(W / 2, H / 2);
    backShape.lineTo(-W / 2, H / 2);
    backShape.closePath();

    var backHole = new THREE.Path();
    backHole.absarc(0, -0.35, 1.85, 0, Math.PI * 2, true);
    backShape.holes.push(backHole);

    var backGeo = new THREE.ExtrudeGeometry(backShape, {
      depth: wall,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2
    });
    backGeo.translate(0, 0, -D / 2);
    var backMesh = new THREE.Mesh(backGeo, petgMat);
    backMesh.castShadow = true;
    backMesh.receiveShadow = true;
    holderGroup.add(backMesh);

    // 1b. Side walls (left & right)
    var sideGeo = new THREE.BoxGeometry(wall, H, D);
    var leftWall = new THREE.Mesh(sideGeo, petgMat);
    leftWall.position.set(-W / 2 + wall / 2, 0, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    holderGroup.add(leftWall);

    var rightWall = new THREE.Mesh(sideGeo, petgMat);
    rightWall.position.set(W / 2 - wall / 2, 0, 0);
    rightWall.castShadow = true;
    rightWall.receiveShadow = true;
    holderGroup.add(rightWall);

    // 1c. Bottom floor cradling the Tbox & plate
    var bottomGeo = new THREE.BoxGeometry(W, wall, D);
    var bottomWall = new THREE.Mesh(bottomGeo, petgMat);
    bottomWall.position.set(0, -H / 2 + wall / 2, 0);
    bottomWall.castShadow = true;
    bottomWall.receiveShadow = true;
    holderGroup.add(bottomWall);

    // 1d. Front retaining rails (left & right vertical lips framing the 82x82mm plate)
    var railW = 0.88;
    var railH = 8.45;
    var railGeo = new THREE.BoxGeometry(railW, railH, wall);
    var leftRail = new THREE.Mesh(railGeo, petgMat);
    leftRail.position.set(-W / 2 + railW / 2, -H / 2 + railH / 2, D / 2 - wall / 2);
    leftRail.castShadow = true;
    leftRail.receiveShadow = true;
    holderGroup.add(leftRail);

    var rightRail = new THREE.Mesh(railGeo, petgMat);
    rightRail.position.set(W / 2 - railW / 2, -H / 2 + railH / 2, D / 2 - wall / 2);
    rightRail.castShadow = true;
    rightRail.receiveShadow = true;
    holderGroup.add(rightRail);

    // 1e. Front upper bridge with center finger cutout & left/right USB-C cable grooves
    // (Faithful to 4-header-mobile.webp, 7-box.webp, 33-_KRZ8841.webp)
    var bridgeTop = H / 2;
    var bridgeBot = H / 2 - 1.95;
    var bridgeShape = new THREE.Shape();
    bridgeShape.moveTo(-W / 2, bridgeTop);
    bridgeShape.lineTo(W / 2, bridgeTop);
    bridgeShape.lineTo(W / 2, bridgeBot);

    // Right cable groove keyhole notch at x = +3.35
    bridgeShape.lineTo(3.52, bridgeBot);
    bridgeShape.lineTo(3.52, bridgeBot + 0.55);
    bridgeShape.absarc(3.35, bridgeBot + 0.72, 0.24, -0.35, Math.PI + 0.35, false);
    bridgeShape.lineTo(3.18, bridgeBot);

    // Center semi-circular finger cutout (radius 1.18)
    bridgeShape.lineTo(1.18, bridgeBot);
    bridgeShape.absarc(0, bridgeBot, 1.18, 0, Math.PI, false);

    // Left cable groove keyhole notch at x = -3.35
    bridgeShape.lineTo(-3.18, bridgeBot);
    bridgeShape.lineTo(-3.18, bridgeBot + 0.55);
    bridgeShape.absarc(-3.35, bridgeBot + 0.72, 0.24, -0.35, Math.PI + 0.35, false);
    bridgeShape.lineTo(-3.52, bridgeBot);

    bridgeShape.lineTo(-W / 2, bridgeBot);
    bridgeShape.closePath();

    var bridgeGeo = new THREE.ExtrudeGeometry(bridgeShape, {
      depth: wall,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2
    });
    bridgeGeo.translate(0, 0, D / 2 - wall);
    var bridgeMesh = new THREE.Mesh(bridgeGeo, petgMat);
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    holderGroup.add(bridgeMesh);

    // 1f. Top Diamond-Vent Grille Bezel (true extruded diamond holes matching ID. Buzz bumper!)
    var bezelW = W + 0.55;
    var bezelD = D + 0.65;
    var bezelShape = new THREE.Shape();
    var br = 0.24;
    bezelShape.moveTo(-bezelW / 2 + br, -bezelD / 2);
    bezelShape.lineTo(bezelW / 2 - br, -bezelD / 2);
    bezelShape.quadraticCurveTo(bezelW / 2, -bezelD / 2, bezelW / 2, -bezelD / 2 + br);
    bezelShape.lineTo(bezelW / 2, bezelD / 2 - br);
    bezelShape.quadraticCurveTo(bezelW / 2, bezelD / 2, bezelW / 2 - br, bezelD / 2);
    bezelShape.lineTo(-bezelW / 2 + br, bezelD / 2);
    bezelShape.quadraticCurveTo(-bezelW / 2, bezelD / 2, -bezelW / 2, bezelD / 2 - br);
    bezelShape.lineTo(-bezelW / 2, -bezelD / 2 + br);
    bezelShape.quadraticCurveTo(-bezelW / 2, -bezelD / 2, -bezelW / 2 + br, -bezelD / 2);

    // Punch staggered diamond-rhombus air vents (4 rows x 9-10 cols)
    var rows = 4;
    var rowStep = 0.76;
    var colStep = 0.88;
    var dw = 0.36;
    var dh = 0.28;
    for (var r = 0; r < rows; r++) {
      var cy = -((rows - 1) * rowStep) / 2 + r * rowStep;
      var offset = (r % 2 === 1) ? colStep * 0.5 : 0;
      var cols = (r % 2 === 1) ? 9 : 10;
      var startX = -((cols - 1) * colStep) / 2;
      for (var c = 0; c < cols; c++) {
        var cx = startX + c * colStep + (r % 2 === 1 ? 0 : 0);
        if (Math.abs(cx) > bezelW / 2 - 0.65) continue;
        var hole = new THREE.Path();
        hole.moveTo(cx, cy + dh);
        hole.lineTo(cx + dw, cy);
        hole.lineTo(cx, cy - dh);
        hole.lineTo(cx - dw, cy);
        hole.closePath();
        bezelShape.holes.push(hole);
      }
    }

    var bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2
    });
    bezelGeo.rotateX(Math.PI / 2);
    var bezelMesh = new THREE.Mesh(bezelGeo, petgMat);
    bezelMesh.position.set(0, H / 2 + 0.22, 0.12);
    bezelMesh.castShadow = true;
    bezelMesh.receiveShadow = true;
    holderGroup.add(bezelMesh);

    // =========================================================
    // PART 2: 82x82mm BLACK-LACQUERED CNC ALUMINIUM COOLING PLATE
    // =========================================================
    var plateGroup = new THREE.Group();
    rootGroup.add(plateGroup);

    var plateSize = 8.2;
    var plateThick = 0.16;

    // Build front CNC-engraved texture + metalness/roughness map from real FOX.CZ engraving asset
    var plateColorCanvas = document.createElement('canvas');
    plateColorCanvas.width = 1024;
    plateColorCanvas.height = 1024;
    var pCtx = plateColorCanvas.getContext('2d');

    var plateMetalCanvas = document.createElement('canvas');
    plateMetalCanvas.width = 1024;
    plateMetalCanvas.height = 1024;
    var mCtx = plateMetalCanvas.getContext('2d');

    var plateColorTex = new THREE.CanvasTexture(plateColorCanvas);
    plateColorTex.encoding = THREE.sRGBEncoding;
    plateColorTex.anisotropy = 4;

    var plateMetalTex = new THREE.CanvasTexture(plateMetalCanvas);
    plateMetalTex.anisotropy = 4;

    function drawPlateBase(engraveImg) {
      // Satin black lacquered aluminium base
      var grad = pCtx.createLinearGradient(0, 0, 1024, 1024);
      grad.addColorStop(0, '#181c24');
      grad.addColorStop(0.5, '#12151b');
      grad.addColorStop(1, '#1a1f28');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 1024, 1024);

      // Subtle brushed-metal horizontal micro-grain
      pCtx.fillStyle = 'rgba(255,255,255,0.015)';
      for (var y = 0; y < 1024; y += 3) {
        pCtx.fillRect(0, y, 1024, 1);
      }

      // Metalness base: satin lacquer (~0.38 metalness)
      mCtx.fillStyle = '#606060';
      mCtx.fillRect(0, 0, 1024, 1024);

      if (engraveImg) {
        // Draw the real FOX.CZ CNC engraving PNG (white lines on black -> screen blend onto lacquer)
        var pad = 92;
        var drawW = 1024 - pad * 2;
        var drawH = drawW * (engraveImg.height / engraveImg.width);
        var drawY = (1024 - drawH) / 2 + 12;

        pCtx.save();
        pCtx.globalCompositeOperation = 'screen';
        pCtx.globalAlpha = 0.92;
        pCtx.drawImage(engraveImg, pad, drawY, drawW, drawH);
        pCtx.restore();

        // Bright silver metalness wherever the CNC cut bare aluminium
        mCtx.save();
        mCtx.globalCompositeOperation = 'lighter';
        mCtx.drawImage(engraveImg, pad, drawY, drawW, drawH);
        mCtx.restore();
      }

      // Crisp CNC-milled FOX.CZ license plate lettering (matching 8-alSheet.webp & 4-header-mobile.webp)
      pCtx.save();
      pCtx.font = '700 34px Archivo, Arial, sans-serif';
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillStyle = '#e5ebf2';
      pCtx.fillText('FOX.CZ', 512, 665);
      pCtx.restore();

      mCtx.save();
      mCtx.font = '700 34px Archivo, Arial, sans-serif';
      mCtx.textAlign = 'center';
      mCtx.textBaseline = 'middle';
      mCtx.fillStyle = '#ffffff';
      mCtx.fillText('FOX.CZ', 512, 665);
      mCtx.restore();

      plateColorTex.needsUpdate = true;
      plateMetalTex.needsUpdate = true;
    }

    // Draw immediate base, then composite exact CNC engraving from local offline data URI
    drawPlateBase(null);
    if (window.FOX_ENGRAVE_DATA_URI) {
      var engImg = new Image();
      engImg.onload = function () {
        drawPlateBase(engImg);
      };
      engImg.src = window.FOX_ENGRAVE_DATA_URI;
    }

    var alumEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xd4dae2,
      metalness: 0.9,
      roughness: 0.24
    });

    var alumBackMat = new THREE.MeshStandardMaterial({
      color: 0xbec6d0,
      metalness: 0.85,
      roughness: 0.34
    });

    var alumFrontMat = new THREE.MeshStandardMaterial({
      map: plateColorTex,
      metalnessMap: plateMetalTex,
      metalness: 0.92,
      roughness: 0.32
    });

    // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z (back)
    var plateMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plateSize, plateSize, plateThick),
      [alumEdgeMat, alumEdgeMat, alumEdgeMat, alumEdgeMat, alumFrontMat, alumBackMat]
    );
    plateMesh.position.set(0, -0.78, 1.32);
    plateMesh.castShadow = true;
    plateMesh.receiveShadow = true;
    plateGroup.add(plateMesh);

    // =========================================================
    // PART 3: CARLINKIT TBOX (SOLD SEPARATELY — Ghost Reference Fit)
    // =========================================================
    var tboxGroup = new THREE.Group();
    rootGroup.add(tboxGroup);

    var tbW = 7.75;
    var tbH = 7.75;
    var tbD = 1.65;
    var tbR = 0.85;
    var tbShape = new THREE.Shape();
    tbShape.moveTo(-tbW / 2 + tbR, -tbH / 2);
    tbShape.lineTo(tbW / 2 - tbR, -tbH / 2);
    tbShape.quadraticCurveTo(tbW / 2, -tbH / 2, tbW / 2, -tbH / 2 + tbR);
    tbShape.lineTo(tbW / 2, tbH / 2 - tbR);
    tbShape.quadraticCurveTo(tbW / 2, tbH / 2, tbW / 2 - tbR, tbH / 2);
    tbShape.lineTo(-tbW / 2 + tbR, tbH / 2);
    tbShape.quadraticCurveTo(-tbW / 2, tbH / 2, -tbW / 2, tbH / 2 - tbR);
    tbShape.lineTo(-tbW / 2, -tbH / 2 + tbR);
    tbShape.quadraticCurveTo(-tbW / 2, -tbH / 2, -tbW / 2 + tbR, -tbH / 2);

    var tboxGeo = new THREE.ExtrudeGeometry(tbShape, {
      depth: tbD,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.14,
      bevelSegments: 3
    });
    tboxGeo.translate(0, -0.78, -tbD / 2 - 0.15);

    var tboxGhostMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a313c,
      metalness: 0.15,
      roughness: 0.25,
      transparent: true,
      opacity: 0.52,
      transmission: 0.25
    });

    var tboxMesh = new THREE.Mesh(tboxGeo, tboxGhostMat);
    tboxMesh.castShadow = true;
    tboxGroup.add(tboxMesh);

    // Subtle circular center medallion on Tbox (matches 12-carlinkitTbox.webp)
    var ringTboxGeo = new THREE.RingGeometry(1.55, 1.72, 48);
    var ringTboxMat = new THREE.MeshBasicMaterial({
      color: 0xe66534,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide
    });
    var tboxRing = new THREE.Mesh(ringTboxGeo, ringTboxMat);
    tboxRing.position.set(0, -0.78, tbD / 2 + 0.02);
    tboxGroup.add(tboxRing);

    // Subtle wireframe edge outline on Tbox to signal "sold separately"
    var tboxEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(tboxGeo, 28),
      new THREE.LineBasicMaterial({ color: 0x9aa4b2, transparent: true, opacity: 0.38 })
    );
    tboxGroup.add(tboxEdges);

    // 3b. USB-C cable routed cleanly through the right side groove (matches 4-header-mobile.webp)
    var cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 3.1, -0.15),
      new THREE.Vector3(2.4, 3.55, 0.45),
      new THREE.Vector3(3.35, 3.92, 1.55),
      new THREE.Vector3(3.35, 5.25, 2.05),
      new THREE.Vector3(2.15, 6.35, 1.65),
      new THREE.Vector3(1.1, 6.25, 0.95)
    ]);
    var cableGeo = new THREE.TubeGeometry(cableCurve, 40, 0.15, 10, false);
    var cableMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x181a1f).convertSRGBToLinear(),
      roughness: 0.56,
      metalness: 0.12
    });
    var cableMesh = new THREE.Mesh(cableGeo, cableMat);
    cableMesh.castShadow = true;
    tboxGroup.add(cableMesh);

    // USB-C plug housing + metal tip
    var plugGroup = new THREE.Group();
    var plugBody = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 1.05), cableMat);
    plugGroup.add(plugBody);
    var plugTip = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.16, 0.42),
      new THREE.MeshStandardMaterial({ color: 0xd0d6de, metalness: 0.92, roughness: 0.2 })
    );
    plugTip.position.set(0, 0, -0.72);
    plugGroup.add(plugTip);
    plugGroup.position.set(0.82, 6.18, 0.72);
    plugGroup.rotation.set(0.2, 0.75, 0.1);
    tboxGroup.add(plugGroup);

    // =========================================================
    // PART 4: VW ID. BUZZ STEERING-WHEEL POCKET CONTEXT (Pocket Fit mode)
    // =========================================================
    var pocketGroup = new THREE.Group();
    rootGroup.add(pocketGroup);

    var trimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xc94114).convertSRGBToLinear(), // Energetic Orange default
      roughness: 0.38,
      metalness: 0.14
    });

    var dashDarkMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x1f2228).convertSRGBToLinear(),
      roughness: 0.68,
      metalness: 0.08
    });

    // Painted dashboard surround frame around the pocket well
    var trimShape = new THREE.Shape();
    trimShape.moveTo(-8.2, -4.6);
    trimShape.lineTo(8.2, -4.6);
    trimShape.lineTo(8.2, 4.6);
    trimShape.lineTo(-8.2, 4.6);
    trimShape.closePath();

    var pocketWell = new THREE.Path();
    pocketWell.moveTo(-5.15, -2.55);
    pocketWell.lineTo(5.15, -2.55);
    pocketWell.lineTo(5.15, 2.35);
    pocketWell.lineTo(-5.15, 2.35);
    pocketWell.closePath();
    trimShape.holes.push(pocketWell);

    var trimGeo = new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.75,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.16,
      bevelSegments: 3
    });
    trimGeo.rotateX(Math.PI / 2);
    var trimMesh = new THREE.Mesh(trimGeo, trimMat);
    trimMesh.position.set(0, 5.1, -0.45);
    trimMesh.receiveShadow = true;
    pocketGroup.add(trimMesh);

    // Raised matte-black dual USB-C port bar behind the diamond vents (matches 34-_KRZ8801.webp)
    var usbBar = new THREE.Mesh(new THREE.BoxGeometry(10.1, 1.35, 1.1), dashDarkMat);
    usbBar.position.set(0, 5.25, -2.6);
    usbBar.rotation.x = 0.25;
    pocketGroup.add(usbBar);

    var portMetalMat = new THREE.MeshStandardMaterial({ color: 0xcfd6df, metalness: 0.9, roughness: 0.22 });
    var portHoleMat = new THREE.MeshBasicMaterial({ color: 0x050608 });
    [-1.75, 1.75].forEach(function (px) {
      var bezel = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.38, 0.12), portMetalMat);
      bezel.position.set(px, 5.28, -2.02);
      pocketGroup.add(bezel);
      var slot = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.18, 0.14), portHoleMat);
      slot.position.set(px, 5.28, -2.01);
      pocketGroup.add(slot);
    });

    // Pocket lower housing walls
    var wellBox = new THREE.Mesh(new THREE.BoxGeometry(10.5, 10.6, 5.2), dashDarkMat);
    wellBox.position.set(0, -0.35, -0.2);
    // Keep well open at top by making it slightly behind/around without clipping
    wellBox.scale.set(1.01, 1, 1.01);
    wellBox.visible = false; // We keep clean open cutaway so you can see the full adapter seated inside!

    pocketGroup.visible = false;

    // =========================================================
    // STATE, PRESETS, INTERACTION & ANIMATION LOOP
    // =========================================================
    var state = {
      mode: 'assembled',
      explode: 0,
      targetExplode: 0,
      showTbox: true,
      pocketFactor: 0,
      targetPocket: 0,
      theta: 0.48,
      phi: 1.18,
      radius: 23.5,
      targetTheta: 0.48,
      targetPhi: 1.18,
      targetRadius: 23.5,
      targetY: 0.2,
      currentY: 0.2,
      dragging: false,
      lastX: 0,
      lastY: 0,
      userInteracted: false
    };

    var presetInfo = {
      assembled: {
        theta: 0.48,
        phi: 1.18,
        radius: 23.5,
        y: 0.2,
        explode: 0,
        pocket: 0,
        title: 'Assembled unit',
        desc: 'PETG Carbon holder with the 82×82 mm CNC-engraved aluminium plate seated flush and USB-C cable routed through the side groove.'
      },
      exploded: {
        theta: 0.72,
        phi: 1.24,
        radius: 27.0,
        y: 0.1,
        explode: 1,
        pocket: 0,
        title: 'Exploded 3-layer fit',
        desc: 'Rear PETG Carbon holder (with cooling cutout), center Carlinkit Tbox (sold separately), and front black-lacquered aluminium cooling plate.'
      },
      cooling: {
        theta: -0.38,
        phi: 0.84,
        radius: 21.0,
        y: 1.2,
        explode: 0.35,
        pocket: 0,
        title: 'Passive thermal path',
        desc: 'Heat conducts from the Tbox into the 82×82 mm aluminium plate and rises through the ID. Buzz bumper-matched diamond vents—even with AC off.'
      },
      pocket: {
        theta: 0.34,
        phi: 0.72,
        radius: 24.0,
        y: 2.2,
        explode: 0,
        pocket: 1,
        title: 'ID. Buzz steering-wheel pocket',
        desc: 'Drops flush into the inductive phone pocket directly in front of the dual USB-C ports, using the factory GSM and GPS signal booster.'
      }
    };

    var readoutTitle = document.getElementById('stageReadoutTitle');
    var readoutDesc = document.getElementById('stageReadoutDesc');
    var explodeSlider = document.getElementById('explodeSlider');
    var explodeValue = document.getElementById('explodeValue');
    var trimBar = document.getElementById('pocketTrimBar');
    var presetBtns = document.querySelectorAll('.stage-preset');
    var tboxToggle = document.getElementById('tboxToggle');
    var resetBtn = document.getElementById('stageResetBtn');

    function applyPreset(name) {
      var p = presetInfo[name];
      if (!p) return;
      state.mode = name;
      state.targetTheta = p.theta;
      state.targetPhi = p.phi;
      state.targetRadius = p.radius;
      state.targetY = p.y;
      state.targetExplode = p.explode;
      state.targetPocket = p.pocket;
      state.userInteracted = true;

      presetBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('data-preset') === name));
      });
      if (explodeSlider) {
        explodeSlider.value = String(Math.round(p.explode * 100));
      }
      if (explodeValue) {
        explodeValue.textContent = Math.round(p.explode * 100) + '%';
      }
      if (readoutTitle) readoutTitle.textContent = p.title;
      if (readoutDesc) readoutDesc.textContent = p.desc;
      if (trimBar) trimBar.hidden = (name !== 'pocket');
    }

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPreset(btn.getAttribute('data-preset'));
      });
    });

    if (explodeSlider) {
      explodeSlider.addEventListener('input', function () {
        var val = Number(explodeSlider.value) / 100;
        state.targetExplode = val;
        state.userInteracted = true;
        if (val > 0.08 && state.targetPocket > 0) {
          state.targetPocket = 0;
          if (trimBar) trimBar.hidden = true;
        }
        if (explodeValue) explodeValue.textContent = explodeSlider.value + '%';
      });
    }

    if (tboxToggle) {
      tboxToggle.addEventListener('change', function () {
        state.showTbox = tboxToggle.checked;
        tboxGroup.visible = state.showTbox;
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        applyPreset('assembled');
        state.userInteracted = false;
      });
    }

    document.querySelectorAll('.trim-swatch-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.trim-swatch-btn').forEach(function (b) {
          b.setAttribute('aria-pressed', 'false');
        });
        btn.setAttribute('aria-pressed', 'true');
        var hex = parseInt(btn.getAttribute('data-hex'), 16);
        trimMat.color.setHex(hex).convertSRGBToLinear();
      });
    });

    // Pointer drag orbit (scroll-safe: no wheel hijacking, touch-action: pan-y)
    canvas.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      state.dragging = true;
      state.userInteracted = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!state.dragging) return;
      var dx = e.clientX - state.lastX;
      var dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetTheta -= dx * 0.0085;
      state.targetPhi = Math.max(0.38, Math.min(1.85, state.targetPhi - dy * 0.0065));
    });

    function endDrag(e) {
      if (!state.dragging) return;
      state.dragging = false;
      if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // Resize observer
    function resize() {
      var w = container.clientWidth || 640;
      var h = container.clientHeight || 500;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Expose tiny test hook for automated verification
    window.__fox3d = {
      applyPreset: applyPreset,
      setExplode: function (v) {
        state.targetExplode = v;
        state.explode = v;
        if (explodeSlider) explodeSlider.value = String(Math.round(v * 100));
        if (explodeValue) explodeValue.textContent = Math.round(v * 100) + '%';
      },
      getState: function () {
        return { mode: state.mode, explode: state.explode, pocket: state.pocketFactor, webgl: true };
      }
    };

    var clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      var dt = Math.min(clock.getDelta(), 0.05);
      var t = clock.elapsedTime;
      var damp = reducedMotion ? 1 : Math.min(1, dt * 6.5);

      // Gentle alive studio drift before user interacts (skipped on reduced-motion)
      if (!reducedMotion && !state.userInteracted && !state.dragging) {
        state.targetTheta = 0.48 + Math.sin(t * 0.42) * 0.22;
      }

      state.theta += (state.targetTheta - state.theta) * damp;
      state.phi += (state.targetPhi - state.phi) * damp;
      state.radius += (state.targetRadius - state.radius) * damp;
      state.currentY += (state.targetY - state.currentY) * damp;
      state.explode += (state.targetExplode - state.explode) * damp;
      state.pocketFactor += (state.targetPocket - state.pocketFactor) * damp;

      // Exploded assembly kinematics along Z
      var ex = state.explode;
      holderGroup.position.z = -ex * 3.4;
      tboxGroup.position.z = ex * 0.35;
      plateGroup.position.z = ex * 4.4;

      // Subtle floating lift when not seated in pocket
      var floatY = (!reducedMotion && state.pocketFactor < 0.1) ? Math.sin(t * 1.1) * 0.12 : 0;
      rootGroup.position.y = floatY;

      // Pocket trim visibility & vertical seating
      pocketGroup.visible = state.pocketFactor > 0.02;
      pocketGroup.position.y = (1 - state.pocketFactor) * -3.5;

      // Spherical camera orbit (extra breathing room on narrow mobile viewports)
      var mobileBoost = camera.aspect < 1.25 ? 4.4 : 0;
      var effRadius = state.radius + mobileBoost;
      var sinPhi = Math.sin(state.phi);
      camera.position.set(
        effRadius * sinPhi * Math.sin(state.theta),
        effRadius * Math.cos(state.phi) + state.currentY,
        effRadius * sinPhi * Math.cos(state.theta)
      );
      camera.lookAt(0, state.currentY * 0.65, ex * 0.4);

      renderer.render(scene, camera);
    }

    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFox3DStage);
  } else {
    initFox3DStage();
  }
})();
