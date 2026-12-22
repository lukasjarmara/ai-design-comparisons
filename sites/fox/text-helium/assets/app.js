/* FOX.CZ Interactive 3D Product Film & Page Logic */
(function () {
  'use strict';

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var forceFallback = /[?&]fallback=1(?:&|$)/.test(window.location.search);

  /* =========================================================
     NAVIGATION: DROPDOWN & MOBILE MENU
     ========================================================= */
  var dropdown = document.querySelector('.nav-dropdown');
  var dropdownBtn = dropdown ? dropdown.querySelector('.nav-dropdown-trigger') : null;
  if (dropdown && dropdownBtn) {
    dropdownBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dropdown.getAttribute('data-open') === 'true';
      dropdown.setAttribute('data-open', open ? 'false' : 'true');
      dropdownBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) {
        dropdown.setAttribute('data-open', 'false');
        dropdownBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dropdown.setAttribute('data-open', 'false');
        dropdownBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var hamburger = document.querySelector('.nav-hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* =========================================================
     CHAPTER 5: COORDINATED HOTSPOTS (works with or without WebGL)
     ========================================================= */
  var hotspotBtns = document.querySelectorAll('.hotspot-item');
  var photoPins = document.querySelectorAll('.photo-pin');
  function setActiveHotspot(id) {
    hotspotBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-hotspot') === id ? 'true' : 'false');
    });
    photoPins.forEach(function (p) {
      p.setAttribute('aria-pressed', p.getAttribute('data-hotspot') === id ? 'true' : 'false');
    });
  }
  hotspotBtns.forEach(function (b) {
    b.addEventListener('click', function () { setActiveHotspot(b.getAttribute('data-hotspot')); });
    b.addEventListener('mouseenter', function () { setActiveHotspot(b.getAttribute('data-hotspot')); });
  });
  photoPins.forEach(function (p) {
    p.addEventListener('click', function () { setActiveHotspot(p.getAttribute('data-hotspot')); });
    p.addEventListener('mouseenter', function () { setActiveHotspot(p.getAttribute('data-hotspot')); });
  });

  /* =========================================================
     FIT CHECKER & ORDER VERDICTS
     ========================================================= */
  var fitState = { car: 'buzz-22', box: 'tbox' };
  var verdictBox = document.getElementById('fit-verdict');
  var verdictTitle = document.getElementById('verdict-title');
  var verdictDesc = document.getElementById('verdict-desc');
  var stripeBtn = document.getElementById('stripe-order-btn');

  function updateFitVerdict() {
    if (!verdictBox || !verdictTitle || !verdictDesc || !stripeBtn) return;
    var isBuzz = fitState.car === 'buzz-22' || fitState.car === 'buzz-25';
    var carLabel = fitState.car === 'buzz-22' ? '2022–24 ID. Buzz' : (fitState.car === 'buzz-25' ? '2025+ ID. Buzz' : 'your vehicle');

    if (!isBuzz) {
      verdictBox.setAttribute('data-status', 'no');
      verdictTitle.textContent = 'Not compatible with other cars';
      verdictDesc.textContent = 'This holder is moulded specifically for the Volkswagen ID. Buzz phone pocket (both 2022–24 and 2025+ versions, LWB, SWB, and GTX). It will not fit other dashboards.';
      stripeBtn.classList.add('is-muted');
      stripeBtn.setAttribute('aria-disabled', 'true');
      return;
    }

    if (fitState.box === 'tbox') {
      verdictBox.setAttribute('data-status', 'fit');
      verdictTitle.textContent = 'Ready to fit your ' + carLabel;
      verdictDesc.textContent = 'Fits your ID. Buzz phone pocket and holds the Carlinkit Tbox snugly with passive cooling. Order includes the PETG Carbon holder and engraved aluminium plate only — Tbox excluded.';
      stripeBtn.classList.remove('is-muted');
      stripeBtn.removeAttribute('aria-disabled');
    } else if (fitState.box === 'none') {
      verdictBox.setAttribute('data-status', 'warn');
      verdictTitle.textContent = 'Fits your ' + carLabel + ' — buy the Tbox separately';
      verdictDesc.textContent = 'We supply only the holder and cooling plate. We recommend picking up the Carlinkit Tbox (8/128GB model) from Amazon, AliExpress, or a local dealer so you have local warranty coverage.';
      stripeBtn.classList.remove('is-muted');
      stripeBtn.removeAttribute('aria-disabled');
    } else {
      verdictBox.setAttribute('data-status', 'warn');
      verdictTitle.textContent = 'Only Carlinkit Tbox has been tested';
      verdictDesc.textContent = 'The holder fits your ' + carLabel + ', but we have only tested and sized it for the Carlinkit CarPlay AI Box (Tbox). Other Android Auto boxes are not verified to fit or cool correctly.';
      stripeBtn.classList.add('is-muted');
      stripeBtn.setAttribute('aria-disabled', 'true');
    }
  }

  document.querySelectorAll('.choice-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-group');
      var value = btn.getAttribute('data-value');
      if (!group || !value) return;
      fitState[group] = value;
      document.querySelectorAll('.choice-btn[data-group="' + group + '"]').forEach(function (sibling) {
        sibling.setAttribute('aria-pressed', sibling === btn ? 'true' : 'false');
      });
      updateFitVerdict();
    });
  });
  updateFitVerdict();

  /* =========================================================
     HERO DETAIL COPY & BUTTON STATE
     ========================================================= */
  var DEFAULT_HERO_COPY = 'Czech-made PETG Carbon holder and black lacquered aluminium cooling plate built for the VW ID. Buzz phone pocket.';
  var DETAIL_VIEWS = {
    vents: {
      copy: 'Roughly 75 real diamond openings cut through the 45° sloping face echo the ID. Buzz bonnet grille and let warm air escape passively.',
      camPos: [0.05, 0.34, 1.38],
      lookAt: [0.0, 0.14, 0.34],
      rot: [0.08, -0.22, 0.0]
    },
    grooves: {
      copy: 'Two keyhole cable grooves let you route the USB-C plug cleanly without pinching or kinking the lead during removal.',
      camPos: [0.58, 0.66, 0.94],
      lookAt: [0.22, 0.25, 0.22],
      rot: [0.05, 0.28, 0.0]
    },
    finger: {
      copy: 'The centered semicircular finger cut-out makes pulling the holder out for service or swapping between vehicles effortless.',
      camPos: [-0.26, 0.72, 1.02],
      lookAt: [0.0, 0.24, 0.22],
      rot: [0.04, 0.08, 0.0]
    },
    plate: {
      copy: 'Thin black lacquered aluminium plate with CNC-engraved silver ID. Buzz silhouette and FOX.CZ lettering draws heat off the Tbox.',
      camPos: [0.16, 1.48, 1.32],
      lookAt: [0.0, 0.08, -0.02],
      rot: [0.0, -0.18, 0.0]
    }
  };

  var activeDetail = null;
  var heroCopyEl = document.getElementById('hero-copy');
  var detailBtns = document.querySelectorAll('.detail-btn');

  function setHeroDetail(key) {
    if (key && activeDetail === key) {
      activeDetail = null;
    } else {
      activeDetail = key || null;
    }
    detailBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-detail') === activeDetail ? 'true' : 'false');
    });
    if (heroCopyEl) {
      heroCopyEl.textContent = activeDetail && DETAIL_VIEWS[activeDetail] ? DETAIL_VIEWS[activeDetail].copy : DEFAULT_HERO_COPY;
    }
  }

  detailBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setHeroDetail(btn.getAttribute('data-detail'));
    });
  });

  /* =========================================================
     WEBGL CHECK & FALLBACK ACTIVATION
     ========================================================= */
  var canvas = document.getElementById('scene-canvas');
  var webglSupported = false;
  if (!forceFallback && window.THREE && canvas) {
    try {
      var testCtx = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      webglSupported = Boolean(testCtx);
    } catch (err) {
      webglSupported = false;
    }
  }

  if (!webglSupported) {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  /* =========================================================
     THREE.JS SCENE SETUP
     ========================================================= */
  var THREE = window.THREE;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    document.documentElement.classList.add('no-webgl');
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  var scene = new THREE.Scene();

  // Environment reflections for realistic black lacquer & PETG sheen
  if (window.FoxRoomEnvironment) {
    var pmrem = new THREE.PMREMGenerator(renderer);
    var envRT = pmrem.fromScene(new window.FoxRoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();
  }

  var camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.05, 30);
  camera.position.set(0.35, 0.92, 2.35);

  // Lighting rig
  var hemi = new THREE.HemisphereLight(0xf6f8fc, 0x3b302a, 0.85);
  scene.add(hemi);

  var keyLight = new THREE.DirectionalLight(0xfff6ea, 2.15);
  keyLight.position.set(2.2, 3.6, 2.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 10;
  keyLight.shadow.camera.left = -1.4;
  keyLight.shadow.camera.right = 1.4;
  keyLight.shadow.camera.top = 1.4;
  keyLight.shadow.camera.bottom = -1.4;
  keyLight.shadow.radius = 4;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  var rimLight = new THREE.DirectionalLight(0xcfe4ff, 1.35);
  rimLight.position.set(-2.6, 1.9, -2.1);
  scene.add(rimLight);

  var fillLight = new THREE.DirectionalLight(0xffdfc2, 0.65);
  fillLight.position.set(-1.5, 0.6, 2.2);
  scene.add(fillLight);

  // Soft contact shadow plane beneath the floating product
  var shadowGeo = new THREE.PlaneGeometry(2.6, 2.6);
  var shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  var sCtx = shadowCanvas.getContext('2d');
  var grad = sCtx.createRadialGradient(128, 128, 12, 128, 128, 120);
  grad.addColorStop(0, 'rgba(18, 10, 4, 0.42)');
  grad.addColorStop(0.55, 'rgba(18, 10, 4, 0.14)');
  grad.addColorStop(1, 'rgba(18, 10, 4, 0.0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 256, 256);
  var shadowTex = new THREE.CanvasTexture(shadowCanvas);
  var contactShadow = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.72, depthWrite: false })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.y = -0.24;
  scene.add(contactShadow);

  /* =========================================================
     PROCEDURAL PBR TEXTURES (PETG CARBON, ENGRAVING, TBOX)
     ========================================================= */
  function createPetgMaps() {
    var size = 512;
    var bumpC = document.createElement('canvas');
    bumpC.width = size; bumpC.height = size;
    var bCtx = bumpC.getContext('2d');
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // Subtle FDM carbon layer lines
    for (var y = 0; y < size; y += 3) {
      var shade = 114 + Math.floor(Math.sin(y * 0.72) * 14 + (Math.random() - 0.5) * 10);
      bCtx.fillStyle = 'rgb(' + shade + ',' + shade + ',' + shade + ')';
      bCtx.fillRect(0, y, size, 2);
    }
    // Fine carbon-fiber speck grain
    var img = bCtx.getImageData(0, 0, size, size);
    var d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var n = (Math.random() - 0.5) * 38;
      var v = Math.max(0, Math.min(255, d[i] + n));
      d[i] = v; d[i + 1] = v; d[i + 2] = v;
    }
    bCtx.putImageData(img, 0, 0);

    var bumpTex = new THREE.CanvasTexture(bumpC);
    bumpTex.wrapS = bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(3, 3);
    return bumpTex;
  }

  var petgBump = createPetgMaps();
  var petgMat = new THREE.MeshStandardMaterial({
    color: 0x1d2025,
    roughness: 0.78,
    metalness: 0.12,
    bumpMap: petgBump,
    bumpScale: 0.0045
  });

  var petgInnerMat = new THREE.MeshStandardMaterial({
    color: 0x17191d,
    roughness: 0.84,
    metalness: 0.1,
    bumpMap: petgBump,
    bumpScale: 0.003
  });

  // Helper: Rounded rectangle THREE.Shape
  function makeRoundedRectShape(w, h, r) {
    var hw = w / 2, hh = h / 2;
    var s = new THREE.Shape();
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

  /* =========================================================
     BUILD 3D HARDWARE PROTAGONIST
     ========================================================= */
  var rigRoot = new THREE.Group();
  scene.add(rigRoot);

  var holderGroup = new THREE.Group();
  var tboxGroup = new THREE.Group();
  var plateGroup = new THREE.Group();

  rigRoot.add(holderGroup);
  rigRoot.add(tboxGroup);
  rigRoot.add(plateGroup);

  // Dimensions (1 unit = 100mm)
  var outerW = 0.94;
  var innerW = 0.836;
  var railW = (outerW - innerW) / 2; // 0.052
  var holderLen = 1.06;
  var floorT = 0.032;

  // 1a. Holder Floor with real circular opening
  var floorShape = makeRoundedRectShape(outerW, holderLen, 0.032);
  var floorHole = new THREE.Path();
  floorHole.absarc(0, -0.05, 0.195, 0, Math.PI * 2, true);
  floorShape.holes.push(floorHole);
  var floorGeo = new THREE.ExtrudeGeometry(floorShape, {
    depth: floorT,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.004,
    bevelThickness: 0.004
  });
  floorGeo.rotateX(-Math.PI / 2);
  var floorMesh = new THREE.Mesh(floorGeo, petgMat);
  floorMesh.position.y = 0;
  floorMesh.castShadow = true;
  floorMesh.receiveShadow = true;
  holderGroup.add(floorMesh);

  // 1b. Tapered Left & Right Side Rails with inner guide lips
  function createRail(side) {
    // Profile in Z-Y plane: z runs -0.53 (open rear entry) to +0.28 (front sloping edge)
    var profile = new THREE.Shape();
    profile.moveTo(-0.53, 0.0);
    profile.lineTo(0.28, 0.0);
    profile.lineTo(0.28, 0.285);
    profile.lineTo(-0.51, 0.175);
    profile.lineTo(-0.53, 0.155);
    profile.closePath();

    var railGeo = new THREE.ExtrudeGeometry(profile, {
      depth: railW,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.005,
      bevelThickness: 0.005
    });
    // rotate so shape X maps to +Z, extrude depth along +X
    railGeo.rotateY(-Math.PI / 2);
    var railMesh = new THREE.Mesh(railGeo, petgMat);
    if (side === 1) {
      railMesh.position.set(outerW / 2, 0.012, 0);
    } else {
      railMesh.position.set(-innerW / 2, 0.012, 0);
    }
    railMesh.castShadow = true;
    railMesh.receiveShadow = true;
    holderGroup.add(railMesh);

    // Inner retaining ledge lip (holds the cooling plate snugly inside)
    var lipShape = new THREE.Shape();
    lipShape.moveTo(-0.51, 0.165);
    lipShape.lineTo(0.25, 0.245);
    lipShape.lineTo(0.25, 0.268);
    lipShape.lineTo(-0.51, 0.188);
    lipShape.closePath();
    var lipGeo = new THREE.ExtrudeGeometry(lipShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelSegments: 1,
      bevelSize: 0.003,
      bevelThickness: 0.003
    });
    lipGeo.rotateY(-Math.PI / 2);
    var lipMesh = new THREE.Mesh(lipGeo, petgInnerMat);
    if (side === 1) {
      lipMesh.position.set(innerW / 2 + 0.002, 0.012, 0);
    } else {
      lipMesh.position.set(-innerW / 2 + 0.026, 0.012, 0);
    }
    holderGroup.add(lipMesh);
  }
  createRail(-1);
  createRail(1);

  // Subtle closed rear stop strip on outer side edges
  [-1, 1].forEach(function (side) {
    var cap = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.042, 0.026),
      petgMat
    );
    cap.position.set(side * (outerW / 2 - 0.034), 0.052, -0.52);
    holderGroup.add(cap);
  });

  // 1c. Sloping 45° Front Vent Face with ~73 REAL diamond openings
  var faceW = outerW;
  var faceH = 0.42;
  var faceT = 0.034;
  var faceShape = makeRoundedRectShape(faceW, faceH, 0.036);

  // 5 staggered rows: 15, 14, 15, 14, 15 = 73 real diamond holes!
  var rowCounts = [15, 14, 15, 14, 15];
  var pitchX = 0.056;
  var pitchY = 0.062;
  var dHalfW = 0.0205;
  var dHalfH = 0.019;
  var startY = ((rowCounts.length - 1) * pitchY) / 2;

  for (var r = 0; r < rowCounts.length; r++) {
    var count = rowCounts[r];
    var cy = startY - r * pitchY + 0.012;
    var rowOffset = -((count - 1) * pitchX) / 2;
    for (var c = 0; c < count; c++) {
      var cx = rowOffset + c * pitchX;
      var hole = new THREE.Path();
      hole.moveTo(cx, cy + dHalfH);
      hole.lineTo(cx + dHalfW, cy);
      hole.lineTo(cx, cy - dHalfH);
      hole.lineTo(cx - dHalfW, cy);
      hole.closePath();
      faceShape.holes.push(hole);
    }
  }

  var faceGeo = new THREE.ExtrudeGeometry(faceShape, {
    depth: faceT,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.0035,
    bevelThickness: 0.0035
  });
  faceGeo.center();
  var faceMesh = new THREE.Mesh(faceGeo, petgMat);
  faceMesh.rotation.x = -Math.PI / 4;
  faceMesh.position.set(0, 0.165, 0.405);
  faceMesh.castShadow = true;
  faceMesh.receiveShadow = true;
  holderGroup.add(faceMesh);

  // 1d. Top lip with centered semicircular finger cut-out + two keyhole cable grooves
  var lipW = outerW;
  var lipD = 0.12;
  var topLipShape = new THREE.Shape();
  var hlW = lipW / 2;
  var fz = lipD / 2;  // front edge joining sloping face
  var bz = -lipD / 2; // inner edge facing Tbox pocket

  topLipShape.moveTo(-hlW, bz);
  // Left keyhole groove at x = -0.285
  topLipShape.lineTo(-0.296, bz);
  topLipShape.lineTo(-0.296, bz + 0.036);
  topLipShape.absarc(-0.285, bz + 0.052, 0.021, Math.PI * 1.18, Math.PI * -0.18, true);
  topLipShape.lineTo(-0.274, bz);
  // Finger notch centered at x = 0 (radius 0.11)
  topLipShape.lineTo(-0.112, bz);
  topLipShape.absarc(0, bz + 0.005, 0.112, Math.PI, 0, true);
  topLipShape.lineTo(0.274, bz);
  // Right keyhole groove at x = +0.285
  topLipShape.lineTo(0.274, bz + 0.036);
  topLipShape.absarc(0.285, bz + 0.052, 0.021, Math.PI * 1.18, Math.PI * -0.18, true);
  topLipShape.lineTo(0.296, bz);
  topLipShape.lineTo(hlW, bz);
  topLipShape.lineTo(hlW, fz);
  topLipShape.lineTo(-hlW, fz);
  topLipShape.closePath();

  var topLipGeo = new THREE.ExtrudeGeometry(topLipShape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.003,
    bevelThickness: 0.003
  });
  topLipGeo.rotateX(Math.PI / 2);
  var topLipMesh = new THREE.Mesh(topLipGeo, petgMat);
  topLipMesh.position.set(0, 0.308, 0.215);
  topLipMesh.castShadow = true;
  topLipMesh.receiveShadow = true;
  holderGroup.add(topLipMesh);

  // Side cheek gussets sealing the triangle under the sloping 45° front face
  [-1, 1].forEach(function (side) {
    var gussetShape = new THREE.Shape();
    gussetShape.moveTo(0.24, 0.0);
    gussetShape.lineTo(0.525, 0.0);
    gussetShape.lineTo(0.26, 0.285);
    gussetShape.closePath();
    var gussetGeo = new THREE.ExtrudeGeometry(gussetShape, { depth: 0.044, bevelEnabled: false });
    gussetGeo.rotateY(-Math.PI / 2);
    var gusset = new THREE.Mesh(gussetGeo, petgMat);
    gusset.position.set(side === 1 ? outerW / 2 - 0.002 : -innerW / 2 + 0.002, 0.012, 0);
    holderGroup.add(gusset);
  });

  // Subtle dark internal floor backing rim below lip to prevent gaps
  var frontApron = new THREE.Mesh(new THREE.BoxGeometry(outerW - 0.01, 0.045, 0.04), petgInnerMat);
  frontApron.position.set(0, 0.028, 0.515);
  holderGroup.add(frontApron);

  /* =========================================================
     2. CARLINKIT TBOX BODY
     ========================================================= */
  var tboxShape = makeRoundedRectShape(0.79, 0.79, 0.16);
  var tboxGeo = new THREE.ExtrudeGeometry(tboxShape, {
    depth: 0.155,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.014,
    bevelThickness: 0.014
  });
  tboxGeo.rotateX(-Math.PI / 2);
  var tboxSideMat = new THREE.MeshStandardMaterial({
    color: 0x17181c,
    roughness: 0.48,
    metalness: 0.18
  });
  var tboxBody = new THREE.Mesh(tboxGeo, tboxSideMat);
  tboxBody.castShadow = true;
  tboxBody.receiveShadow = true;
  tboxGroup.add(tboxBody);

  // Top face of Tbox textured cleanly from embedded 12-carlinkitTbox.webp
  var tboxTopMat = new THREE.MeshStandardMaterial({
    color: 0x1a1c20,
    roughness: 0.34,
    metalness: 0.22
  });
  var tboxTopGeo = new THREE.ShapeGeometry(makeRoundedRectShape(0.77, 0.77, 0.155));
  tboxTopGeo.rotateX(-Math.PI / 2);
  // Normalize UVs 0..1 across shape bounds
  var tPos = tboxTopGeo.attributes.position;
  var tUv = new Float32Array(tPos.count * 2);
  for (var ti = 0; ti < tPos.count; ti++) {
    tUv[ti * 2] = (tPos.getX(ti) + 0.385) / 0.77;
    tUv[ti * 2 + 1] = 1 - (tPos.getZ(ti) + 0.385) / 0.77;
  }
  tboxTopGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));
  var tboxTopMesh = new THREE.Mesh(tboxTopGeo, tboxTopMat);
  tboxTopMesh.position.y = 0.17;
  tboxGroup.add(tboxTopMesh);

  // Load base64 Tbox texture and remove outer white background cleanly
  if (window.FOX_TEXTURES && window.FOX_TEXTURES.tboxWebp) {
    var tboxImg = new Image();
    tboxImg.onload = function () {
      var tc = document.createElement('canvas');
      tc.width = 512; tc.height = 512;
      var ctx = tc.getContext('2d');
      ctx.fillStyle = '#17191d';
      ctx.fillRect(0, 0, 512, 512);
      // Source image has generous white padding around the square Tbox
      var sx = tboxImg.width * 0.255;
      var sy = tboxImg.height * 0.235;
      var sw = tboxImg.width * 0.53;
      var sh = tboxImg.height * 0.53;
      ctx.drawImage(tboxImg, sx, sy, sw, sh, 0, 0, 512, 512);
      var tex = new THREE.CanvasTexture(tc);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      tboxTopMat.color.setHex(0xffffff);
      tboxTopMat.map = tex;
      tboxTopMat.needsUpdate = true;
    };
    tboxImg.src = window.FOX_TEXTURES.tboxWebp;
  }

  // USB-C port detail on front edge of Tbox
  var usbcShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.036, 0.025),
    new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.35, metalness: 0.7 })
  );
  usbcShell.position.set(0, 0.075, 0.402);
  tboxGroup.add(usbcShell);

  // Position Tbox cleanly inside holder
  var tboxRestPos = new THREE.Vector3(0, 0.044, -0.105);
  tboxGroup.position.copy(tboxRestPos);

  /* =========================================================
     3. BLACK LACQUERED ALUMINIUM PLATE WITH SILVER ENGRAVING
     ========================================================= */
  var plateW = 0.818;
  var plateH = 0.818;
  var plateT = 0.015;
  var plateEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xcad1d8,
    metalness: 0.92,
    roughness: 0.26
  });
  var plateTopMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b0e14,
    metalness: 0.28,
    roughness: 0.34,
    clearcoat: 0.36,
    clearcoatRoughness: 0.22
  });
  var plateBottomMat = new THREE.MeshStandardMaterial({
    color: 0x9aa2ab,
    metalness: 0.88,
    roughness: 0.32
  });

  var plateGeo = new THREE.BoxGeometry(plateW, plateT, plateH);
  var plateMesh = new THREE.Mesh(plateGeo, [
    plateEdgeMat, plateEdgeMat, plateTopMat, plateBottomMat, plateEdgeMat, plateEdgeMat
  ]);
  plateMesh.castShadow = true;
  plateMesh.receiveShadow = true;
  plateGroup.add(plateMesh);

  // Composite exact 0-engrave line art + FOX.CZ lettering into Albedo, Metalness, Roughness & Bump maps
  function buildEngravedPlateMaps(img) {
    var S = 1024;
    var maskC = document.createElement('canvas');
    maskC.width = S; maskC.height = S;
    var mCtx = maskC.getContext('2d');
    mCtx.fillStyle = '#000000';
    mCtx.fillRect(0, 0, S, S);
    // Draw engraving slightly padded to match 8-alSheet.webp margins
    var padX = S * 0.085;
    var padY = S * 0.105;
    var drawW = S - padX * 2;
    var drawH = drawW * (img.height / img.width);
    mCtx.drawImage(img, padX, padY, drawW, drawH);

    // Draw FOX.CZ lettering inside the front license plate rectangle
    var plateCenterY = padY + drawH * 0.728;
    mCtx.fillStyle = '#ffffff';
    mCtx.textAlign = 'center';
    mCtx.textBaseline = 'middle';
    mCtx.font = '800 44px "Anybody Variable", "Arial Black", sans-serif';
    mCtx.fillText('FOX.CZ', S / 2, plateCenterY);

    var maskData = mCtx.getImageData(0, 0, S, S).data;

    var albedoC = document.createElement('canvas');
    albedoC.width = S; albedoC.height = S;
    var aCtx = albedoC.getContext('2d');
    var aImg = aCtx.createImageData(S, S);

    var metalC = document.createElement('canvas');
    metalC.width = S; metalC.height = S;
    var mtCtx = metalC.getContext('2d');
    var mtImg = mtCtx.createImageData(S, S);

    var roughC = document.createElement('canvas');
    roughC.width = S; roughC.height = S;
    var rCtx = roughC.getContext('2d');
    var rImg = rCtx.createImageData(S, S);

    var bumpC = document.createElement('canvas');
    bumpC.width = S; bumpC.height = S;
    var bCtx = bumpC.getContext('2d');
    var bImg = bCtx.createImageData(S, S);

    for (var i = 0; i < maskData.length; i += 4) {
      var t = maskData[i] / 255; // 0 = black lacquer, 1 = brushed silver engraving
      // Subtle anodized blue-black grain
      var grain = ((i * 2654435761) >>> 24) / 255 * 6 - 3;

      aImg.data[i] = Math.min(255, Math.max(0, 8 + t * 222 + grain));
      aImg.data[i + 1] = Math.min(255, Math.max(0, 11 + t * 224 + grain));
      aImg.data[i + 2] = Math.min(255, Math.max(0, 18 + t * 222 + grain));
      aImg.data[i + 3] = 255;

      var mv = Math.round((0.18 + t * 0.78) * 255);
      mtImg.data[i] = mtImg.data[i + 1] = mtImg.data[i + 2] = mv;
      mtImg.data[i + 3] = 255;

      var rv = Math.round((0.36 + t * 0.12) * 255);
      rImg.data[i] = rImg.data[i + 1] = rImg.data[i + 2] = rv;
      rImg.data[i + 3] = 255;

      var bv = Math.round((1 - t * 0.72) * 255);
      bImg.data[i] = bImg.data[i + 1] = bImg.data[i + 2] = bv;
      bImg.data[i + 3] = 255;
    }

    aCtx.putImageData(aImg, 0, 0);
    mtCtx.putImageData(mtImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);
    bCtx.putImageData(bImg, 0, 0);

    var aTex = new THREE.CanvasTexture(albedoC);
    aTex.colorSpace = THREE.SRGBColorSpace;
    aTex.anisotropy = 4;

    plateTopMat.color.setHex(0xffffff);
    plateTopMat.map = aTex;
    plateTopMat.metalnessMap = new THREE.CanvasTexture(metalC);
    plateTopMat.roughnessMap = new THREE.CanvasTexture(roughC);
    plateTopMat.bumpMap = new THREE.CanvasTexture(bumpC);
    plateTopMat.bumpScale = 0.005;
    plateTopMat.needsUpdate = true;
  }

  if (window.FOX_TEXTURES && window.FOX_TEXTURES.engravePng) {
    var engImg = new Image();
    engImg.onload = function () { buildEngravedPlateMaps(engImg); };
    engImg.src = window.FOX_TEXTURES.engravePng;
  }

  var plateRestPos = new THREE.Vector3(0, 0.228, -0.105);
  plateGroup.position.copy(plateRestPos);

  /* =========================================================
     4. THERMAL CUTAWAY OVERLAY & AIRFLOW PATHS (CHAPTER 4)
     ========================================================= */
  var thermalGroup = new THREE.Group();
  rigRoot.add(thermalGroup);

  // Heat glow sheet resting on plate during Chapter 4
  var heatCanvas = document.createElement('canvas');
  heatCanvas.width = 256; heatCanvas.height = 256;
  var hCtx = heatCanvas.getContext('2d');
  var hGrad = hCtx.createRadialGradient(128, 128, 14, 128, 128, 130);
  hGrad.addColorStop(0, 'rgba(255, 86, 24, 0.92)');
  hGrad.addColorStop(0.45, 'rgba(245, 178, 52, 0.62)');
  hGrad.addColorStop(0.8, 'rgba(48, 138, 255, 0.28)');
  hGrad.addColorStop(1, 'rgba(48, 138, 255, 0.0)');
  hCtx.fillStyle = hGrad;
  hCtx.fillRect(0, 0, 256, 256);
  var heatTex = new THREE.CanvasTexture(heatCanvas);

  var heatPlateMat = new THREE.MeshBasicMaterial({
    map: heatTex,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  var heatPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), heatPlateMat);
  heatPlate.rotation.x = -Math.PI / 2;
  heatPlate.position.set(0, 0.246, -0.105);
  thermalGroup.add(heatPlate);

  // Curved airflow ribbons entering from underside/floor hole and venting out front diamonds
  var airCurves = [];
  var airMeshes = [];
  var airParticles = [];
  var laneXs = [-0.28, -0.14, 0.0, 0.14, 0.28];
  laneXs.forEach(function (lx, idx) {
    var curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(lx * 0.48, -0.16, -0.06),
      new THREE.Vector3(lx * 0.72, 0.05, 0.04),
      new THREE.Vector3(lx * 0.94, 0.19, 0.24),
      new THREE.Vector3(lx, 0.31, 0.46),
      new THREE.Vector3(lx * 1.08, 0.56, 0.64)
    ]);
    airCurves.push(curve);

    var tubeGeo = new THREE.TubeGeometry(curve, 36, 0.0085, 8, false);
    // Vertex color gradient: cool blue -> warm amber -> orange
    var posAttr = tubeGeo.attributes.position;
    var colors = new Float32Array(posAttr.count * 3);
    var cCool = new THREE.Color(0x3288ff);
    var cWarm = new THREE.Color(0xf5b73b);
    var cHot = new THREE.Color(0xf05a1f);
    var tmpC = new THREE.Color();
    for (var vi = 0; vi < posAttr.count; vi++) {
      var py = posAttr.getY(vi);
      var t = Math.max(0, Math.min(1, (py + 0.14) / 0.66));
      if (t < 0.5) {
        tmpC.copy(cCool).lerp(cWarm, t * 2);
      } else {
        tmpC.copy(cWarm).lerp(cHot, (t - 0.5) * 2);
      }
      colors[vi * 3] = tmpC.r;
      colors[vi * 3 + 1] = tmpC.g;
      colors[vi * 3 + 2] = tmpC.b;
    }
    tubeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    var tubeMat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var tube = new THREE.Mesh(tubeGeo, tubeMat);
    thermalGroup.add(tube);
    airMeshes.push(tubeMat);

    // Animated pulse dot along each curve
    var pMat = new THREE.MeshBasicMaterial({
      color: 0xffd07a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), pMat);
    thermalGroup.add(pMesh);
    airParticles.push({ mesh: pMesh, mat: pMat, curve: curve, phase: idx * 0.2 });
  });

  /* =========================================================
     DRAG & KEYBOARD ROTATION (CHAPTER 1)
     ========================================================= */
  var userRotX = 0;
  var userRotY = 0;
  var targetRotX = 0;
  var targetRotY = 0;
  var isDragging = false;
  var lastPX = 0, lastPY = 0;

  canvas.addEventListener('pointerdown', function (e) {
    if (currentChapterProgress() > 0.72) return;
    isDragging = true;
    lastPX = e.clientX;
    lastPY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!isDragging) return;
    var dx = e.clientX - lastPX;
    var dy = e.clientY - lastPY;
    lastPX = e.clientX;
    lastPY = e.clientY;
    targetRotY += dx * 0.0085;
    targetRotX = Math.max(-0.55, Math.min(0.68, targetRotX + dy * 0.0065));
  });

  function endDrag() { isDragging = false; }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('keydown', function (e) {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
    if (currentChapterProgress() > 0.75) return;
    if (e.key === 'ArrowLeft') targetRotY -= 0.14;
    else if (e.key === 'ArrowRight') targetRotY += 0.14;
    else if (e.key === 'ArrowUp') targetRotX = Math.max(-0.55, targetRotX - 0.1);
    else if (e.key === 'ArrowDown') targetRotX = Math.min(0.68, targetRotX + 0.1);
  });

  /* =========================================================
     SCROLL CHOREOGRAPHY HELPERS
     ========================================================= */
  var chHero = document.getElementById('hero');
  var chParts = document.getElementById('parts');
  var chAssembly = document.getElementById('assembly');
  var chNight = document.getElementById('cooling');
  var chYellow = document.getElementById('installed');
  var installedPhotoStage = document.getElementById('installed-photo-stage');
  var leaderSvg = document.getElementById('leader-svg');
  var lblPlate = document.getElementById('lbl-plate');
  var lblTbox = document.getElementById('lbl-tbox');
  var lblHolder = document.getElementById('lbl-holder');

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function smoothstep(t) { t = clamp01(t); return t * t * (3 - 2 * t); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Normalized 0..1 progress across a chapter section relative to viewport top
  function sectionProgress(el) {
    if (!el) return 0;
    var r = el.getBoundingClientRect();
    var scrollable = Math.max(1, r.height - window.innerHeight);
    return clamp01(-r.top / scrollable);
  }

  // Transition progress as a section enters from below (0 when top at bottom of viewport, 1 when top hits 0)
  function entryProgress(el) {
    if (!el) return 0;
    var r = el.getBoundingClientRect();
    return clamp01(1 - r.top / Math.max(1, window.innerHeight));
  }

  function currentChapterProgress() {
    return sectionProgress(chHero);
  }

  // Smoothly interpolated state
  var curCamPos = new THREE.Vector3(0.32, 0.92, 2.38);
  var curLookAt = new THREE.Vector3(-0.08, 0.08, 0.0);
  var curRigPos = new THREE.Vector3(0.28, -0.02, 0);
  var curRigRot = new THREE.Vector3(0.18, -0.58, 0.06);
  var curScale = 1.08;
  var curThermal = 0;

  var tmpVec = new THREE.Vector3();
  var targetCamPos = new THREE.Vector3();
  var targetLookAt = new THREE.Vector3();
  var targetRigPos = new THREE.Vector3();
  var targetRigRot = new THREE.Vector3();

  // Project a 3D point inside a part group to 2D viewport pixels
  function projectWorld(group, lx, ly, lz) {
    tmpVec.set(lx, ly, lz);
    group.localToWorld(tmpVec);
    tmpVec.project(camera);
    return {
      x: (tmpVec.x * 0.5 + 0.5) * window.innerWidth,
      y: (-tmpVec.y * 0.5 + 0.5) * window.innerHeight
    };
  }

  function updateLeaderLine(lineEl, dotEl, labelEl, p3, isMobile, sideX, offsetY) {
    if (!lineEl || !dotEl || !labelEl) return;
    dotEl.setAttribute('cx', p3.x.toFixed(1));
    dotEl.setAttribute('cy', p3.y.toFixed(1));

    var targetX = isMobile ? sideX : Math.max(40, Math.min(window.innerWidth - 260, p3.x + sideX));
    var targetY = Math.max(120, Math.min(window.innerHeight - 90, p3.y + offsetY));
    var elbowX = isMobile ? (p3.x + targetX) * 0.5 : (sideX > 0 ? targetX - 18 : targetX + 18);

    lineEl.setAttribute('points', p3.x.toFixed(1) + ',' + p3.y.toFixed(1) + ' ' + elbowX.toFixed(1) + ',' + targetY.toFixed(1) + ' ' + targetX.toFixed(1) + ',' + targetY.toFixed(1));

    labelEl.style.left = (sideX > 0 || isMobile ? targetX + 8 : targetX - 246) + 'px';
    labelEl.style.top = targetY + 'px';
  }

  function onResize() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', onResize);

  var clock = new THREE.Clock();

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    var elapsed = clock.getElapsedTime();
    var isMobile = window.innerWidth <= 720;

    // Determine active chapter transition weights
    var eParts = entryProgress(chParts);
    var sParts = sectionProgress(chParts);
    var eAsm = entryProgress(chAssembly);
    var sAsm = sectionProgress(chAssembly);
    var eNight = entryProgress(chNight);
    var sNight = sectionProgress(chNight);
    var eYellow = entryProgress(chYellow);
    var sYellow = sectionProgress(chYellow);

    // Enable drag interaction primarily in Chapter 1
    var heroInteractive = eParts < 0.35;
    canvas.classList.toggle('is-interactive', heroInteractive);

    // Clear active macro detail once user scrolls down into chapter 2
    if (activeDetail && eParts > 0.45) {
      setHeroDetail(null);
    }

    // ---- 1. HERO DEFAULT POSE ----
    var heroX = isMobile ? 0.0 : 0.46;
    var heroY = isMobile ? 0.14 : -0.02;
    var heroScale = isMobile ? 0.62 : 0.94;

    if (activeDetail && DETAIL_VIEWS[activeDetail]) {
      var dv = DETAIL_VIEWS[activeDetail];
      targetCamPos.set(dv.camPos[0], dv.camPos[1], dv.camPos[2] * (isMobile ? 1.28 : 1.0));
      targetLookAt.set(dv.lookAt[0], dv.lookAt[1], dv.lookAt[2]);
      targetRigPos.set(0, 0, 0);
      targetRigRot.set(dv.rot[0] + userRotX * 0.4, dv.rot[1] + userRotY * 0.4, dv.rot[2]);
    } else {
      targetCamPos.set(isMobile ? 0.12 : 0.36, isMobile ? 1.02 : 0.94, isMobile ? 2.75 : 2.38);
      targetLookAt.set(0.0, 0.06, 0.0);
      targetRigPos.set(heroX, heroY + (prefersReduced ? 0 : Math.sin(elapsed * 1.1) * 0.015), 0.0);
      targetRigRot.set(0.18 + userRotX, -0.58 + userRotY, 0.05);
    }
    var targetScale = heroScale;
    var targetPlateY = plateRestPos.y;
    var targetPlateZ = plateRestPos.z;
    var targetTboxY = tboxRestPos.y;
    var targetTboxZ = tboxRestPos.z;
    var targetThermal = 0;
    var leaderAlpha = 0;
    var photoDissolve = 0;
    var shadowAlpha = 0.72;
    var canvasOpacity = 1;

    // ---- 2. COOL PAPER EXPLODED VIEW ----
    if (eParts > 0) {
      var w2 = smoothstep(eParts);
      var explodeAmt = smoothstep(clamp01((sParts + 0.25) * 1.05)) * (1 - smoothstep(clamp01(eAsm * 1.15)));
      targetRigPos.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.32, isMobile ? -0.18 : -0.18, 0), w2);
      targetRigRot.lerp(new THREE.Vector3(0.24, -0.52, 0.02), w2);
      targetCamPos.lerp(new THREE.Vector3(isMobile ? 0.2 : 0.54, isMobile ? 1.18 : 1.12, isMobile ? 3.35 : 2.95), w2);
      targetLookAt.lerp(new THREE.Vector3(0.04, 0.18, 0), w2);
      targetScale = lerp(targetScale, isMobile ? 0.62 : 0.84, w2);

      targetPlateY = lerp(plateRestPos.y, plateRestPos.y + 0.58, explodeAmt);
      targetTboxY = lerp(tboxRestPos.y, tboxRestPos.y + 0.28, explodeAmt);
      shadowAlpha = lerp(shadowAlpha, 0.28, w2);
      leaderAlpha = clamp01((explodeAmt - 0.15) * 1.5);
    }

    // ---- 3. PALE ASSEMBLY (model on left, text on right) ----
    if (eAsm > 0) {
      var w3 = smoothstep(eAsm);
      // Slide progress: 0 = plate hovering above box behind holder; 1 = both seated flush inside holder!
      var plateDrop = smoothstep(clamp01(sAsm * 2.1));
      var slideIn = smoothstep(clamp01((sAsm - 0.22) * 1.45));

      targetRigPos.lerp(new THREE.Vector3(isMobile ? 0.0 : -0.56, isMobile ? 0.24 : -0.02, 0), w3);
      targetRigRot.lerp(new THREE.Vector3(0.16, 0.56, -0.03), w3);
      targetCamPos.lerp(new THREE.Vector3(isMobile ? -0.12 : -0.14, isMobile ? 1.02 : 0.94, isMobile ? 3.15 : 2.72), w3);
      targetLookAt.lerp(new THREE.Vector3(isMobile ? 0.0 : -0.12, 0.08, 0), w3);
      targetScale = lerp(targetScale, isMobile ? 0.64 : 0.82, w3);

      // Keep separated while entering assembly, then drop plate on Tbox and slide both in
      var startZ = -0.78;
      var asmTboxZ = lerp(startZ, tboxRestPos.z, slideIn);
      var asmPlateY = lerp(plateRestPos.y + 0.24, plateRestPos.y, plateDrop);
      var asmPlateZ = lerp(startZ, plateRestPos.z, slideIn);

      targetTboxY = lerp(targetTboxY, tboxRestPos.y, w3);
      targetTboxZ = lerp(targetTboxZ, asmTboxZ, w3);
      targetPlateY = lerp(targetPlateY, asmPlateY, w3);
      targetPlateZ = lerp(targetPlateZ, asmPlateZ, w3);
      shadowAlpha = lerp(shadowAlpha, 0.36, w3);
    }

    // ---- 4. NIGHT THERMAL CUTAWAY (text on left, cutaway on right) ----
    if (eNight > 0) {
      var w4 = smoothstep(eNight);
      targetRigPos.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.56, isMobile ? 0.24 : -0.06, 0), w4);
      targetRigRot.lerp(new THREE.Vector3(0.14, -0.68, 0.0), w4);
      targetCamPos.lerp(new THREE.Vector3(isMobile ? 0.12 : 0.36, isMobile ? 0.94 : 0.82, isMobile ? 3.05 : 2.52), w4);
      targetLookAt.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.14, 0.1, 0.06), w4);
      targetScale = lerp(targetScale, isMobile ? 0.64 : 0.86, w4);

      targetTboxY = lerp(targetTboxY, tboxRestPos.y, w4);
      targetTboxZ = lerp(targetTboxZ, tboxRestPos.z, w4);
      targetPlateY = lerp(targetPlateY, plateRestPos.y, w4);
      targetPlateZ = lerp(targetPlateZ, plateRestPos.z, w4);
      targetThermal = w4 * (1 - smoothstep(clamp01(eYellow * 1.4)));
      shadowAlpha = lerp(shadowAlpha, 0.08, w4);
    }

    // ---- 5. DASH YELLOW INSTALLED DISSOLVE ----
    if (eYellow > 0) {
      var w5 = smoothstep(eYellow);
      // Pose matches 31-ads.webp dashboard perspective: front vent face tilted forward/left
      targetRigPos.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.44, isMobile ? 0.24 : -0.04, 0), w5);
      targetRigRot.lerp(new THREE.Vector3(0.28, -0.34, 0.12), w5);
      targetCamPos.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.32, isMobile ? 1.1 : 0.88, isMobile ? 2.75 : 2.25), w5);
      targetLookAt.lerp(new THREE.Vector3(isMobile ? 0.0 : 0.24, 0.08, 0.14), w5);
      targetScale = lerp(targetScale, isMobile ? 0.66 : 0.92, w5);

      photoDissolve = smoothstep(clamp01((sYellow + 0.05) * 2.1));
      canvasOpacity = 1 - smoothstep(clamp01((sYellow - 0.02) * 2.6));
      shadowAlpha = lerp(shadowAlpha, 0.0, w5);
    }

    // Smooth damping
    var damp = prefersReduced ? 1.0 : 0.11;
    userRotX = lerp(userRotX, targetRotX, damp);
    userRotY = lerp(userRotY, targetRotY, damp);

    curCamPos.lerp(targetCamPos, damp);
    curLookAt.lerp(targetLookAt, damp);
    curRigPos.lerp(targetRigPos, damp);
    curRigRot.lerp(targetRigRot, damp);
    curScale = lerp(curScale, targetScale, damp);
    curThermal = lerp(curThermal, targetThermal, damp);

    camera.position.copy(curCamPos);
    camera.lookAt(curLookAt);
    rigRoot.position.copy(curRigPos);
    rigRoot.rotation.set(curRigRot.x, curRigRot.y, curRigRot.z);
    rigRoot.scale.setScalar(curScale);

    plateGroup.position.y = lerp(plateGroup.position.y, targetPlateY, damp);
    plateGroup.position.z = lerp(plateGroup.position.z, targetPlateZ, damp);
    tboxGroup.position.y = lerp(tboxGroup.position.y, targetTboxY, damp);
    tboxGroup.position.z = lerp(tboxGroup.position.z, targetTboxZ, damp);

    contactShadow.material.opacity = lerp(contactShadow.material.opacity, shadowAlpha, damp);
    contactShadow.position.x = curRigPos.x;
    contactShadow.position.y = curRigPos.y - 0.24;

    // Thermal overlay & pulsing airflow dots
    heatPlateMat.opacity = curThermal * 0.88;
    airMeshes.forEach(function (m) { m.opacity = curThermal * 0.72; });
    airParticles.forEach(function (ap) {
      var u = prefersReduced ? 0.5 : (elapsed * 0.48 + ap.phase) % 1;
      ap.curve.getPointAt(u, ap.mesh.position);
      ap.mat.opacity = curThermal * Math.sin(u * Math.PI) * 0.95;
    });

    // Yellow chapter dashboard photo dissolve
    if (installedPhotoStage) {
      installedPhotoStage.style.opacity = photoDissolve.toFixed(3);
      var sc = lerp(1.04, 1.0, photoDissolve);
      installedPhotoStage.style.transform = 'scale(' + sc.toFixed(4) + ')';
    }
    canvas.style.opacity = canvasOpacity.toFixed(3);

    renderer.render(scene, camera);

    // Project real-time SVG leader lines during Chapter 2 exploded view
    if (leaderSvg) {
      leaderSvg.style.opacity = leaderAlpha.toFixed(3);
      if (lblPlate) lblPlate.style.opacity = leaderAlpha.toFixed(3);
      if (lblTbox) lblTbox.style.opacity = leaderAlpha.toFixed(3);
      if (lblHolder) lblHolder.style.opacity = leaderAlpha.toFixed(3);

      if (leaderAlpha > 0.02) {
        var pPlate = projectWorld(plateGroup, 0.32, 0.01, -0.05);
        var pTbox = projectWorld(tboxGroup, -0.32, 0.09, -0.05);
        var pHolder = projectWorld(holderGroup, 0.34, 0.14, 0.28);

        if (isMobile) {
          updateLeaderLine(
            document.getElementById('ln-plate'),
            document.getElementById('dt-plate'),
            lblPlate, pPlate, true, window.innerWidth * 0.52, -32
          );
          updateLeaderLine(
            document.getElementById('ln-tbox'),
            document.getElementById('dt-tbox'),
            lblTbox, pTbox, true, 16, -4
          );
          updateLeaderLine(
            document.getElementById('ln-holder'),
            document.getElementById('dt-holder'),
            lblHolder, pHolder, true, window.innerWidth * 0.48, 36
          );
        } else {
          updateLeaderLine(
            document.getElementById('ln-plate'),
            document.getElementById('dt-plate'),
            lblPlate, pPlate, false, 150, -28
          );
          updateLeaderLine(
            document.getElementById('ln-tbox'),
            document.getElementById('dt-tbox'),
            lblTbox, pTbox, false, -170, 0
          );
          updateLeaderLine(
            document.getElementById('ln-holder'),
            document.getElementById('dt-holder'),
            lblHolder, pHolder, false, 160, 26
          );
        }
      }
    }
  }

  requestAnimationFrame(renderFrame);
})();
