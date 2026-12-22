/* FOX.CZ — Interactions, Scroll Sync, Fit Checker & No-WebGL Fallback
 * Standalone classic script (100% file:// compatible).
 */
(function () {
  'use strict';

  var DEFAULT_HERO_COPY =
    'Czech-made PETG Carbon holder and CNC-engraved aluminium cooling plate that parks your CarlinKit Tbox inside the VW ID. Buzz phone pocket.';

  var DETAIL_COPY = {
    vents: {
      text: 'Roughly 75 real diamond vent openings on the 45-degree face echo the ID. Buzz front bumper and let warm air escape passively.',
      photo: 'assets/7-box.webp'
    },
    grooves: {
      text: 'Left and right keyhole cable grooves route and retain your USB-C lead cleanly so it never pinches when you slide the holder in.',
      photo: 'assets/33-_KRZ8841.webp'
    },
    finger: {
      text: 'A central semi-circular finger cut-out lets you lift the Tbox and cooling plate out in seconds without tools — ideal for service or swapping cars.',
      photo: 'assets/7-box.webp'
    },
    plate: {
      text: 'Thin black lacquered aluminium cooling plate with CNC-engraved VW ID. Buzz silhouette and FOX.CZ lettering draws heat off the Tbox.',
      photo: 'assets/8-alSheet.webp'
    }
  };

  function init() {
    initNavigation();
    initHotspots();
    initFitChecker();
    initStageAndHeroControls();
  }

  /* --------------------------------------------------------------------------
   * Navigation: Dropdown & Mobile Drawer
   * ----------------------------------------------------------------------- */
  function initNavigation() {
    var dropBtn = document.getElementById('more-dropdown-btn');
    var dropMenu = document.getElementById('more-dropdown-menu');
    var burger = document.getElementById('nav-hamburger');
    var drawer = document.getElementById('mobile-drawer');

    if (dropBtn && dropMenu) {
      dropBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dropMenu.classList.toggle('open');
        dropBtn.setAttribute('aria-expanded', String(open));
      });

      document.addEventListener('click', function (e) {
        if (!dropMenu.contains(e.target) && e.target !== dropBtn) {
          dropMenu.classList.remove('open');
          dropBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          dropMenu.classList.remove('open');
          dropBtn.setAttribute('aria-expanded', 'false');
          if (drawer) {
            drawer.classList.remove('open');
            if (burger) burger.setAttribute('aria-expanded', 'false');
          }
        }
      });
    }

    if (burger && drawer) {
      burger.addEventListener('click', function () {
        var open = drawer.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
   * Chapter 5: Coordinated Numbered Hotspots on Installed Dashboard Photo
   * ----------------------------------------------------------------------- */
  function initHotspots() {
    var pins = document.querySelectorAll('.photo-hotspot');
    var items = document.querySelectorAll('.hotspot-item-btn');

    function activate(id) {
      pins.forEach(function (p) {
        p.setAttribute('aria-pressed', p.getAttribute('data-hotspot') === id ? 'true' : 'false');
      });
      items.forEach(function (item) {
        item.setAttribute('aria-pressed', item.getAttribute('data-hotspot') === id ? 'true' : 'false');
      });
    }

    pins.forEach(function (p) {
      p.addEventListener('click', function () {
        activate(p.getAttribute('data-hotspot'));
      });
    });

    items.forEach(function (item) {
      item.addEventListener('click', function () {
        activate(item.getAttribute('data-hotspot'));
      });
    });
  }

  /* --------------------------------------------------------------------------
   * Chapter 10: Live Two-Question Fit Checker & Stripe Order Gate
   * ----------------------------------------------------------------------- */
  function initFitChecker() {
    var carBtns = document.querySelectorAll('[data-car]');
    var boxBtns = document.querySelectorAll('[data-box]');
    var verdictEl = document.getElementById('fit-verdict');
    var stripeBtn = document.getElementById('stripe-order-btn');

    var selectedCar = 'buzz-22-24';
    var selectedBox = 'tbox';

    function updateVerdict() {
      var status = 'ok';
      var title = '';
      var body = '';
      var allowOrder = true;

      if (selectedCar === 'other') {
        status = 'no';
        title = 'Does not fit your car';
        body = 'This holder is shaped specifically for the VW ID. Buzz phone pocket and will not fit other cars.';
        allowOrder = false;
      } else {
        var carLabel = selectedCar === 'buzz-25' ? '2025+ VW ID. Buzz' : '2022–2024 VW ID. Buzz';
        if (selectedBox === 'tbox') {
          status = 'ok';
          title = 'Confirmed fit';
          body = 'Fits your ' + carLabel + ' (short, long, or GTX) and your CarlinKit Tbox without tools.';
          allowOrder = true;
        } else if (selectedBox === 'none') {
          status = 'ok';
          title = 'Fits your Buzz — remember to buy the Tbox separately';
          body = 'The holder and cooling plate fit your ' + carLabel + '. We recommend the CarlinKit Tbox 8 GB / 128 GB model (sold separately).';
          allowOrder = true;
        } else {
          status = 'warn';
          title = 'Not tested with other boxes';
          body = 'Your ' + carLabel + ' pocket matches, but only the CarlinKit CarPlay AI Box (Tbox) is tested to fit our rails and cooling plate.';
          allowOrder = false;
        }
      }

      if (verdictEl) {
        verdictEl.setAttribute('data-status', status);
        verdictEl.innerHTML = '<strong>' + title + '</strong><p>' + body + '</p>';
      }

      if (stripeBtn) {
        stripeBtn.setAttribute('aria-disabled', allowOrder ? 'false' : 'true');
        stripeBtn.tabIndex = allowOrder ? 0 : -1;
        stripeBtn.textContent = allowOrder
          ? 'Order adapter on Stripe'
          : 'Not compatible with this selection';
      }
    }

    carBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedCar = btn.getAttribute('data-car');
        carBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        updateVerdict();
      });
    });

    boxBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedBox = btn.getAttribute('data-box');
        boxBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        updateVerdict();
      });
    });

    if (stripeBtn) {
      stripeBtn.addEventListener('click', function (e) {
        if (stripeBtn.getAttribute('aria-disabled') === 'true') {
          e.preventDefault();
        }
      });
    }

    updateVerdict();
  }

  /* --------------------------------------------------------------------------
   * Three.js 5-Chapter Film Stage + Hero Detail Buttons + Drag/Keyboard Orbit
   * ----------------------------------------------------------------------- */
  function initStageAndHeroControls() {
    var canvas = document.getElementById('fox-canvas');
    var dragZone = document.getElementById('hero-drag-zone');
    var explanationEl = document.getElementById('hero-explanation');
    var fallbackImg = document.getElementById('hero-fallback-img');
    var detailBtns = document.querySelectorAll('.detail-btn');
    var photoStage = document.getElementById('dashboard-photo-stage');
    var leaderSvg = document.getElementById('leader-svg');

    var chapters = [
      document.getElementById('top'),
      document.getElementById('parts'),
      document.getElementById('assembly'),
      document.getElementById('cooling'),
      document.getElementById('installed')
    ];

    var labelPlate = document.getElementById('label-plate');
    var labelTbox = document.getElementById('label-tbox');
    var labelHolder = document.getElementById('label-holder');

    var lines = {
      plate: {
        line: document.getElementById('leader-plate-line'),
        dot: document.getElementById('leader-plate-dot'),
        el: labelPlate
      },
      tbox: {
        line: document.getElementById('leader-tbox-line'),
        dot: document.getElementById('leader-tbox-dot'),
        el: labelTbox
      },
      holder: {
        line: document.getElementById('leader-holder-line'),
        dot: document.getElementById('leader-holder-dot'),
        el: labelHolder
      }
    };

    var sceneCtrl = null;
    if (window.THREE && window.initFoxScene && canvas) {
      sceneCtrl = window.initFoxScene({
        canvas: canvas,
        chapters: chapters,
        onChapterState: function (st) {
          if (photoStage) {
            photoStage.style.opacity = st.dissolve.toFixed(3);
          }
          if (leaderSvg) {
            var showLeaders = window.innerWidth > 960 ? st.explodeVis : 0;
            leaderSvg.style.opacity = showLeaders.toFixed(3);
          }
        },
        onAnchorUpdate: function (anchors) {
          if (!leaderSvg || window.innerWidth <= 960) return;
          var stageRect = leaderSvg.getBoundingClientRect();
          ['plate', 'tbox', 'holder'].forEach(function (key) {
            var item = lines[key];
            var pt = anchors[key];
            if (!item || !item.el || !pt) return;
            var r = item.el.getBoundingClientRect();
            var tx = r.left - stageRect.left - 10;
            var ty = r.top - stageRect.top + 14;
            item.line.setAttribute('x1', pt.x.toFixed(1));
            item.line.setAttribute('y1', pt.y.toFixed(1));
            item.line.setAttribute('x2', tx.toFixed(1));
            item.line.setAttribute('y2', ty.toFixed(1));
            item.dot.setAttribute('cx', pt.x.toFixed(1));
            item.dot.setAttribute('cy', pt.y.toFixed(1));
          });
        }
      });
    }

    if (!sceneCtrl) {
      document.body.classList.add('no-webgl');
      var hint = document.getElementById('drag-hint');
      if (hint) hint.style.display = 'none';
    }

    // Detail macro buttons (work in both 3D WebGL and photo fallback modes)
    var activeDetail = null;
    detailBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-detail');
        if (sceneCtrl) {
          activeDetail = sceneCtrl.setHotspot(key);
        } else {
          activeDetail = activeDetail === key ? null : key;
        }

        detailBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b.getAttribute('data-detail') === activeDetail ? 'true' : 'false');
        });

        if (activeDetail && DETAIL_COPY[activeDetail]) {
          if (explanationEl) explanationEl.textContent = DETAIL_COPY[activeDetail].text;
          if (fallbackImg && !sceneCtrl) {
            fallbackImg.src = DETAIL_COPY[activeDetail].photo;
          }
        } else {
          if (explanationEl) explanationEl.textContent = DEFAULT_HERO_COPY;
          if (fallbackImg && !sceneCtrl) {
            fallbackImg.src = 'assets/9-product.webp';
          }
        }
      });
    });

    // Pointer drag & keyboard rotation (preserves vertical touch scroll)
    if (dragZone && sceneCtrl) {
      var dragging = false;
      var lastX = 0;
      var lastY = 0;

      dragZone.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        try {
          dragZone.setPointerCapture(e.pointerId);
        } catch (err) {}
      });

      dragZone.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - lastX;
        var dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        sceneCtrl.nudgeRotation(dx * 0.0085, dy * 0.0065);
      });

      function stopDrag() {
        dragging = false;
      }
      dragZone.addEventListener('pointerup', stopDrag);
      dragZone.addEventListener('pointercancel', stopDrag);

      dragZone.addEventListener('keydown', function (e) {
        var step = 0.14;
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          sceneCtrl.nudgeRotation(-step, 0);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          sceneCtrl.nudgeRotation(step, 0);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          sceneCtrl.nudgeRotation(0, -step * 0.75);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          sceneCtrl.nudgeRotation(0, step * 0.75);
        } else if (e.key === 'r' || e.key === 'R' || e.key === '0') {
          sceneCtrl.resetRotation();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
