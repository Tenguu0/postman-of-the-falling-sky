'use strict';
/*
 * POSTMAN OF THE FALLING SKY — audio.js
 * WebAudio prosedural murni: tanpa aset / file eksternal.
 *
 * API:
 *   PostmanAudio.init()            buat + resume AudioContext (panggil dari gesture)
 *   PostmanAudio.sfx(name)         'click' | 'pickup' | 'package' | 'flip' |
 *                                  'crash' | 'deliver' | 'upgrade' | 'radio'
 *   PostmanAudio.engine(on, speed) loop mesin halus; speed 0..1 (atau >1 = km/jam kasar)
 *   PostmanAudio.music(on)         musik lo-fi loop (pad + melodi pentatonik)
 *   PostmanAudio.setMuted(m)       mute / unmute semua
 *
 * Semua panggilan aman sebelum init() / saat AudioContext masih suspended:
 * tidak throw, bunyi yang belum bisa dimainkan dibuang (bukan ditumpuk).
 */
(function () {
  var ctx = null;
  var master = null, sfxBus = null, musicBus = null;
  var noiseBuffer = null;
  var muted = false;
  var flipUp = true; // flip bergantian whoosh naik / turun

  /* ---------------- inti ---------------- */

  function init() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();

      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.9;
      sfxBus.connect(master);

      musicBus = ctx.createGain();
      musicBus.gain.value = 0.55; // musik sengaja pelan
      musicBus.connect(master);

      // Buffer noise putih 1 detik, dipakai ulang semua SFX noise.
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  // Siap bunyi? Kalau belum init / masih suspended, coba resume lalu diam.
  function ready() {
    if (!ctx) return false;
    if (ctx.state !== 'running') { ctx.resume(); return false; }
    return true;
  }

  function setMuted(m) {
    muted = !!m;
    if (ctx && master) {
      master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.03);
    }
  }

  /* ---------------- primitif bunyi ---------------- */

  // Satu nada oscillator dengan envelope attack/decay sederhana.
  function tone(o) {
    var t = ctx.currentTime + (o.delay || 0);
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.freq, t);
    if (o.freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.freqEnd), t + o.dur);
    }
    var attack = o.attack == null ? 0.005 : o.attack;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.vol || 0.15, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    osc.connect(g).connect(o.bus || sfxBus);
    osc.start(t);
    osc.stop(t + o.dur + 0.05);
  }

  // Satu hembusan noise lewat filter (whoosh, kresek, tabrakan, dll).
  function noise(o) {
    var t = ctx.currentTime + (o.delay || 0);
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;
    var filter = ctx.createBiquadFilter();
    filter.type = o.filter || 'lowpass';
    filter.frequency.setValueAtTime(o.from || 1000, t);
    if (o.to) filter.frequency.exponentialRampToValueAtTime(Math.max(30, o.to), t + o.dur);
    filter.Q.value = o.q == null ? 0.8 : o.q;
    var g = ctx.createGain();
    var attack = o.attack == null ? 0.008 : o.attack;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.vol || 0.15, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    src.connect(filter).connect(g).connect(o.bus || sfxBus);
    src.start(t, Math.random() * 0.5);
    src.stop(t + o.dur + 0.05);
  }

  function midi(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  /* ---------------- SFX ---------------- */

  var SFX = {
    click: function () {
      tone({ freq: 840, freqEnd: 620, type: 'triangle', dur: 0.07, vol: 0.12 });
    },

    // Bintang: kilau arpeggio naik cepat.
    pickup: function () {
      [88, 93, 100].forEach(function (m, i) { // E6, A6, E7
        tone({ freq: midi(m), type: 'sine', dur: 0.22, vol: 0.14, delay: i * 0.055 });
      });
    },

    // Paket diambil: gedebuk lembut + gesekan kertas/kardus.
    package: function () {
      tone({ freq: 190, freqEnd: 85, type: 'sine', dur: 0.16, vol: 0.28 });
      noise({ dur: 0.14, vol: 0.10, filter: 'lowpass', from: 1400, to: 500 });
      tone({ freq: 520, freqEnd: 700, type: 'triangle', dur: 0.09, vol: 0.07, delay: 0.07 });
    },

    // Flip gravitasi: whoosh bandpass menyapu naik, berikutnya turun, dst.
    flip: function () {
      var up = flipUp;
      flipUp = !flipUp;
      noise({
        dur: 0.38, vol: 0.20, filter: 'bandpass', q: 1.6, attack: 0.09,
        from: up ? 350 : 2600, to: up ? 2600 : 350
      });
      tone({
        freq: up ? 280 : 880, freqEnd: up ? 880 : 280,
        type: 'sine', dur: 0.34, vol: 0.06, attack: 0.08
      });
    },

    crash: function () {
      noise({ dur: 0.45, vol: 0.34, filter: 'lowpass', from: 3200, to: 160 });
      tone({ freq: 130, freqEnd: 38, type: 'sine', dur: 0.5, vol: 0.38 });
      noise({ dur: 0.12, vol: 0.12, filter: 'highpass', from: 2500, delay: 0.03 });
    },

    // Terkirim: fanfare kecil empat nada.
    deliver: function () {
      [72, 76, 79, 84].forEach(function (m, i) { // C5 E5 G5 C6
        tone({
          freq: midi(m), type: 'triangle', vol: 0.16,
          dur: i === 3 ? 0.45 : 0.2, delay: i * 0.11
        });
        tone({ // harmoni oktaf pelan biar terasa "menang"
          freq: midi(m + 12), type: 'sine', vol: 0.04,
          dur: i === 3 ? 0.45 : 0.2, delay: i * 0.11
        });
      });
    },

    upgrade: function () {
      [69, 73, 76, 81, 88].forEach(function (m, i) { // A4 C#5 E5 A5 E6
        tone({ freq: midi(m), type: 'triangle', dur: 0.28, vol: 0.13, delay: i * 0.07 });
      });
      noise({ dur: 0.4, vol: 0.035, filter: 'highpass', from: 6000, delay: 0.1, attack: 0.15 });
    },

    // Radio: kresek statik pendek + bip pembuka.
    radio: function () {
      tone({ freq: 990, type: 'square', dur: 0.06, vol: 0.035 });
      for (var i = 0; i < 9; i++) {
        noise({
          dur: 0.03 + Math.random() * 0.035,
          vol: 0.05 + Math.random() * 0.09,
          filter: 'bandpass', q: 0.6,
          from: 1200 + Math.random() * 2200,
          delay: 0.07 + i * 0.04
        });
      }
      tone({ freq: 740, type: 'square', dur: 0.05, vol: 0.03, delay: 0.46 });
    }
  };

  function sfx(name) {
    if (!ready()) return;
    var fn = SFX[name];
    if (fn) fn();
  }

  /* ---------------- mesin (loop) ---------------- */

  var engineNodes = null;

  function engine(on, speed) {
    if (!on) {
      if (engineNodes && ctx) {
        var nodes = engineNodes;
        engineNodes = null;
        nodes.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
        setTimeout(function () {
          try { nodes.osc.stop(); nodes.sub.stop(); nodes.noise.stop(); } catch (e) { /* sudah berhenti */ }
        }, 350);
      }
      return;
    }
    if (!ctx) return;
    if (ctx.state !== 'running') ctx.resume();

    // speed: terima 0..1; nilai >1 dianggap km/jam kasar (dibagi 40).
    var s = speed == null ? 0.3 : speed;
    if (s > 1) s = s / 40;
    s = Math.max(0, Math.min(1, s));

    if (!engineNodes) {
      var gain = ctx.createGain();
      gain.gain.value = 0.0001;
      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.connect(gain).connect(sfxBus);

      var osc = ctx.createOscillator(); // dengung utama truk mungil
      osc.type = 'sawtooth';
      osc.frequency.value = 55;
      var oscGain = ctx.createGain();
      oscGain.gain.value = 0.5;
      osc.connect(oscGain).connect(filter);

      var sub = ctx.createOscillator(); // badan rendah
      sub.type = 'sine';
      sub.frequency.value = 38;
      var subGain = ctx.createGain();
      subGain.gain.value = 0.7;
      sub.connect(subGain).connect(filter);

      var src = ctx.createBufferSource(); // hembusan angin/gesekan halus
      src.buffer = noiseBuffer;
      src.loop = true;
      var noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 700;
      noiseFilter.Q.value = 0.5;
      var noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.10;
      src.connect(noiseFilter).connect(noiseGain).connect(gain);

      osc.start(); sub.start(); src.start();
      engineNodes = {
        gain: gain, filter: filter, osc: osc, sub: sub,
        noise: src, noiseFilter: noiseFilter
      };
    }

    var t = ctx.currentTime;
    var base = 52 + s * 68; // 52 Hz diam -> 120 Hz ngebut
    engineNodes.osc.frequency.setTargetAtTime(base, t, 0.12);
    engineNodes.sub.frequency.setTargetAtTime(base * 0.72, t, 0.12);
    engineNodes.filter.frequency.setTargetAtTime(380 + s * 900, t, 0.15);
    engineNodes.noiseFilter.frequency.setTargetAtTime(600 + s * 1600, t, 0.15);
    engineNodes.gain.gain.setTargetAtTime(0.035 + s * 0.045, t, 0.15); // selalu rendah
  }

  /* ---------------- musik lo-fi (loop) ---------------- */

  var BAR = 2.6; // detik per bar, santai
  // Cmaj7 — Am7 — Fmaj7 — Em7 (nada MIDI)
  var CHORDS = [
    [48, 52, 55, 59],
    [45, 48, 52, 55],
    [53, 57, 60, 64],
    [52, 55, 59, 62]
  ];
  var PENTA = [72, 74, 76, 79, 81, 84]; // C mayor pentatonik
  var musicOn = false;
  var musicTimer = null;
  var barIndex = 0;
  var nextBarAt = 0;
  var melodyStep = 2;

  function scheduleBar(at) {
    var delay = Math.max(0, at - ctx.currentTime);
    var chord = CHORDS[barIndex % CHORDS.length];

    // Pad akor: attack lambat, lowpass hangat, sedikit detune lo-fi.
    chord.forEach(function (m) {
      [-4, 4].forEach(function (cents) {
        var t = ctx.currentTime + delay;
        var osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = midi(m);
        osc.detune.value = cents;
        var filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 950;
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.028, t + 0.55);
        g.gain.setValueAtTime(0.028, t + BAR - 0.5);
        g.gain.exponentialRampToValueAtTime(0.0001, t + BAR + 0.25);
        osc.connect(filter).connect(g).connect(musicBus);
        osc.start(t);
        osc.stop(t + BAR + 0.35);
      });
    });

    // Bass lembut di awal bar.
    tone({
      freq: midi(chord[0] - 12), type: 'sine', dur: BAR * 0.9,
      vol: 0.07, delay: delay, attack: 0.08, bus: musicBus
    });

    // Melodi pentatonik pelan: jalan acak, jarang-jarang (kadang diam).
    [0.15, 0.8, 1.45, 2.05].forEach(function (offset) {
      if (Math.random() < 0.38) return;
      melodyStep += [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)];
      melodyStep = Math.max(0, Math.min(PENTA.length - 1, melodyStep));
      var m = PENTA[melodyStep];
      tone({
        freq: midi(m), type: 'sine', dur: 0.7, vol: 0.055,
        delay: delay + offset, attack: 0.02, bus: musicBus
      });
      tone({ // gema tipis satu ketuk kemudian
        freq: midi(m), type: 'sine', dur: 0.5, vol: 0.018,
        delay: delay + offset + 0.33, attack: 0.02, bus: musicBus
      });
    });

    // Kresek vinyl sangat pelan, sesekali.
    if (Math.random() < 0.6) {
      noise({
        dur: 0.05, vol: 0.012, filter: 'highpass', from: 4500,
        delay: delay + Math.random() * BAR, bus: musicBus
      });
    }
  }

  function music(on) {
    musicOn = !!on;
    if (!musicOn) {
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      return;
    }
    if (!ctx) init();
    if (!ctx || musicTimer) return;
    if (ctx.state !== 'running') ctx.resume();
    barIndex = 0;
    nextBarAt = ctx.currentTime + 0.08;
    // Scheduler lookahead: jadwalkan bar berikutnya sebelum waktunya tiba.
    musicTimer = setInterval(function () {
      if (!ctx || ctx.state !== 'running') return;
      while (nextBarAt < ctx.currentTime + 0.7) {
        scheduleBar(nextBarAt);
        barIndex++;
        nextBarAt += BAR;
      }
    }, 250);
  }

  /* ---------------- ekspor ---------------- */

  window.PostmanAudio = {
    init: init,
    sfx: sfx,
    engine: engine,
    music: music,
    setMuted: setMuted
  };
})();
