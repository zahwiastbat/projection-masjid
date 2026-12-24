/* ==========================================================================
   Masjid At Thohir — "Harmoni Dua Simpul"
   Interactive Projection Mapping Simulator (GSAP 3 + Canvas + Web Audio)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Storyboard & Actual Asset Manifest (matched to ./assets/ filenames)
     ------------------------------------------------------------------------ */
  const FRAMES = [
    {
      id: 1,
      src: './assets/frame_1.jpg',
      act: 1,
      actLabel: 'Babak I · Tawhid',
      actFull: 'Babak I — Tawhid',
      title: 'Keheningan Awal',
      transitionLabel: 'Fade in lambat',
      duration: 5,
      choreography: 'fadeSlow',
      desc: 'Fasad Masjid At Thohir dalam keheningan gelap; siluet arsitektur mulai samar terlihat dari kegelapan malam.'
    },
    {
      id: 2,
      src: './assets/frame_2.jpg',
      act: 1,
      actLabel: 'Babak I · Tawhid',
      actFull: 'Babak I — Tawhid',
      title: 'Cahaya Merambat',
      transitionLabel: 'Vertical light sweep',
      duration: 6,
      choreography: 'verticalSweep',
      desc: 'Cahaya putih-perak dan sedikit pendar hangat mulai menerangi pilar, kubah utama, dan pintu masuk, membentuk kesan khusyuk dan kokoh.'
    },
    {
      id: 3,
      src: './assets/frame_3.jpg',
      act: 1,
      actLabel: 'Babak I · Tawhid',
      actFull: 'Babak I — Tawhid',
      title: 'Titik Pusat di Kubah',
      transitionLabel: 'Radial pulse & mandala',
      duration: 6,
      choreography: 'domePulse',
      desc: 'Titik cahaya terang muncul dan memancar di pusat kubah utama, membentuk pola mandala geometri Islam yang dikelilingi halo lembut.'
    },
    {
      id: 4,
      src: './assets/frame_4.jpg',
      act: 1,
      actLabel: 'Babak I · Tawhid',
      actFull: 'Babak I — Tawhid',
      title: 'Tirai Cahaya Girih',
      transitionLabel: 'Tirai cahaya membuka',
      duration: 6,
      choreography: 'curtainOpen',
      desc: 'Pola garis girih (geometri Islam) mulai merayap turun mengisi seluruh lekuk kubah, dinding, dan menara dengan aksen keemasan presisi.'
    },
    {
      id: 5,
      src: './assets/frame_5.jpg',
      act: 1,
      actLabel: 'Babak I · Tawhid',
      actFull: 'Babak I — Tawhid',
      title: 'Puncak Tawhid',
      transitionLabel: 'Bloom & crossfade',
      duration: 6,
      choreography: 'bloomPeak',
      desc: 'Seluruh fasad masjid dipenuhi jalinan geometri keemasan yang hangat namun tetap khusyuk, menegaskan kemegahan hubungan vertikal kepada Sang Pencipta.'
    },
    {
      id: 6,
      src: './assets/frame_6.jpg',
      act: 1,
      actLabel: 'Babak I · Jeda',
      actFull: 'Babak I — Tawhid (Jeda)',
      title: 'Jeda Kontemplasi',
      transitionLabel: 'Slow dimming',
      duration: 4,
      choreography: 'slowDim',
      desc: 'Cahaya meredup kembali ke siluet gelap yang tenang sebagai jeda kontemplasi sebelum memasuki babak berikutnya.'
    },
    {
      id: 7,
      src: './assets/frame_7.jpg',
      act: 2,
      actLabel: 'Babak II · Infitah',
      actFull: 'Babak II — Infitah',
      title: 'Lentera Pintu Utama',
      transitionLabel: 'Fade in hangat',
      duration: 4,
      choreography: 'warmFade',
      desc: 'Siluet masjid kembali hadir dalam keheningan awal, siap menerima transformasi cahaya hangat baru dari pintu utama.'
    },
    {
      id: 8,
      src: './assets/frame_8.jpg',
      act: 2,
      actLabel: 'Babak II · Infitah',
      actFull: 'Babak II — Infitah',
      title: 'Mekar Menyapu Fasad',
      transitionLabel: 'Tirai cahaya menyapu',
      duration: 6,
      choreography: 'curtainOpen',
      desc: 'Pola ornamen keemasan mulai mekar dan menyebar secara merata ke seluruh kubah dan menara, memancarkan aura kehangatan.'
    },
    {
      id: 9,
      src: './assets/frame_9.jpg',
      act: 2,
      actLabel: 'Babak II · Infitah',
      actFull: 'Babak II — Infitah',
      title: 'Puncak Infitah',
      transitionLabel: 'Bloom & pulse hangat',
      duration: 7,
      choreography: 'bloomPeak',
      desc: 'Puncak energi Babak II; fasad menyala dengan motif organik dan ornamen amber-emas dinamis, melambangkan iman yang mekar menjadi kasih sayang.'
    },
    {
      id: 10,
      src: './assets/frame_10.jpg',
      act: 2,
      actLabel: 'Babak II · Infitah',
      actFull: 'Babak II — Infitah',
      title: 'Selimut Emas Persaudaraan',
      transitionLabel: 'Crossfade lembut',
      duration: 6,
      choreography: 'softCrossfade',
      desc: 'Cahaya emas terang menyelimuti seluruh arsitektur masjid dengan keseimbangan detail yang agung, ramah, dan merangkul.'
    },
    {
      id: 11,
      src: './assets/frame_11.jpg',
      act: 3,
      actLabel: 'Babak III · Istiqamah',
      actFull: 'Babak III — Istiqamah',
      title: 'Sapuan Indigo & Emas',
      transitionLabel: 'Sapuan warna gradien',
      duration: 7,
      choreography: 'gradientSweep',
      desc: 'Pergerakan cahaya melambat dan berubah palet menjadi biru indigo beraksen hangat—menyeimbangkan kedalaman spiritual dan kehangatan manusiawi.'
    },
    {
      id: 12,
      src: './assets/frame_12.jpg',
      act: 3,
      actLabel: 'Babak III · Istiqamah',
      actFull: 'Babak III — Istiqamah',
      title: 'Inner Luminescence',
      transitionLabel: 'Ambient glow expand',
      duration: 8,
      choreography: 'innerLuminescence',
      desc: 'Puncak harmoni; seluruh fasad memancarkan cahaya dari dalam dindingnya dalam paduan biru, ungu lembut, dan emas sebagai mercusuar kedamaian.'
    },
    {
      id: 13,
      src: './assets/frame1_3.jpg',
      act: 3,
      actLabel: 'Babak III · Penutup',
      actFull: 'Babak III — Istiqamah (Penutup)',
      title: 'Damai dalam Keheningan',
      transitionLabel: 'Fade out tenang',
      duration: 6,
      choreography: 'slowDimFinal',
      desc: 'Cahaya perlahan mereda kembali ke siluet tenang Masjid At Thohir di bawah malam, meninggalkan kesan damai dan kontemplatif.'
    }
  ];

  const ACT_PALETTES = {
    1: [
      [236, 244, 255],
      [188, 208, 245],
      [255, 255, 255]
    ],
    2: [
      [255, 210, 122],
      [245, 166, 56],
      [255, 236, 200],
      [126, 214, 165]
    ],
    3: [
      [158, 178, 255],
      [212, 162, 255],
      [255, 224, 160],
      [130, 210, 255]
    ]
  };

  /* ------------------------------------------------------------------------
     2. DOM References
     ------------------------------------------------------------------------ */
  const body = document.body;
  const projectionStage = document.getElementById('projectionStage');
  const framesLayer = document.getElementById('framesLayer');
  const introOverlay = document.getElementById('introOverlay');
  const startBtn = document.getElementById('startBtn');
  const introLoading = document.getElementById('introLoading');
  const loadingText = document.getElementById('loadingText');
  const loadingBarFill = document.getElementById('loadingBarFill');

  const actPillLabel = document.getElementById('actPillLabel');
  const frameCounter = document.getElementById('frameCounter');
  const storyAct = document.getElementById('storyAct');
  const storyTransition = document.getElementById('storyTransition');
  const storyTitle = document.getElementById('storyTitle');
  const storyDesc = document.getElementById('storyDesc');
  const timelineSegments = document.getElementById('timelineSegments');

  const btnPrev = document.getElementById('btnPrev');
  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnNext = document.getElementById('btnNext');
  const btnMute = document.getElementById('btnMute');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const audioModeBadge = document.getElementById('audioModeBadge');

  // Transition FX elements
  const domeHalo = document.getElementById('domeHalo');
  const domeRing = document.getElementById('domeRing');
  const domeRingSecondary = document.getElementById('domeRingSecondary');
  const sweepBeamH = document.getElementById('sweepBeamH');
  const curtainBeamLeft = document.getElementById('curtainBeamLeft');
  const curtainBeamRight = document.getElementById('curtainBeamRight');
  const rippleContainer = document.getElementById('rippleContainer');

  // Calibration panel elements
  const calibrationToggle = document.getElementById('calibrationToggle');
  const calibrationPanel = document.getElementById('calibrationPanel');
  const calibrationClose = document.getElementById('calibrationClose');
  const calibrationGuide = document.getElementById('calibrationGuide');
  const calScale = document.getElementById('calScale');
  const calOffsetX = document.getElementById('calOffsetX');
  const calOffsetY = document.getElementById('calOffsetY');
  const calMasterBright = document.getElementById('calMasterBright');
  const calScaleVal = document.getElementById('calScaleVal');
  const calOffsetXVal = document.getElementById('calOffsetXVal');
  const calOffsetYVal = document.getElementById('calOffsetYVal');
  const calMasterBrightVal = document.getElementById('calMasterBrightVal');
  const calGuideToggle = document.getElementById('calGuideToggle');
  const calCopyBtn = document.getElementById('calCopyBtn');
  const calResetBtn = document.getElementById('calResetBtn');
  const calFeedback = document.getElementById('calFeedback');

  const particleCanvas = document.getElementById('particleCanvas');

  /* ------------------------------------------------------------------------
     3. Application State
     ------------------------------------------------------------------------ */
  const state = {
    started: false,
    playing: false,
    muted: false,
    currentIndex: -1,
    currentAct: 1,
    frameEls: [],
    segEls: [],
    segFillEls: [],
    activeTimeline: null,
    breathTween: null,
    progressTween: null,
    autoAdvanceCall: null,
    idleTimer: null,
    frameRemaining: 0,
    frameDuration: 5,
    frameStartedAt: 0
  };

  /* ------------------------------------------------------------------------
     4. Build Projection Frame Layers & Interactive Timeline Segments
     ------------------------------------------------------------------------ */
  function buildStageAndTimeline() {
    const fragFrames = document.createDocumentFragment();
    const fragSegs = document.createDocumentFragment();

    FRAMES.forEach((frame, idx) => {
      // Frame image element
      const img = document.createElement('img');
      img.src = frame.src;
      img.alt = '';
      img.className = 'projection-frame';
      img.dataset.frameId = String(frame.id);
      img.dataset.act = String(frame.act);
      img.draggable = false;
      img.decoding = 'async';
      img.loading = 'eager';
      fragFrames.appendChild(img);
      state.frameEls.push(img);

      // Timeline segment button
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'timeline-seg';
      seg.dataset.segAct = String(frame.act);
      seg.title = `Frame ${String(frame.id).padStart(2, '0')} · ${frame.title} (${frame.duration}d)`;
      seg.setAttribute('aria-label', `Lompat ke Frame ${frame.id}: ${frame.title}`);

      const track = document.createElement('span');
      track.className = 'timeline-seg-track';
      const fill = document.createElement('span');
      fill.className = 'timeline-seg-fill';
      track.appendChild(fill);
      seg.appendChild(track);

      seg.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!state.started) return;
        audioEngine.ensureReady();
        audioEngine.playTransitionChime(FRAMES[idx].act);
        goToFrame(idx, { userTriggered: true });
      });

      fragSegs.appendChild(seg);
      state.segEls.push(seg);
      state.segFillEls.push(fill);
    });

    framesLayer.appendChild(fragFrames);
    timelineSegments.appendChild(fragSegs);
  }

  /* ------------------------------------------------------------------------
     5. Preload All Images Smoothly
     ------------------------------------------------------------------------ */
  function preloadAssets() {
    const total = FRAMES.length + 1; // 13 frames + masjid_master.png
    let loaded = 0;

    const tick = () => {
      loaded += 1;
      const pct = Math.min(100, Math.round((loaded / total) * 100));
      loadingBarFill.style.width = `${pct}%`;
      if (loaded >= total) {
        loadingText.textContent = 'Siap diproyeksikan';
        introLoading.classList.add('is-done');
      } else {
        loadingText.textContent = `Memuat proyeksi cahaya… ${pct}%`;
      }
    };

    const masterImg = document.getElementById('masjidMaster');
    if (masterImg.complete) {
      tick();
    } else {
      masterImg.addEventListener('load', tick, { once: true });
      masterImg.addEventListener('error', tick, { once: true });
    }

    state.frameEls.forEach((img) => {
      if (img.complete) {
        tick();
      } else {
        img.addEventListener('load', tick, { once: true });
        img.addEventListener('error', tick, { once: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Procedural Web Audio API Soundscape (+ optional ./assets/music.mp3)
     ------------------------------------------------------------------------ */
  class AmbientAudioEngine {
    constructor() {
      this.mode = 'procedural'; // 'mp3' | 'procedural'
      this.ctx = null;
      this.masterGain = null;
      this.reverbSend = null;
      this.reverbNode = null;
      this.actGains = { 1: null, 2: null, 3: null };
      this.initialized = false;
      this.muted = false;
      this.activeAct = 1;
      this.pulseInterval = null;
      this.mp3Audio = null;
      this.mp3Checked = false;
      this.mp3Available = false;
    }

    async detectMp3() {
      if (this.mp3Checked) return this.mp3Available;
      this.mp3Checked = true;
      // Only probe via fetch on http/https to avoid console errors under file://
      if (!/^https?:$/i.test(window.location.protocol)) {
        this.mp3Available = false;
        return false;
      }
      try {
        const res = await fetch('./assets/music.mp3', { method: 'HEAD' });
        this.mp3Available = res.ok;
      } catch {
        this.mp3Available = false;
      }
      if (this.mp3Available) {
        this.mode = 'mp3';
        audioModeBadge.textContent = 'Music MP3';
      } else {
        this.mode = 'procedural';
        audioModeBadge.textContent = 'Ambient';
      }
      return this.mp3Available;
    }

    createImpulseResponse(ctx, duration = 4.2, decay = 2.6) {
      const rate = ctx.sampleRate;
      const length = Math.floor(rate * duration);
      const impulse = ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * env;
        }
      }
      return impulse;
    }

    ensureReady() {
      if (this.initialized) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        if (this.mp3Audio && !this.muted && this.mp3Audio.paused && state.playing) {
          this.mp3Audio.play().catch(() => {});
        }
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : 0.72;
      this.masterGain.connect(this.ctx.destination);

      // Shared synthetic hall reverb for sacred architectural atmosphere
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createImpulseResponse(this.ctx, 4.4, 2.5);
      const reverbFilter = this.ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.value = 1800;
      const reverbLevel = this.ctx.createGain();
      reverbLevel.gain.value = 0.42;

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.75;
      this.reverbSend.connect(this.reverbNode);
      this.reverbNode.connect(reverbFilter);
      reverbFilter.connect(reverbLevel);
      reverbLevel.connect(this.masterGain);

      // If MP3 exists, load it cleanly; otherwise spin up procedural beds
      if (this.mp3Available) {
        this.mp3Audio = new Audio('./assets/music.mp3');
        this.mp3Audio.loop = true;
        this.mp3Audio.volume = this.muted ? 0 : 0.75;
        this.mp3Audio.play().catch(() => {});
      } else {
        this.buildAct1Bed();
        this.buildAct2Bed();
        this.buildAct3Bed();
        this.startAct2PulseLoop();
      }

      this.initialized = true;
      this.setAct(this.activeAct, 1.4);
    }

    createVoice(freq, type, gainVal, targetNode, filterFreq = 900, detune = 0) {
      const osc = this.ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = filterFreq;
      filter.Q.value = 0.7;

      const g = this.ctx.createGain();
      g.gain.value = gainVal;

      osc.connect(filter);
      filter.connect(g);
      g.connect(targetNode);
      osc.start();
      return { osc, filter, gain: g };
    }

    // Babak I — Tawhid: deep serene D2 drone + fifth A2 + subtle airy harmonic
    buildAct1Bed() {
      const bus = this.ctx.createGain();
      bus.gain.value = 0.0001;
      bus.connect(this.masterGain);
      bus.connect(this.reverbSend);
      this.actGains[1] = bus;

      const v1 = this.createVoice(73.42, 'sine', 0.22, bus, 340, 0);      // D2
      const v2 = this.createVoice(73.42, 'triangle', 0.06, bus, 260, -4); // D2 warm sub
      const v3 = this.createVoice(110.0, 'sine', 0.11, bus, 520, 3);      // A2 fifth
      const v4 = this.createVoice(146.83, 'triangle', 0.04, bus, 680, -3);// D3 soft
      this.createVoice(293.66, 'sine', 0.018, bus, 1100, 5);              // D4 halo

      // Slow breathing filter modulation
      const lfo = this.ctx.createOscillator();
      const lfoAmt = this.ctx.createGain();
      lfo.frequency.value = 0.07;
      lfoAmt.gain.value = 110;
      lfo.connect(lfoAmt);
      lfoAmt.connect(v1.filter.frequency);
      lfoAmt.connect(v3.filter.frequency);
      lfoAmt.connect(v4.filter.frequency);
      lfo.start();
    }

    // Babak II — Infitah: warm flowing major/add9 pad (D3–F#3–A3–E4)
    buildAct2Bed() {
      const bus = this.ctx.createGain();
      bus.gain.value = 0.0001;
      bus.connect(this.masterGain);
      bus.connect(this.reverbSend);
      this.actGains[2] = bus;

      const padFilter = this.ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = 820;
      padFilter.Q.value = 0.9;
      padFilter.connect(bus);

      this.createVoice(146.83, 'sawtooth', 0.045, padFilter, 900, -6); // D3
      this.createVoice(185.00, 'triangle', 0.075, padFilter, 950, 4);  // F#3
      this.createVoice(220.00, 'sine', 0.085, padFilter, 1100, -3);    // A3
      this.createVoice(329.63, 'sine', 0.042, padFilter, 1200, 5);     // E4 warm add9
      this.createVoice(73.42, 'sine', 0.14, bus, 260, 0);              // D2 anchor

      const lfo = this.ctx.createOscillator();
      const lfoAmt = this.ctx.createGain();
      lfo.frequency.value = 0.12;
      lfoAmt.gain.value = 220;
      lfo.connect(lfoAmt);
      lfoAmt.connect(padFilter.frequency);
      lfo.start();
    }

    // Soft rhythmic warm pulse during Babak II (subtle frame-drum heartbeat)
    startAct2PulseLoop() {
      let beat = 0;
      this.pulseInterval = window.setInterval(() => {
        if (!this.ctx || !this.initialized || this.muted || !state.playing) return;
        if (this.activeAct !== 2 || this.mp3Available) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const baseFreq = beat % 4 === 0 ? 92 : 76;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq * 1.45, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.28);

        const peak = beat % 4 === 0 ? 0.075 : 0.04;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

        osc.connect(g);
        g.connect(this.actGains[2]);
        osc.start(now);
        osc.stop(now + 0.5);
        beat++;
      }, 1350);
    }

    // Babak III — Istiqamah: majestic serene harmonic chord wash (Gmaj9 / D shimmer)
    buildAct3Bed() {
      const bus = this.ctx.createGain();
      bus.gain.value = 0.0001;
      bus.connect(this.masterGain);
      bus.connect(this.reverbSend);
      this.actGains[3] = bus;

      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1150;
      f.connect(bus);

      this.createVoice(98.00, 'sine', 0.16, bus, 340, 0);             // G2
      this.createVoice(146.83, 'triangle', 0.065, f, 900, -4);        // D3
      this.createVoice(220.00, 'sine', 0.06, f, 1200, 3);             // A3
      this.createVoice(246.94, 'triangle', 0.045, f, 1200, -5);       // B3
      this.createVoice(369.99, 'sine', 0.036, f, 1600, 6);            // F#4 shimmer
      this.createVoice(440.00, 'sine', 0.022, f, 1800, -4);           // A4 celestial

      const lfo = this.ctx.createOscillator();
      const lfoAmt = this.ctx.createGain();
      lfo.frequency.value = 0.055;
      lfoAmt.gain.value = 320;
      lfo.connect(lfoAmt);
      lfoAmt.connect(f.frequency);
      lfo.start();
    }

    setAct(act, fadeSeconds = 2.6, dimLevel = 1.0) {
      this.activeAct = act;
      if (!this.initialized || !this.ctx || this.mp3Available) return;

      const now = this.ctx.currentTime;
      [1, 2, 3].forEach((n) => {
        const g = this.actGains[n];
        if (!g) return;
        const target = n === act ? 0.52 * dimLevel : 0.0001;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
        g.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), now + fadeSeconds);
      });
    }

    // Gentle airy whoosh + glassy harmonic chime on user click/skip
    playTransitionChime(act = 1) {
      if (!this.initialized || !this.ctx || this.muted) return;
      const now = this.ctx.currentTime;

      // 1. Soft airy filtered noise whoosh
      const dur = 0.75;
      const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buf;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(240, now);
      bp.frequency.exponentialRampToValueAtTime(1100, now + 0.32);
      bp.frequency.exponentialRampToValueAtTime(320, now + dur);

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(0.065, now + 0.18);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.reverbSend);
      noise.start(now);

      // 2. Soft glassy harmonic chime tuned to the act
      const notes = {
        1: [587.33, 880.0],   // D5, A5 (pure sacred fifth)
        2: [587.33, 739.99],  // D5, F#5 (warm open third)
        3: [587.33, 987.77]   // D5, B5 (serene luminous sixth)
      }[act] || [587.33, 880.0];

      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;

        const start = now + idx * 0.08;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(0.055 / (idx + 1), start + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 2.1);

        osc.connect(g);
        g.connect(this.reverbSend);
        g.connect(this.masterGain);
        osc.start(start);
        osc.stop(start + 2.2);
      });
    }

    setMuted(muted) {
      this.muted = muted;
      body.dataset.muted = muted ? 'true' : 'false';
      if (this.mp3Audio) {
        this.mp3Audio.volume = muted ? 0 : 0.75;
      }
      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(muted ? 0.0001 : 0.72, now + 0.25);
      }
    }

    setPlaybackActive(active) {
      if (this.mp3Audio) {
        if (active && !this.muted) {
          this.mp3Audio.play().catch(() => {});
        } else {
          this.mp3Audio.pause();
        }
      }
      if (this.masterGain && this.ctx && !this.muted) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(active ? 0.72 : 0.16, now + 0.6);
      }
    }
  }

  const audioEngine = new AmbientAudioEngine();

  /* ------------------------------------------------------------------------
     7. Ambient Floating Dust Particle System (<canvas>)
     ------------------------------------------------------------------------ */
  class DustParticleField {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.bursts = [];
      this.targetPalette = ACT_PALETTES[1];
      this.currentRgb = [220, 232, 255];
      this.width = 0;
      this.height = 0;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.rafId = null;

      this.resize();
      this.seedParticles();
      window.addEventListener('resize', () => this.resize());
      this.loop();
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    seedParticles() {
      const count = Math.min(82, Math.max(38, Math.floor((this.width * this.height) / 22000)));
      this.particles = [];
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 0.7 + Math.random() * 1.9,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.08 - Math.random() * 0.24,
          alpha: 0.12 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          speed: 0.004 + Math.random() * 0.01,
          colorIdx: i
        });
      }
    }

    setAct(act) {
      this.targetPalette = ACT_PALETTES[act] || ACT_PALETTES[1];
    }

    emitBurst(x, y) {
      const palette = this.targetPalette;
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
        const speed = 0.7 + Math.random() * 2.2;
        const col = palette[i % palette.length];
        this.bursts.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.0 + Math.random() * 2.1,
          life: 1,
          decay: 0.016 + Math.random() * 0.018,
          col
        });
      }
    }

    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Smoothly drift base tint toward active act palette
      const targetBase = this.targetPalette[0];
      this.currentRgb[0] += (targetBase[0] - this.currentRgb[0]) * 0.015;
      this.currentRgb[1] += (targetBase[1] - this.currentRgb[1]) * 0.015;
      this.currentRgb[2] += (targetBase[2] - this.currentRgb[2]) * 0.015;

      // Ambient drifting dust motes
      for (const p of this.particles) {
        p.phase += p.speed;
        p.x += p.vx + Math.sin(p.phase) * 0.14;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = this.height + 12;
          p.x = Math.random() * this.width;
        }
        if (p.x < -12) p.x = this.width + 12;
        if (p.x > this.width + 12) p.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase * 2.4);
        const palCol = this.targetPalette[p.colorIdx % this.targetPalette.length];
        const r = Math.round((this.currentRgb[0] * 0.45 + palCol[0] * 0.55));
        const g = Math.round((this.currentRgb[1] * 0.45 + palCol[1] * 0.55));
        const b = Math.round((this.currentRgb[2] * 0.45 + palCol[2] * 0.55));
        const a = p.alpha * twinkle;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Interactive click burst motes
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const b = this.bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.96;
        b.vy *= 0.96;
        b.life -= b.decay;

        if (b.life <= 0) {
          this.bursts.splice(i, 1);
          continue;
        }
        const [cr, cg, cb] = b.col;
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 3.2);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${(b.life * 0.85).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      this.rafId = window.requestAnimationFrame(() => this.loop());
    }
  }

  const dustField = new DustParticleField(particleCanvas);

  /* ------------------------------------------------------------------------
     8. Cinematic GSAP Choreography Engine
     ------------------------------------------------------------------------ */
  function resetFxElements() {
    gsap.killTweensOf([
      domeHalo,
      domeRing,
      domeRingSecondary,
      sweepBeamH,
      curtainBeamLeft,
      curtainBeamRight
    ]);
    gsap.set([domeHalo, domeRing, domeRingSecondary], {
      opacity: 0,
      scale: 0.15
    });
    gsap.set(sweepBeamH, { opacity: 0, y: 0 });
    gsap.set([curtainBeamLeft, curtainBeamRight], { opacity: 0, left: '50%' });
  }

  function hideAllExcept(keepIndices = []) {
    const keep = new Set(keepIndices);
    state.frameEls.forEach((el, i) => {
      if (!keep.has(i)) {
        gsap.killTweensOf(el);
        gsap.set(el, {
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'brightness(1) blur(0px)'
        });
        el.classList.remove('is-visible');
      }
    });
  }

  function startLivingBreath(frameEl, act, choreography) {
    if (state.breathTween) {
      state.breathTween.kill();
      state.breathTween = null;
    }
    if (choreography === 'slowDim' || choreography === 'slowDimFinal') {
      return;
    }
    const peakBright = act === 2 ? 1.07 : act === 3 ? 1.08 : 1.05;
    state.breathTween = gsap.to(frameEl, {
      filter: `brightness(${peakBright}) blur(0px)`,
      duration: 2.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 1.6
    });
  }

  function runChoreography(prevIdx, nextIdx) {
    const frame = FRAMES[nextIdx];
    const nextEl = state.frameEls[nextIdx];
    const prevEl = prevIdx >= 0 && prevIdx !== nextIdx ? state.frameEls[prevIdx] : null;

    if (state.activeTimeline) {
      state.activeTimeline.kill();
      state.activeTimeline = null;
    }
    if (state.breathTween) {
      state.breathTween.kill();
      state.breathTween = null;
    }

    resetFxElements();
    hideAllExcept(prevEl ? [prevIdx, nextIdx] : [nextIdx]);

    nextEl.classList.add('is-visible');
    // Put incoming frame cleanly above outgoing frame
    if (prevEl) {
      prevEl.style.zIndex = '1';
    }
    nextEl.style.zIndex = '2';

    const tl = gsap.timeline({
      onComplete: () => {
        if (prevEl) {
          gsap.set(prevEl, {
            opacity: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            filter: 'brightness(1) blur(0px)'
          });
          prevEl.classList.remove('is-visible');
          prevEl.style.zIndex = '0';
        }
        startLivingBreath(nextEl, frame.act, frame.choreography);
      }
    });

    const stageH = projectionStage.clientHeight || 600;

    switch (frame.choreography) {
      // Frame 01: slow contemplative emergence from night
      case 'fadeSlow': {
        gsap.set(nextEl, {
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'brightness(0.55) blur(0.6px)'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0, duration: 1.6, ease: 'power2.inOut' }, 0);
        }
        tl.to(nextEl, {
          opacity: 1,
          filter: 'brightness(1) blur(0px)',
          duration: 2.3,
          ease: 'power2.out'
        }, 0.15);
        break;
      }

      // Frame 02: Vertical light sweep bottom → top with ascending luminous beam
      case 'verticalSweep': {
        gsap.set(nextEl, {
          opacity: 1,
          clipPath: 'inset(100% 0% 0% 0%)',
          filter: 'brightness(1.22) drop-shadow(0 0 18px rgba(210, 228, 255, 0.35))'
        });
        gsap.set(sweepBeamH, { opacity: 0, y: 0 });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0.25, duration: 1.8, ease: 'power2.inOut' }, 0.35);
          tl.to(prevEl, { opacity: 0, duration: 0.8, ease: 'power2.out' }, 1.9);
        }
        tl.to(sweepBeamH, { opacity: 0.88, duration: 0.28, ease: 'power2.out' }, 0);
        tl.to(nextEl, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 2.25,
          ease: 'power3.inOut'
        }, 0);
        tl.to(sweepBeamH, {
          y: -stageH,
          duration: 2.25,
          ease: 'power3.inOut'
        }, 0);
        tl.to(sweepBeamH, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.95);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 1.2,
          ease: 'power2.out'
        }, 1.55);
        break;
      }

      // Frame 03: Radial pulse / iris expand from glowing mandala center on main dome
      case 'domePulse': {
        gsap.set(nextEl, {
          opacity: 1,
          clipPath: 'circle(0% at 50% 48%)',
          filter: 'brightness(1.28) drop-shadow(0 0 24px rgba(220, 234, 255, 0.42))'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0.2, duration: 1.7, ease: 'power2.inOut' }, 0.2);
          tl.to(prevEl, { opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.95);
        }
        // Bright dome core burst
        tl.fromTo(domeHalo,
          { opacity: 0, scale: 0.08 },
          { opacity: 0.92, scale: 1.05, duration: 0.75, ease: 'expo.out' },
          0
        );
        tl.to(domeHalo, { opacity: 0, scale: 1.75, duration: 1.7, ease: 'power2.out' }, 0.55);

        // Twin ripple rings
        tl.fromTo(domeRing,
          { opacity: 0.95, scale: 0.16 },
          { opacity: 0, scale: 3.1, duration: 1.75, ease: 'expo.out' },
          0.05
        );
        tl.fromTo(domeRingSecondary,
          { opacity: 0.75, scale: 0.1 },
          { opacity: 0, scale: 4.3, duration: 2.15, ease: 'power2.out' },
          0.22
        );

        // Iris expand across full facade
        tl.to(nextEl, {
          clipPath: 'circle(108% at 50% 48%)',
          duration: 2.4,
          ease: 'expo.out'
        }, 0.08);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 1.35,
          ease: 'power2.out'
        }, 1.4);
        break;
      }

      // Frame 04 & 08: Tirai Cahaya opening center → left & right with power4.inOut
      case 'curtainOpen': {
        gsap.set(nextEl, {
          opacity: 1,
          clipPath: 'inset(0% 50% 0% 50%)',
          filter: 'brightness(1.24) blur(0.4px)'
        });
        gsap.set([curtainBeamLeft, curtainBeamRight], { opacity: 0, left: '50%' });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0.28, duration: 1.4, ease: 'power2.inOut' }, 0.25);
          tl.to(prevEl, { opacity: 0, duration: 0.75, ease: 'power2.out' }, 1.65);
        }
        tl.to([curtainBeamLeft, curtainBeamRight], { opacity: 0.9, duration: 0.2, ease: 'power2.out' }, 0);
        tl.to(nextEl, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 2.15,
          ease: 'power4.inOut'
        }, 0);
        tl.to(curtainBeamLeft, { left: '0%', duration: 2.15, ease: 'power4.inOut' }, 0);
        tl.to(curtainBeamRight, { left: '100%', duration: 2.15, ease: 'power4.inOut' }, 0);
        tl.to([curtainBeamLeft, curtainBeamRight], { opacity: 0, duration: 0.45, ease: 'power2.out' }, 1.85);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 1.25,
          ease: 'power2.out'
        }, 1.35);
        break;
      }

      // Frame 05 & 09: Peak Bloom & Crossfade
      case 'bloomPeak': {
        gsap.set(nextEl, {
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'brightness(1.38) blur(1.4px)'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0, duration: 1.9, ease: 'power3.inOut' }, 0.1);
        }
        tl.to(nextEl, {
          opacity: 1,
          duration: 1.35,
          ease: 'power3.out'
        }, 0);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 2.25,
          ease: 'power3.inOut'
        }, 0.55);
        break;
      }

      // Frame 06 & 13: Slow dimming softly back to nocturnal silhouette
      case 'slowDim':
      case 'slowDimFinal': {
        const endBrightness = frame.choreography === 'slowDimFinal' ? 0.52 : 0.62;
        const endOpacity = frame.choreography === 'slowDimFinal' ? 0.72 : 0.78;
        gsap.set(nextEl, {
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'brightness(0.95) blur(0px)'
        });
        if (prevEl) {
          tl.to(prevEl, {
            opacity: 0,
            filter: 'brightness(0.45) blur(0.6px)',
            duration: 2.4,
            ease: 'power2.inOut'
          }, 0);
        }
        tl.to(nextEl, {
          opacity: 0.95,
          duration: 1.5,
          ease: 'power2.out'
        }, 0.3);
        tl.to(nextEl, {
          opacity: endOpacity,
          filter: `brightness(${endBrightness}) blur(0px)`,
          duration: frame.choreography === 'slowDimFinal' ? 3.2 : 1.9,
          ease: 'sine.inOut'
        }, 1.5);
        break;
      }

      // Frame 07: Warm emergence from darkness focused on entrance portal
      case 'warmFade': {
        gsap.set(nextEl, {
          opacity: 0,
          clipPath: 'circle(16% at 50% 82%)',
          filter: 'brightness(1.22) blur(0.6px)'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0, duration: 1.5, ease: 'power2.inOut' }, 0);
        }
        tl.to(nextEl, {
          opacity: 1,
          duration: 1.0,
          ease: 'power2.out'
        }, 0);
        tl.to(nextEl, {
          clipPath: 'circle(115% at 50% 82%)',
          duration: 2.1,
          ease: 'power3.inOut'
        }, 0.1);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 1.3,
          ease: 'power2.out'
        }, 1.0);
        break;
      }

      // Frame 10: Smooth golden crossfade
      case 'softCrossfade': {
        gsap.set(nextEl, {
          opacity: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          filter: 'brightness(1.16) blur(0.5px)'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0, duration: 2.0, ease: 'power2.inOut' }, 0);
        }
        tl.to(nextEl, {
          opacity: 1,
          filter: 'brightness(1) blur(0px)',
          duration: 2.2,
          ease: 'power3.inOut'
        }, 0);
        break;
      }

      // Frame 11: Gradient palette sweep into electric indigo & warm gold
      case 'gradientSweep': {
        gsap.set(nextEl, {
          opacity: 1,
          clipPath: 'inset(0% 100% 0% 0%)',
          filter: 'brightness(1.22) blur(0.5px)'
        });
        gsap.set(curtainBeamLeft, { opacity: 0, left: '0%' });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0.25, duration: 1.8, ease: 'power2.inOut' }, 0.3);
          tl.to(prevEl, { opacity: 0, duration: 0.9, ease: 'power2.out' }, 1.8);
        }
        tl.to(curtainBeamLeft, { opacity: 0.72, duration: 0.25 }, 0);
        tl.to(nextEl, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 2.5,
          ease: 'power3.inOut'
        }, 0);
        tl.to(curtainBeamLeft, {
          left: '100%',
          duration: 2.5,
          ease: 'power3.inOut'
        }, 0);
        tl.to(curtainBeamLeft, { opacity: 0, duration: 0.45 }, 2.15);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 1.3,
          ease: 'power2.out'
        }, 1.5);
        break;
      }

      // Frame 12: Inner luminescence ambient bloom expand (Peak of Act III)
      case 'innerLuminescence': {
        gsap.set(nextEl, {
          opacity: 0.25,
          clipPath: 'circle(8% at 50% 52%)',
          filter: 'brightness(1.36) blur(1.2px)'
        });
        if (prevEl) {
          tl.to(prevEl, { opacity: 0.18, duration: 1.9, ease: 'power2.inOut' }, 0.3);
          tl.to(prevEl, { opacity: 0, duration: 1.0, ease: 'power2.out' }, 2.1);
        }
        tl.fromTo(domeHalo,
          { opacity: 0, scale: 0.25 },
          { opacity: 0.72, scale: 1.9, duration: 2.4, ease: 'power2.out' },
          0
        );
        tl.to(domeHalo, { opacity: 0, scale: 2.6, duration: 1.8, ease: 'power2.out' }, 1.4);
        tl.to(nextEl, {
          opacity: 1,
          clipPath: 'circle(115% at 50% 52%)',
          duration: 2.7,
          ease: 'power3.inOut'
        }, 0);
        tl.to(nextEl, {
          filter: 'brightness(1) blur(0px)',
          duration: 2.2,
          ease: 'power3.out'
        }, 0.9);
        break;
      }

      default: {
        gsap.set(nextEl, { opacity: 0, filter: 'brightness(1)' });
        if (prevEl) tl.to(prevEl, { opacity: 0, duration: 1.2 }, 0);
        tl.to(nextEl, { opacity: 1, duration: 1.4, ease: 'power2.inOut' }, 0);
      }
    }

    state.activeTimeline = tl;
  }

  /* ------------------------------------------------------------------------
     9. Narrative HUD, Timeline & Auto-Advance Timer Management
     ------------------------------------------------------------------------ */
  function updateHudCopy(frame, index) {
    body.dataset.act = String(frame.act);
    state.currentAct = frame.act;
    dustField.setAct(frame.act);

    actPillLabel.textContent = frame.actLabel;
    frameCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${FRAMES.length}`;

    // Subtle text crossfade using GSAP
    const captionEls = [storyAct, storyTransition, storyTitle, storyDesc];
    gsap.killTweensOf(captionEls);
    gsap.to(captionEls, {
      opacity: 0,
      y: 4,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        storyAct.textContent = frame.actFull;
        storyTransition.textContent = frame.transitionLabel;
        storyTitle.textContent = frame.title;
        storyDesc.textContent = frame.desc;
        gsap.fromTo(captionEls,
          { opacity: 0, y: -4 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.03 }
        );
      }
    });

    // Update timeline segment completion classes
    state.segEls.forEach((seg, i) => {
      seg.classList.toggle('is-complete', i < index);
      seg.classList.toggle('is-active', i === index);
      const fill = state.segFillEls[i];
      gsap.killTweensOf(fill);
      if (i < index) {
        gsap.set(fill, { scaleX: 1 });
      } else {
        gsap.set(fill, { scaleX: 0 });
      }
    });
  }

  function clearTimer() {
    if (state.autoAdvanceCall) {
      state.autoAdvanceCall.kill();
      state.autoAdvanceCall = null;
    }
    if (state.progressTween) {
      state.progressTween.kill();
      state.progressTween = null;
    }
  }

  function scheduleAutoAdvance(durationSeconds, fromProgress = 0) {
    clearTimer();
    if (!state.playing) return;

    const fill = state.segFillEls[state.currentIndex];
    const remaining = Math.max(0.05, durationSeconds * (1 - fromProgress));
    state.frameDuration = durationSeconds;
    state.frameRemaining = remaining;
    state.frameStartedAt = performance.now();

    gsap.set(fill, { scaleX: fromProgress });
    state.progressTween = gsap.to(fill, {
      scaleX: 1,
      duration: remaining,
      ease: 'none'
    });

    state.autoAdvanceCall = gsap.delayedCall(remaining, () => {
      if (!state.playing) return;
      const next = (state.currentIndex + 1) % FRAMES.length;
      goToFrame(next, { userTriggered: false });
    });
  }

  function goToFrame(index, { userTriggered = false } = {}) {
    const normalized = ((index % FRAMES.length) + FRAMES.length) % FRAMES.length;
    const prevIdx = state.currentIndex;
    state.currentIndex = normalized;
    const frame = FRAMES[normalized];

    clearTimer();
    runChoreography(prevIdx, normalized);
    updateHudCopy(frame, normalized);

    // Sync ambient audio mood & smooth fade on contemplative endings
    if (frame.choreography === 'slowDimFinal') {
      audioEngine.setAct(frame.act, 4.2, 0.34);
    } else if (frame.choreography === 'slowDim') {
      audioEngine.setAct(frame.act, 2.5, 0.48);
    } else {
      audioEngine.setAct(frame.act, 2.4, 1.0);
    }

    // If user clicked/touched while playing, restart timer fresh for the new frame
    if (state.playing) {
      const pauseBuffer = userTriggered ? 0.6 : 0;
      scheduleAutoAdvance(frame.duration + pauseBuffer, 0);
    } else {
      // Hold full segment indicator cleanly when paused on user skip
      gsap.set(state.segFillEls[normalized], { scaleX: 1 });
      state.frameDuration = frame.duration;
      state.frameRemaining = frame.duration;
    }
  }

  function setPlaying(shouldPlay) {
    state.playing = shouldPlay;
    body.dataset.playing = shouldPlay ? 'true' : 'false';
    audioEngine.setPlaybackActive(shouldPlay);

    if (shouldPlay) {
      if (state.currentIndex < 0) {
        goToFrame(0);
      } else {
        const progress = 1 - (state.frameRemaining / Math.max(0.1, state.frameDuration));
        const clamped = Math.min(0.98, Math.max(0, progress));
        scheduleAutoAdvance(state.frameDuration, clamped);
      }
      resetIdleTimer();
    } else {
      if (state.autoAdvanceCall) {
        const elapsed = (performance.now() - state.frameStartedAt) / 1000;
        state.frameRemaining = Math.max(0.25, state.frameRemaining - elapsed);
      }
      clearTimer();
      body.classList.remove('is-idle');
    }
  }

  /* ------------------------------------------------------------------------
     10. Interactive Ripple Glow on Mosque Click / Touch
     ------------------------------------------------------------------------ */
  function spawnRipple(clientX, clientY) {
    const rect = projectionStage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ripple = document.createElement('span');
    ripple.className = 'touch-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    rippleContainer.appendChild(ripple);

    gsap.fromTo(ripple,
      { scale: 0.25, opacity: 0.95 },
      {
        scale: 12.5,
        opacity: 0,
        duration: 1.05,
        ease: 'expo.out',
        onComplete: () => ripple.remove()
      }
    );

    dustField.emitBurst(clientX, clientY);
  }

  function handleStageInteract(e) {
    if (!state.started) return;
    if (e.target.closest('#calibrationPanel')) return;

    audioEngine.ensureReady();
    const nextIdx = (state.currentIndex + 1) % FRAMES.length;
    audioEngine.playTransitionChime(FRAMES[nextIdx].act);

    const cx = typeof e.clientX === 'number' && e.clientX > 0
      ? e.clientX
      : projectionStage.getBoundingClientRect().left + projectionStage.clientWidth / 2;
    const cy = typeof e.clientY === 'number' && e.clientY > 0
      ? e.clientY
      : projectionStage.getBoundingClientRect().top + projectionStage.clientHeight * 0.48;

    spawnRipple(cx, cy);
    // Pause countdown briefly, then advance cleanly with GSAP choreography
    clearTimer();
    goToFrame(nextIdx, { userTriggered: true });
    resetIdleTimer();
  }

  /* ------------------------------------------------------------------------
     11. Hidden Calibration Panel (Scale, Offset X, Offset Y, Silhouette)
     ------------------------------------------------------------------------ */
  const CAL_STORAGE_KEY = 'masjid-at-thohir-calibration-v1';
  const DEFAULT_CAL = { scale: 1.0, offsetX: 0.0, offsetY: 0.0, masterBright: 16 };

  function applyCalibration(cal) {
    document.documentElement.style.setProperty('--cal-scale', String(cal.scale));
    document.documentElement.style.setProperty('--cal-offset-x', `${cal.offsetX}%`);
    document.documentElement.style.setProperty('--cal-offset-y', `${cal.offsetY}%`);
    document.documentElement.style.setProperty('--master-brightness', (cal.masterBright / 100).toFixed(2));

    calScale.value = String(cal.scale);
    calOffsetX.value = String(cal.offsetX);
    calOffsetY.value = String(cal.offsetY);
    calMasterBright.value = String(cal.masterBright);

    calScaleVal.textContent = `${Number(cal.scale).toFixed(3)}×`;
    calOffsetXVal.textContent = `${cal.offsetX >= 0 ? '+' : ''}${Number(cal.offsetX).toFixed(1)}%`;
    calOffsetYVal.textContent = `${cal.offsetY >= 0 ? '+' : ''}${Number(cal.offsetY).toFixed(1)}%`;
    calMasterBrightVal.textContent = `${Math.round(cal.masterBright)}%`;
  }

  function readCurrentCalibration() {
    return {
      scale: parseFloat(calScale.value),
      offsetX: parseFloat(calOffsetX.value),
      offsetY: parseFloat(calOffsetY.value),
      masterBright: parseFloat(calMasterBright.value)
    };
  }

  function saveCalibration(cal) {
    try {
      localStorage.setItem(CAL_STORAGE_KEY, JSON.stringify(cal));
    } catch { /* ignore storage errors */ }
  }

  function loadCalibration() {
    try {
      const saved = localStorage.getItem(CAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          scale: Number.isFinite(parsed.scale) ? parsed.scale : DEFAULT_CAL.scale,
          offsetX: Number.isFinite(parsed.offsetX) ? parsed.offsetX : DEFAULT_CAL.offsetX,
          offsetY: Number.isFinite(parsed.offsetY) ? parsed.offsetY : DEFAULT_CAL.offsetY,
          masterBright: Number.isFinite(parsed.masterBright) ? parsed.masterBright : DEFAULT_CAL.masterBright
        };
      }
    } catch { /* ignore */ }
    return { ...DEFAULT_CAL };
  }

  function toggleCalibrationPanel(force) {
    const isOpen = calibrationPanel.hidden ? true : false;
    const nextOpen = typeof force === 'boolean' ? force : isOpen;
    calibrationPanel.hidden = !nextOpen;
    calibrationToggle.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    if (nextOpen) {
      body.classList.remove('is-idle');
    } else {
      calGuideToggle.checked = false;
      calibrationGuide.classList.remove('is-active');
    }
  }

  /* ------------------------------------------------------------------------
     12. Fullscreen & Idle UI Dimming
     ------------------------------------------------------------------------ */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function syncFullscreenState() {
    body.dataset.fullscreen = document.fullscreenElement ? 'true' : 'false';
  }

  function resetIdleTimer() {
    body.classList.remove('is-idle');
    if (state.idleTimer) window.clearTimeout(state.idleTimer);
    if (!state.started || !state.playing || !calibrationPanel.hidden) return;
    state.idleTimer = window.setTimeout(() => {
      if (state.playing && calibrationPanel.hidden) {
        body.classList.add('is-idle');
      }
    }, 4200);
  }

  /* ------------------------------------------------------------------------
     13. Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Start Experience button
    startBtn.addEventListener('click', () => {
      if (state.started) return;
      state.started = true;
      body.dataset.started = 'true';
      introOverlay.classList.add('is-hidden');

      audioEngine.ensureReady();
      audioEngine.playTransitionChime(1);
      setPlaying(true);
    });

    // Click / touch directly on the mosque stage
    projectionStage.addEventListener('click', handleStageInteract);
    projectionStage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleStageInteract(e);
      }
    });

    // Playback buttons
    btnPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.started) return;
      audioEngine.ensureReady();
      const prevIdx = (state.currentIndex - 1 + FRAMES.length) % FRAMES.length;
      audioEngine.playTransitionChime(FRAMES[prevIdx].act);
      goToFrame(prevIdx, { userTriggered: true });
      resetIdleTimer();
    });

    btnNext.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.started) return;
      audioEngine.ensureReady();
      const nextIdx = (state.currentIndex + 1) % FRAMES.length;
      audioEngine.playTransitionChime(FRAMES[nextIdx].act);
      goToFrame(nextIdx, { userTriggered: true });
      resetIdleTimer();
    });

    btnPlayPause.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.started) return;
      audioEngine.ensureReady();
      setPlaying(!state.playing);
    });

    btnMute.addEventListener('click', (e) => {
      e.stopPropagation();
      audioEngine.ensureReady();
      audioEngine.setMuted(!audioEngine.muted);
    });

    btnFullscreen.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFullscreen();
    });

    document.addEventListener('fullscreenchange', syncFullscreenState);

    // Calibration panel interactions
    calibrationToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCalibrationPanel();
    });
    calibrationClose.addEventListener('click', () => toggleCalibrationPanel(false));

    [calScale, calOffsetX, calOffsetY, calMasterBright].forEach((input) => {
      input.addEventListener('input', () => {
        const cal = readCurrentCalibration();
        applyCalibration(cal);
        saveCalibration(cal);
      });
    });

    calGuideToggle.addEventListener('change', () => {
      calibrationGuide.classList.toggle('is-active', calGuideToggle.checked);
    });

    calCopyBtn.addEventListener('click', async () => {
      const cal = readCurrentCalibration();
      const snippet = `--cal-scale: ${cal.scale.toFixed(3)}; --cal-offset-x: ${cal.offsetX.toFixed(1)}%; --cal-offset-y: ${cal.offsetY.toFixed(1)}%; --master-brightness: ${(cal.masterBright / 100).toFixed(2)};`;
      try {
        await navigator.clipboard.writeText(snippet);
        calFeedback.textContent = 'Nilai CSS berhasil disalin';
      } catch {
        calFeedback.textContent = snippet;
      }
      window.setTimeout(() => { calFeedback.textContent = ''; }, 3200);
    });

    calResetBtn.addEventListener('click', () => {
      applyCalibration(DEFAULT_CAL);
      saveCalibration(DEFAULT_CAL);
      calFeedback.textContent = 'Kalibrasi dikembalikan ke default';
      window.setTimeout(() => { calFeedback.textContent = ''; }, 2400);
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (!state.started) {
          startBtn.click();
          return;
        }
        audioEngine.ensureReady();
        setPlaying(!state.playing);
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (!state.started) return;
        audioEngine.ensureReady();
        const nextIdx = (state.currentIndex + 1) % FRAMES.length;
        audioEngine.playTransitionChime(FRAMES[nextIdx].act);
        goToFrame(nextIdx, { userTriggered: true });
        resetIdleTimer();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!state.started) return;
        audioEngine.ensureReady();
        const prevIdx = (state.currentIndex - 1 + FRAMES.length) % FRAMES.length;
        audioEngine.playTransitionChime(FRAMES[prevIdx].act);
        goToFrame(prevIdx, { userTriggered: true });
        resetIdleTimer();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        audioEngine.ensureReady();
        audioEngine.setMuted(!audioEngine.muted);
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        toggleCalibrationPanel();
      } else if (e.key === 'Escape' && !calibrationPanel.hidden) {
        toggleCalibrationPanel(false);
      }
    });

    // Wake HUD on pointer movement
    ['mousemove', 'pointerdown', 'touchstart'].forEach((evt) => {
      window.addEventListener(evt, resetIdleTimer, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     14. Initialization
     ------------------------------------------------------------------------ */
  function init() {
    if (typeof window.gsap === 'undefined') {
      console.error('GSAP 3 gagal dimuat dari CDN.');
      loadingText.textContent = 'GSAP CDN tidak dapat dimuat — periksa koneksi internet.';
      return;
    }

    buildStageAndTimeline();
    applyCalibration(loadCalibration());
    bindEvents();
    preloadAssets();
    audioEngine.detectMp3();

    // Subtle preview hint behind the opening splash: frame_01 faintly breathing
    const f1 = state.frameEls[0];
    if (f1) {
      f1.classList.add('is-visible');
      gsap.set(f1, { opacity: 0.55, filter: 'brightness(0.75)' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
