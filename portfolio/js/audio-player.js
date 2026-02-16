/**
 * Minimalist audio player with static waveform bars and play state.
 * Uses Web Audio API only when playing for a subtle visualizer effect.
 */
(function () {
  const BAR_COUNT = 32;
  const BAR_MIN = 0.2;
  const BAR_MAX = 1;

  function formatTime(seconds) {
    if (!isFinite(seconds) || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function createBars(container) {
    container.innerHTML = '';
    for (let i = 0; i < BAR_COUNT; i++) {
      const bar = document.createElement('span');
      bar.className = 'bar';
      bar.style.height = (BAR_MIN + (BAR_MAX - BAR_MIN) * (0.3 + 0.7 * Math.random())) + 'em';
      container.appendChild(bar);
    }
    return container.querySelectorAll('.bar');
  }

  function initPlayer(block) {
    const btn = block.querySelector('.audio-player__btn');
    const waveformEl = block.querySelector('[data-waveform]');
    const currentEl = block.querySelector('.audio-player__current');
    const totalEl = block.querySelector('.audio-player__total');
    const audio = block.querySelector('audio');
    if (!audio || !btn) return;

    const bars = createBars(waveformEl);
    let analyser = null;
    let dataArray = null;
    let animationId = null;

    function setPlaying(playing) {
      block.classList.toggle('is-playing', playing);
      if (playing) {
        if (!analyser && typeof AudioContext !== 'undefined') {
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const src = ctx.createMediaElementSource(audio);
            analyser = ctx.createAnalyser();
            analyser.fftSize = 64;
            analyser.smoothingTimeConstant = 0.8;
            src.connect(analyser);
            analyser.connect(ctx.destination);
            dataArray = new Uint8Array(analyser.frequencyBinCount);
          } catch (_) {}
        }
        loop();
      } else {
        if (animationId) cancelAnimationFrame(animationId);
        bars.forEach((b, i) => b.classList.remove('active'));
      }
    }

    function loop() {
      if (!analyser || !dataArray) {
        animationId = requestAnimationFrame(loop);
        return;
      }
      analyser.getByteFrequencyData(dataArray);
      const step = Math.floor(dataArray.length / BAR_COUNT);
      bars.forEach((bar, i) => {
        const v = dataArray[i * step] / 255;
        bar.classList.toggle('active', v > 0.12);
        bar.style.height = (BAR_MIN + (BAR_MAX - BAR_MIN) * Math.max(0.3, v)) + 'em';
      });
      animationId = requestAnimationFrame(loop);
    }

    function updateTime() {
      currentEl.textContent = formatTime(audio.currentTime);
    }

    function updateTotal() {
      totalEl.textContent = formatTime(audio.duration);
    }

    btn.addEventListener('click', function () {
      if (audio.paused) {
        document.querySelectorAll('.audio-player audio').forEach(function (other) {
          if (other !== audio) { other.pause(); }
        });
        audio.play().catch(function () {});
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', function () { setPlaying(true); });
    audio.addEventListener('pause', function () { setPlaying(false); });
    audio.addEventListener('ended', function () { setPlaying(false); });
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateTotal);
    if (audio.readyState >= 1) updateTotal();
  }

  function init() {
    document.querySelectorAll('.audio-player').forEach(initPlayer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
