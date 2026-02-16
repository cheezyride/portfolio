/**
 * Discography — filter switching, track rendering, version toggle
 * Audio logic is NOT implemented here — placeholders only.
 */
(function () {

    /* ── Track Data ─────────────────────────────────────────── */
    var TRACKS = {
      written: [
        {
          num: '01', year: '2024', title: 'Unspoken',
          desc: 'Co-written topline for an R&B slow burn about things left unsaid.'
        },
        {
          num: '02', year: '2024', title: 'Glass Hours',
          desc: 'Collaborative session exploring fragile late-night emotions and stillness.'
        },
        {
          num: '03', year: '2023', title: 'Salt & Light',
          desc: 'Lyric and melody written for an indie pop release with acoustic roots.'
        }
      ],
      production: [
        {
          num: '01', year: '2024', title: 'Redline',
          desc: 'Full production from scratch — beat, arrangement, sound design, and final bounce.'
        },
        {
          num: '02', year: '2024', title: 'After Hours',
          desc: 'Lo-fi R&B production built around a live guitar loop and layered pads.'
        },
        {
          num: '03', year: '2023', title: 'Hollow Ground',
          desc: 'Dark pop production featuring cinematic strings and heavy 808 movement.'
        }
      ],
      mixing: [
        {
          num: '01', year: '2024', title: 'Weightless',
          desc: 'Mixing session focused on vocal clarity and controlled low-end translation.',
          hasSwitch: true, switchLabels: ['Rough', 'Mixed']
        },
        {
          num: '02', year: '2024', title: 'Blue Distance',
          desc: 'Dense arrangement stripped back to clarity through surgical mix decisions.',
          hasSwitch: true, switchLabels: ['Rough', 'Mixed']
        },
        {
          num: '03', year: '2023', title: 'The Fold',
          desc: 'Stereo width and depth work across a dense cinematic indie record.',
          hasSwitch: true, switchLabels: ['Rough', 'Mixed']
        }
      ],
      mastering: [
        {
          num: '01', year: '2024', title: 'No Signal',
          desc: 'Mastered for streaming — loudness, tone, and cross-platform consistency.',
          hasSwitch: true, switchLabels: ['Mix', 'Mastered']
        },
        {
          num: '02', year: '2024', title: 'Carbon',
          desc: 'Mastering with focus on preserving dynamic range while hitting target LUFS.',
          hasSwitch: true, switchLabels: ['Mix', 'Mastered']
        },
        {
          num: '03', year: '2023', title: 'Ivory Coast',
          desc: 'Final mastering pass for an EP targeting both vinyl and digital release.',
          hasSwitch: true, switchLabels: ['Mix', 'Mastered']
        }
      ]
    };
  
    /* ── Seeded waveform generator ───────────────────────────── */
    function generateWaveform(seed) {
      var bars = [];
      var count = 52;
      var x = seed || 42;
      for (var i = 0; i < count; i++) {
        // Simple LCG pseudo-random — same seed = same waveform every render
        x = ((x * 1664525) + 1013904223) & 0x7fffffff;
        var r = (x & 0xff) / 255;
        // Bell-curve envelope so edges are shorter, middle is taller
        var pos = i / count;
        var envelope = Math.sin(pos * Math.PI) * 0.55 + 0.45;
        var h = Math.max(4, Math.round((r * 0.65 + 0.35) * envelope * 26));
        bars.push(h);
      }
      return bars;
    }
  
    /* ── Render a single track row ───────────────────────────── */
    function renderTrack(track, index) {
      var bars = generateWaveform(index * 173 + 31);
      var barsHTML = bars.map(function (h) {
        return '<span class="bar" style="height:' + h + 'px"></span>';
      }).join('');
  
      // Placeholder time — just a visual
      var mins = 3;
      var secs = String((index * 23 + 18) % 60).padStart ? String((index * 23 + 18) % 60).padStart(2, '0') : ('0' + ((index * 23 + 18) % 60)).slice(-2);
      var timeDisplay = mins + ':' + secs;
  
      var switchHTML = '';
      if (track.hasSwitch) {
        switchHTML = '<div class="disco-version-switch" role="group" aria-label="Version toggle">'
          + '<button class="disco-version is-active" type="button">' + track.switchLabels[0] + '</button>'
          + '<button class="disco-version" type="button">' + track.switchLabels[1] + '</button>'
          + '</div>';
      }
  
      return '<div class="disco-track">'
        + '<div class="disco-track__meta">'
          + '<div class="disco-track__header">'
            + '<span class="disco-track__num">Track ' + track.num + '</span>'
            + '<span class="disco-track__year">' + track.year + '</span>'
          + '</div>'
          + '<h3 class="disco-track__title">' + track.title + '</h3>'
          + '<p class="disco-track__desc">' + track.desc + '</p>'
        + '</div>'
        + '<div class="disco-track__player-wrap">'
          + switchHTML
          + '<div class="disco-player">'
            + '<button class="disco-player__btn" type="button" aria-label="Play ' + track.title + '">'
              + '<svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><polygon points="3,1 13,8 3,15"/></svg>'
            + '</button>'
            + '<div class="disco-player__waveform">' + barsHTML + '</div>'
            + '<span class="disco-player__time">' + timeDisplay + '</span>'
          + '</div>'
        + '</div>'
      + '</div>';
    }
  
    /* ── Render all tracks for a given role ──────────────────── */
    function renderTracks(role) {
      var list = document.getElementById('disco-list');
      if (!list) return;
  
      // Fade out
      list.classList.add('is-fading');
  
      setTimeout(function () {
        var tracks = TRACKS[role] || [];
        list.innerHTML = tracks.map(function (t, i) {
          return renderTrack(t, i);
        }).join('');
  
        // Fade back in on next frame
        requestAnimationFrame(function () {
          list.classList.remove('is-fading');
        });
  
        // Bind version switch buttons
        list.querySelectorAll('.disco-version-switch').forEach(function (sw) {
          sw.querySelectorAll('.disco-version').forEach(function (btn) {
            btn.addEventListener('click', function () {
              sw.querySelectorAll('.disco-version').forEach(function (b) {
                b.classList.remove('is-active');
              });
              btn.classList.add('is-active');
            });
          });
        });
  
      }, 200);
    }
  
    /* ── Init ────────────────────────────────────────────────── */
    var currentRole = 'written';
  
    document.querySelectorAll('.disco-filter').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-role');
        if (role === currentRole) return;
        currentRole = role;
  
        // Update active filter
        document.querySelectorAll('.disco-filter').forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
  
        renderTracks(currentRole);
      });
    });
  
    // First render
    renderTracks(currentRole);
  
  })();