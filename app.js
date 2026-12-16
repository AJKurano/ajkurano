const TRACKS = [
  {
    id: 'rehbar',
    title: 'Rehbar',
    uri: 'spotify:track:2VbenilDp8vlCP7hhptwgx',
    spotifyUrl: 'https://open.spotify.com/track/2VbenilDp8vlCP7hhptwgx',
    embedUrl: 'https://open.spotify.com/embed/track/2VbenilDp8vlCP7hhptwgx?utm_source=generator&theme=0'
  },
  {
    id: 'mere-jaaneya',
    title: 'Mere Jaaneya',
    uri: 'spotify:track:5nrNe37PSyWgSg16tENDsF',
    spotifyUrl: 'https://open.spotify.com/track/5nrNe37PSyWgSg16tENDsF',
    embedUrl: 'https://open.spotify.com/embed/track/5nrNe37PSyWgSg16tENDsF?utm_source=generator&theme=0'
  },
  {
    id: 'best-thing',
    title: 'Best thing that happened',
    uri: 'spotify:track:1C12zgbQljzyTv9HvYXzi9',
    spotifyUrl: 'https://open.spotify.com/track/1C12zgbQljzyTv9HvYXzi9',
    embedUrl: 'https://open.spotify.com/embed/track/1C12zgbQljzyTv9HvYXzi9?utm_source=generator&theme=0'
  },
  {
    id: 'this-feeling',
    title: 'This Feeling',
    uri: 'spotify:track:5jWneYvTa8Mwe0UTGYq1Ek',
    spotifyUrl: 'https://open.spotify.com/track/5jWneYvTa8Mwe0UTGYq1Ek',
    embedUrl: 'https://open.spotify.com/embed/track/5jWneYvTa8Mwe0UTGYq1Ek?utm_source=generator&theme=0'
  },
  {
    id: 'assurance',
    title: 'Assurance',
    uri: 'spotify:track:2xgunbxrkwUTPiXWe8MtfI',
    spotifyUrl: 'https://open.spotify.com/track/2xgunbxrkwUTPiXWe8MtfI',
    embedUrl: 'https://open.spotify.com/embed/track/2xgunbxrkwUTPiXWe8MtfI?utm_source=generator&theme=0'
  },
  {
    id: 'mi-chiquita',
    title: 'Mi Chiquita',
    uri: 'spotify:track:14TZv2bBSJ3VUVE0aYmMei',
    spotifyUrl: 'https://open.spotify.com/track/14TZv2bBSJ3VUVE0aYmMei',
    embedUrl: 'https://open.spotify.com/embed/track/14TZv2bBSJ3VUVE0aYmMei?utm_source=generator&theme=0'
  },
  {
    id: 'aadatein',
    title: 'Aadatein',
    uri: 'spotify:track:6Kbhodn2j4fYj0HW2JAUfM',
    spotifyUrl: 'https://open.spotify.com/track/6Kbhodn2j4fYj0HW2JAUfM',
    embedUrl: 'https://open.spotify.com/embed/track/6Kbhodn2j4fYj0HW2JAUfM?utm_source=generator&theme=0'
  },
  {
    id: 'lightswitch',
    title: 'lightswitch (with urbann)',
    uri: 'spotify:track:4CV1m0Sg74p24VV9rKDYvo',
    spotifyUrl: 'https://open.spotify.com/track/4CV1m0Sg74p24VV9rKDYvo',
    embedUrl: 'https://open.spotify.com/embed/track/4CV1m0Sg74p24VV9rKDYvo?utm_source=generator&theme=0'
  },
  {
    id: 'letitgo',
    title: 'letitgo* – from NEWERA*',
    uri: 'spotify:track:5ZgR0a7PfiYUqyCzy9IWAj',
    spotifyUrl: 'https://open.spotify.com/track/5ZgR0a7PfiYUqyCzy9IWAj',
    embedUrl: 'https://open.spotify.com/embed/track/5ZgR0a7PfiYUqyCzy9IWAj?utm_source=generator&theme=0'
  },
  {
    id: 'udd-jaa',
    title: 'Udd Jaa (feat. AJ Kurano & Genome) – from Bikhra EP',
    uri: 'spotify:track:3OqvQGp3D7nbhiMKBAzu3p',
    spotifyUrl: 'https://open.spotify.com/track/3OqvQGp3D7nbhiMKBAzu3p',
    embedUrl: 'https://open.spotify.com/embed/track/3OqvQGp3D7nbhiMKBAzu3p?utm_source=generator&theme=0'
  },
  {
    id: 'aa-tuu',
    title: 'Aa Tuu (feat. Veer Kalakaar & AJ Kurano) – from Bikhra EP',
    uri: 'spotify:track:7dC9c3VOZJt14ibK6N9mtu',
    spotifyUrl: 'https://open.spotify.com/track/7dC9c3VOZJt14ibK6N9mtu',
    embedUrl: 'https://open.spotify.com/embed/track/7dC9c3VOZJt14ibK6N9mtu?utm_source=generator&theme=0'
  },
  {
    id: 'cozyness-remix',
    title: 'cozy(ness) (AJ Kurano Remix) – original by TheKrypt',
    uri: 'spotify:track:6jmBsuk8vzdJgRLJgH1sn5',
    spotifyUrl: 'https://open.spotify.com/track/6jmBsuk8vzdJgRLJgH1sn5',
    embedUrl: 'https://open.spotify.com/embed/track/6jmBsuk8vzdJgRLJgH1sn5?utm_source=generator&theme=0'
  },
  {
    id: 'cozyness-orig',
    title: 'cozy(ness) (TheKrypt feat. AJ Kurano & Nishchay Joshi)',
    uri: 'spotify:track:6jmBsuk8vzdJgRLJgH1sn5',
    spotifyUrl: 'https://open.spotify.com/track/6jmBsuk8vzdJgRLJgH1sn5',
    embedUrl: 'https://open.spotify.com/embed/track/6jmBsuk8vzdJgRLJgH1sn5?utm_source=generator&theme=0'
  }
];

let currentTrack = null;
let isSilent = false;
let isPlaying = false;
let spotifyApi = null;
let spotifyController = null;
let pendingAutoplay = false;

const audioModal = document.getElementById('audio-modal');
const stepTrack = document.getElementById('step-track');
const stepMode = document.getElementById('step-mode');
const trackListEl = document.getElementById('track-list');

const musicDock = document.getElementById('music-dock');
const dockTrackName = document.getElementById('dock-track-name');
const dockToggleBtn = document.getElementById('dock-toggle-btn');
const dockNextBtn = document.getElementById('dock-next-btn');
const spotifyEmbedWrap = document.getElementById('spotify-embed-wrap');
const spotifyIframe = document.getElementById('spotify-iframe');
const drawerTrackList = document.getElementById('drawer-track-list');
const visualizerEl = document.getElementById('ambient-visualizer');

function getRandomTrack(excludeId = null) {
  const pool = excludeId ? TRACKS.filter((t) => t.id !== excludeId) : TRACKS;
  const source = pool.length ? pool : TRACKS;
  return source[Math.floor(Math.random() * source.length)];
}

function syncVisualizerState() {
  if (!visualizerEl) return;
  const active = !isSilent && Boolean(currentTrack) && isPlaying;
  visualizerEl.classList.toggle('is-active', active);
  visualizerEl.classList.toggle('is-paused', !isSilent && Boolean(currentTrack) && !isPlaying);
  visualizerEl.classList.toggle('is-silent', isSilent || !currentTrack);
}

function setPlaybackState(playing) {
  isPlaying = Boolean(playing);
  syncVisualizerState();
}

function playControllerNow() {
  if (!spotifyController || isSilent) return;
  try {
    spotifyController.play();
  } catch (_) {
  }
}

function mountSpotifyEmbed(track, shouldPlay = true) {
  if (!track || isSilent) return;
  pendingAutoplay = shouldPlay;

  if (spotifyEmbedWrap) spotifyEmbedWrap.classList.remove('hidden');

  if (spotifyApi) {
    const host = spotifyEmbedWrap || spotifyIframe?.parentElement;
    if (!host) return;

    if (spotifyController) {
      try {
        spotifyController.loadUri(track.uri);
        if (shouldPlay) {
          setTimeout(() => playControllerNow(), 350);
        }
        return;
      } catch (_) {
        spotifyController = null;
      }
    }

    host.innerHTML = '<div id="spotify-api-host"></div>';
    const apiHost = document.getElementById('spotify-api-host');
    spotifyApi.createController(apiHost, { width: '100%', height: 152, uri: track.uri }, (controller) => {
      spotifyController = controller;
      controller.addListener('ready', () => {
        if (pendingAutoplay) {
          playControllerNow();
        }
      });
      controller.addListener('playback_started', () => {
        pendingAutoplay = false;
        setPlaybackState(true);
      });
      controller.addListener('playback_update', (event) => {
        const data = event?.data || {};
        if (typeof data.isPaused === 'boolean') {
          setPlaybackState(!data.isPaused);
        }
      });
    });
    return;
  }

  if (spotifyIframe) {
    spotifyIframe.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture');
    spotifyIframe.src = track.embedUrl;
  }
}

function selectTrackAndPlay(track, { closeModal = false } = {}) {
  if (closeModal && audioModal) {
    audioModal.classList.add('hidden');
  }

  if (!track) {
    setSilentMode({ closeModal });
    return;
  }

  isSilent = false;
  currentTrack = track;
  setPlaybackState(false);

  if (dockTrackName) dockTrackName.textContent = track.title;

  document.querySelectorAll('.drawer-track-item').forEach((el) => {
    el.classList.toggle('active', el.dataset.id === track.id);
  });
  document.querySelectorAll('.drawer-silent-btn').forEach((el) => {
    el.classList.remove('active');
  });

  mountSpotifyEmbed(track, true);
}

function setSilentMode({ closeModal = false } = {}) {
  if (closeModal && audioModal) {
    audioModal.classList.add('hidden');
  }

  isSilent = true;
  currentTrack = null;
  pendingAutoplay = false;
  setPlaybackState(false);

  if (dockTrackName) dockTrackName.textContent = 'Silent';
  if (spotifyEmbedWrap) spotifyEmbedWrap.classList.add('hidden');

  if (spotifyController) {
    try { spotifyController.pause(); } catch (_) {}
  }
  if (spotifyIframe) {
    spotifyIframe.src = '';
  }

  document.querySelectorAll('.drawer-track-item').forEach((el) => {
    el.classList.remove('active');
  });
  document.querySelectorAll('.drawer-silent-btn').forEach((el) => {
    el.classList.toggle('active', true);
  });
}

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  spotifyApi = IFrameAPI;
  if (currentTrack && !isSilent && !spotifyController) {
    mountSpotifyEmbed(currentTrack, pendingAutoplay);
  }
};

(function loadSpotifyIframeApi() {
  if (document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')) return;
  const script = document.createElement('script');
  script.src = 'https://open.spotify.com/embed/iframe-api/v1';
  script.async = true;
  document.body.appendChild(script);
})();

function initTrackOptions() {
  if (stepMode) stepMode.classList.remove('active');
  if (stepTrack) stepTrack.classList.add('active');

  if (trackListEl) {
    trackListEl.innerHTML = '';

    TRACKS.forEach((track) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-option-btn';
      btn.textContent = track.title;
      btn.addEventListener('click', () => {
        selectTrackAndPlay(track, { closeModal: true });
      });
      trackListEl.appendChild(btn);
    });

    const randomBtn = document.createElement('button');
    randomBtn.type = 'button';
    randomBtn.className = 'track-option-btn special';
    randomBtn.textContent = '⇄ Random Song';
    randomBtn.addEventListener('click', () => {
      selectTrackAndPlay(getRandomTrack(), { closeModal: true });
    });
    trackListEl.appendChild(randomBtn);

    const silentModalBtn = document.createElement('button');
    silentModalBtn.type = 'button';
    silentModalBtn.className = 'track-option-btn special';
    silentModalBtn.textContent = '🔇 Silent';
    silentModalBtn.addEventListener('click', () => {
      setSilentMode({ closeModal: true });
    });
    trackListEl.appendChild(silentModalBtn);
  }

  if (drawerTrackList) {
    drawerTrackList.innerHTML = '';

    TRACKS.forEach((track) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'drawer-track-item';
      item.dataset.id = track.id;
      item.textContent = track.title;
      item.addEventListener('click', () => {
        selectTrackAndPlay(track);
      });
      drawerTrackList.appendChild(item);
    });

    const silentListBtn = document.createElement('button');
    silentListBtn.type = 'button';
    silentListBtn.className = 'drawer-track-item drawer-silent-btn';
    silentListBtn.dataset.id = 'silent';
    silentListBtn.textContent = '🔇 Silent (No Song)';
    silentListBtn.addEventListener('click', () => {
      setSilentMode();
    });
    drawerTrackList.appendChild(silentListBtn);
  }

  syncVisualizerState();
}

if (dockToggleBtn && musicDock) {
  dockToggleBtn.addEventListener('click', () => {
    const isExpanded = musicDock.classList.toggle('expanded');
    musicDock.classList.toggle('minimized', !isExpanded);
    dockToggleBtn.setAttribute('aria-expanded', String(isExpanded));
    dockToggleBtn.textContent = isExpanded ? '▼' : '▲';
  });
}

if (dockNextBtn) {
  dockNextBtn.addEventListener('click', () => {
    selectTrackAndPlay(getRandomTrack(currentTrack?.id));
  });
}

const sections = document.querySelectorAll('.story-section');
const navPills = document.querySelectorAll('.nav-pill');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bg = entry.target.dataset.bg;
        const text = entry.target.dataset.text;
        const accent = entry.target.dataset.accent;

        document.documentElement.style.setProperty('--bg-color', bg);
        document.documentElement.style.setProperty('--text-color', text);
        document.documentElement.style.setProperty('--accent-color', accent);

        const id = entry.target.id;
        updateActiveNav(id);
      }
    });
  },
  { threshold: 0.42 }
);

sections.forEach((sec) => sectionObserver.observe(sec));

function updateActiveNav(pageId) {
  const num = parseInt(pageId.replace('page-', ''), 10);
  let activeKey = '';
  if (num >= 2 && num <= 3) activeKey = 'page-2';
  else if (num >= 4 && num <= 5) activeKey = 'page-4';
  else if (num >= 6 && num <= 11) activeKey = 'page-6';
  else if (num >= 12 && num <= 15) activeKey = 'page-12';
  else if (num >= 16 && num <= 19) activeKey = 'page-16';
  else if (num === 20) activeKey = 'page-20';

  navPills.forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.target === activeKey);
  });
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

initTrackOptions();

(function initMobileCircleMinimizers() {
  const style = document.createElement('style');
  style.id = 'app-js-circle-minimizer-styles';
  style.textContent = `
    :root {
      --slide-ease: cubic-bezier(0.22, 1, 0.36, 1);
    }

    .js-circle-btn {
      width: 44px;
      height: 44px;
      min-width: 44px;
      border-radius: 50%;
      border: 1px solid color-mix(in srgb, var(--text-color, #ffffff) 22%, transparent);
      background: color-mix(in srgb, var(--bg-color, #111113) 82%, transparent);
      color: var(--text-color, #ffffff);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
      display: inline-grid;
      place-items: center;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
      padding: 0;
      flex-shrink: 0;
      transition:
        transform 0.28s var(--slide-ease),
        background-color 0.35s ease,
        color 0.35s ease,
        opacity 0.25s ease;
    }

    .js-circle-btn:hover {
      transform: scale(1.06);
    }

    .js-mini-action {
      width: 28px;
      height: 28px;
      min-width: 28px;
      font-size: 13px;
      margin-left: 6px;
      box-shadow: none;
    }

    /* Larger scale for the top bar's minimize button only */
    #jsNavMinimizeBtn.js-mini-action {
      width: 40px;
      height: 40px;
      min-width: 40px;
      font-size: 18px;
      margin-left: 8px;
    }

    /* Keep top nav anchored to its side instead of jumping to center/left */
    .js-top-nav-anim {
      max-width: 920px;
      max-height: 64px;
      overflow: hidden;
      margin-left: auto !important;
      margin-right: 0 !important;
      transition:
        max-width 0.42s var(--slide-ease),
        max-height 0.42s var(--slide-ease),
        width 0.42s var(--slide-ease),
        height 0.42s var(--slide-ease),
        padding 0.42s var(--slide-ease),
        border-radius 0.42s var(--slide-ease),
        gap 0.35s var(--slide-ease),
        background-color 0.35s ease,
        color 0.35s ease;
    }

    .js-top-nav-anim > :not(#jsNavRestoreBtn) {
      opacity: 1;
      transform: translateX(0);
      transition:
        opacity 0.22s ease 0.08s,
        transform 0.34s var(--slide-ease) 0.04s;
    }

    #jsNavRestoreBtn {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      box-shadow: none;
      opacity: 0;
      transform: scale(0.75) rotate(-25deg);
      pointer-events: none;
      transition:
        opacity 0.22s ease,
        transform 0.34s var(--slide-ease);
    }

    .js-top-nav-circle {
      width: 48px !important;
      min-width: 48px !important;
      max-width: 48px !important;
      height: 48px !important;
      max-height: 48px !important;
      padding: 0 !important;
      gap: 0 !important;
      border-radius: 50% !important;
      overflow: hidden !important;
    }

    .js-top-nav-circle > :not(#jsNavRestoreBtn) {
      opacity: 0;
      transform: translateX(14px);
      pointer-events: none;
      transition:
        opacity 0.14s ease,
        transform 0.26s var(--slide-ease);
    }

    .js-top-nav-circle #jsNavRestoreBtn {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      pointer-events: auto;
      transition:
        opacity 0.24s ease 0.1s,
        transform 0.36s var(--slide-ease) 0.08s;
    }

    /* Keep music dock anchored to its corner without overriding position: fixed */
    #music-dock.js-dock-anim {
      max-width: 420px;
      max-height: 76vh;
      overflow: hidden;
      transition:
        max-width 0.44s var(--slide-ease),
        max-height 0.44s var(--slide-ease),
        width 0.44s var(--slide-ease),
        height 0.44s var(--slide-ease),
        padding 0.44s var(--slide-ease),
        border-radius 0.44s var(--slide-ease),
        background-color 0.35s ease,
        color 0.35s ease,
        box-shadow 0.35s ease;
    }

    #music-dock.js-dock-anim > :not(#jsDockRestoreBtn) {
      opacity: 1;
      transform: translateY(0) scale(1);
      transition:
        opacity 0.22s ease 0.08s,
        transform 0.34s var(--slide-ease) 0.04s;
    }

    #jsDockRestoreBtn {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      box-shadow: none;
      opacity: 0;
      transform: scale(0.72) rotate(20deg);
      pointer-events: none;
      transition:
        opacity 0.22s ease,
        transform 0.34s var(--slide-ease);
    }

    #music-dock.js-dock-circle {
      width: 48px !important;
      min-width: 48px !important;
      max-width: 48px !important;
      height: 48px !important;
      max-height: 48px !important;
      padding: 0 !important;
      border-radius: 50% !important;
      overflow: hidden !important;
    }

    #music-dock.js-dock-circle > :not(#jsDockRestoreBtn) {
      opacity: 0;
      transform: translateY(14px) scale(0.96);
      pointer-events: none;
      transition:
        opacity 0.14s ease,
        transform 0.26s var(--slide-ease);
    }

    #music-dock.js-dock-circle #jsDockRestoreBtn {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      pointer-events: auto;
      transition:
        opacity 0.24s ease 0.1s,
        transform 0.36s var(--slide-ease) 0.08s;
    }

    #music-dock.js-dock-circle.is-playing {
      box-shadow:
        0 0 0 2px color-mix(in srgb, var(--accent-color, #a48bff) 65%, transparent),
        0 10px 26px rgba(0, 0, 0, 0.24);
    }
  `;
  document.head.appendChild(style);

  // Helper: ensure container establishes a positioning context without breaking fixed/absolute
  function ensurePositioned(el) {
    if (!el) return;
    const pos = getComputedStyle(el).position;
    if (pos === 'static') {
      el.style.position = 'relative';
    }
  }

  // Helper: if a fixed/absolute element stretches with both left & right, anchor it to its active side
  function anchorToCorner(el, preferRight = true) {
    if (!el) return;
    const cs = getComputedStyle(el);
    if (cs.position !== 'fixed' && cs.position !== 'absolute') return;
    const hasLeft = cs.left !== 'auto';
    const hasRight = cs.right !== 'auto';
    if (hasLeft && hasRight) {
      if (preferRight) {
        el.style.left = 'auto';
      } else {
        el.style.right = 'auto';
      }
    }
  }

  // 2. Top quick-access menu setup
  const firstPill = document.querySelector('.nav-pill');
  const topMenuBox =
    document.querySelector('.nav-links') ||
    (firstPill && firstPill.parentElement) ||
    document.querySelector('header nav') ||
    document.querySelector('nav');

  let setNavMinimized = () => {};
  if (topMenuBox) {
    ensurePositioned(topMenuBox);
    anchorToCorner(topMenuBox, true);
    anchorToCorner(topMenuBox.parentElement, true);
    topMenuBox.classList.add('js-top-nav-anim');

    const navRestoreBtn = document.createElement('button');
    navRestoreBtn.type = 'button';
    navRestoreBtn.id = 'jsNavRestoreBtn';
    navRestoreBtn.className = 'js-circle-btn';
    navRestoreBtn.setAttribute('aria-label', 'Open quick menu');
    navRestoreBtn.setAttribute('aria-expanded', 'true');
    navRestoreBtn.title = 'Open menu';
    navRestoreBtn.textContent = '☰';

    const navMinimizeBtn = document.createElement('button');
    navMinimizeBtn.type = 'button';
    navMinimizeBtn.id = 'jsNavMinimizeBtn';
    navMinimizeBtn.className = 'js-circle-btn js-mini-action';
    navMinimizeBtn.setAttribute('aria-label', 'Minimize quick menu');
    navMinimizeBtn.title = 'Minimize menu';
    navMinimizeBtn.textContent = '×';

    topMenuBox.appendChild(navMinimizeBtn);
    topMenuBox.appendChild(navRestoreBtn);

    setNavMinimized = (minimized) => {
      topMenuBox.classList.toggle('js-top-nav-circle', minimized);
      navRestoreBtn.setAttribute('aria-expanded', String(!minimized));
    };

    navMinimizeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setNavMinimized(true);
    });

    navRestoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setNavMinimized(false);
    });

    topMenuBox.querySelectorAll('a, .nav-pill').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 720px)').matches) {
          setNavMinimized(true);
        }
      });
    });
  }

  // 3. Song picker / music dock setup
  const dockEl = document.getElementById('music-dock');
  let setDockMinimized = () => {};
  if (dockEl) {
    ensurePositioned(dockEl);
    // Keep whichever horizontal edge the dock is already anchored to
    const dockCs = getComputedStyle(dockEl);
    const dockOnRight = dockCs.right !== 'auto' && (dockCs.left === 'auto' || parseFloat(dockCs.right) <= parseFloat(dockCs.left));
    anchorToCorner(dockEl, dockOnRight);
    dockEl.classList.add('js-dock-anim');

    const dockRestoreBtn = document.createElement('button');
    dockRestoreBtn.type = 'button';
    dockRestoreBtn.id = 'jsDockRestoreBtn';
    dockRestoreBtn.className = 'js-circle-btn';
    dockRestoreBtn.setAttribute('aria-label', 'Open song picker');
    dockRestoreBtn.setAttribute('aria-expanded', 'true');
    dockRestoreBtn.title = 'Open song picker';
    dockRestoreBtn.textContent = '♫';

    const dockMinimizeBtn = document.createElement('button');
    dockMinimizeBtn.type = 'button';
    dockMinimizeBtn.id = 'jsDockMinimizeBtn';
    dockMinimizeBtn.className = 'js-circle-btn js-mini-action';
    dockMinimizeBtn.setAttribute('aria-label', 'Minimize song picker');
    dockMinimizeBtn.title = 'Minimize to circle';
    dockMinimizeBtn.textContent = '—';

    const dockHeader =
      dockEl.querySelector('.dock-header') ||
      dockEl.firstElementChild ||
      dockEl;
    dockHeader.appendChild(dockMinimizeBtn);
    dockEl.appendChild(dockRestoreBtn);

    setDockMinimized = (minimized) => {
      dockEl.classList.toggle('js-dock-circle', minimized);
      dockRestoreBtn.setAttribute('aria-expanded', String(!minimized));
    };

    dockMinimizeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDockMinimized(true);
    });

    dockRestoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      setDockMinimized(false);
    });
  }

  // 4. Start both as circles on mobile (<= 720px) and expanded on desktop
  const mq = window.matchMedia('(max-width: 720px)');
  const syncViewport = (e) => {
    setNavMinimized(e.matches);
    setDockMinimized(e.matches);
  };
  syncViewport(mq);
  mq.addEventListener('change', syncViewport);
})();

(function initSpotifyBrowserLoginButton() {
  const AJ_KURANO_ARTIST_URL = 'https://open.spotify.com/artist/1cmeVR0N5EIjWfW2QT1Yn8';
  const SPOTIFY_LOGIN_TO_ARTIST_URL =
    'https://accounts.spotify.com/login?continue=' +
    encodeURIComponent(AJ_KURANO_ARTIST_URL);

  // 1. Inject Spotify-green styling without overriding sibling layout/alignment
  const style = document.createElement('style');
  style.id = 'spotify-browser-login-style';
  style.textContent = `
    .spotify-browser-login-btn {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      background-color: #1DB954 !important;
      border-color: #1DB954 !important;
      color: #0b0d0c !important;
      font-weight: 700 !important;
      cursor: pointer;
      vertical-align: middle;
      transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
    }

    .spotify-browser-login-btn:hover {
      background-color: #1ed760 !important;
      border-color: #1ed760 !important;
      transform: translateY(-1px);
    }

    .spotify-browser-login-btn:active {
      transform: scale(0.99);
    }

    .spotify-browser-login-btn svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      fill: currentColor;
    }
  `;
  document.head.appendChild(style);

  // 2. Find the last button inside the first screen's track-selection menu
  const firstScreenRoot =
    document.getElementById('track-list') ||
    document.getElementById('step-track');

  if (!firstScreenRoot || document.getElementById('spotifyBrowserLoginBtn')) return;

  const existingBtns = firstScreenRoot.querySelectorAll('button');
  const lastBtn = existingBtns[existingBtns.length - 1];
  const targetRow = lastBtn ? lastBtn.parentElement : firstScreenRoot;

  // Ensure the container row keeps items inline on the same line if it's a flex/block wrapper
  if (lastBtn && targetRow) {
    const rowStyle = getComputedStyle(targetRow);
    if (rowStyle.display === 'block') {
      targetRow.style.display = 'flex';
      targetRow.style.flexWrap = 'wrap';
      targetRow.style.alignItems = 'center';
      targetRow.style.gap = rowStyle.gap && rowStyle.gap !== 'normal' ? rowStyle.gap : '8px';
    }
  }

  // 3. Create the button reusing the last button's classes & box metrics
  const loginBtn = document.createElement('button');
  loginBtn.type = 'button';
  loginBtn.id = 'spotifyBrowserLoginBtn';
  if (lastBtn && lastBtn.className) {
    loginBtn.className = lastBtn.className + ' spotify-browser-login-btn';
  } else {
    loginBtn.className = 'spotify-browser-login-btn';
  }

  loginBtn.setAttribute('aria-label', 'Login to Spotify In your Browser');
  loginBtn.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
    <span>Login to Spotify In your Browser</span>
  `;

  // Sync exact box metrics (padding, height, border-radius, font-size, margin) with the last button
  if (lastBtn) {
    const cs = getComputedStyle(lastBtn);
    loginBtn.style.padding = cs.padding;
    loginBtn.style.borderRadius = cs.borderRadius;
    loginBtn.style.fontSize = cs.fontSize;
    loginBtn.style.lineHeight = cs.lineHeight;
    loginBtn.style.margin = cs.margin;
    loginBtn.style.minHeight = cs.height;
    // Prevent width: 100% from forcing a line break if sibling buttons are inline/auto-sized
    if (cs.width !== '100%' && parseFloat(cs.width) < targetRow.clientWidth * 0.9) {
      loginBtn.style.width = 'auto';
    }
    lastBtn.insertAdjacentElement('afterend', loginBtn);
  } else {
    targetRow.appendChild(loginBtn);
  }

  loginBtn.addEventListener('click', () => {
    window.open(SPOTIFY_LOGIN_TO_ARTIST_URL, '_blank', 'noopener,noreferrer');
  });
})();

(function fixTopNavClippingAndOverflow() {
  const isMobile = () => window.innerWidth <= 900;

  // 1. Walk up from the top menu and remove any parent height/overflow clipping
  const navTarget =
    document.querySelector('.js-top-nav-anim') ||
    document.querySelector('.nav-links') ||
    (document.querySelector('.nav-pill') && document.querySelector('.nav-pill').parentElement) ||
    document.querySelector('header nav') ||
    document.querySelector('nav');

  function applyFix() {
    // Prevent horizontal scroll on root
    document.documentElement.style.setProperty('overflow-x', 'clip', 'important');
    document.body.style.setProperty('overflow-x', 'clip', 'important');
    document.documentElement.style.setProperty('max-width', '100%', 'important');
    document.body.style.setProperty('max-width', '100%', 'important');

    if (!navTarget) return;

    // Unclip every ancestor between navTarget and <body> (e.g. <header>, .topbar, .nav-wrap)
    let parent = navTarget.parentElement;
    while (parent && parent !== document.body) {
      const cs = getComputedStyle(parent);
      if (cs.overflow === 'hidden' || cs.overflowY === 'hidden' || cs.overflowX === 'hidden') {
        parent.style.setProperty('overflow', 'visible', 'important');
      }
      if (cs.height !== 'auto' && parseFloat(cs.height) < 120) {
        parent.style.setProperty('height', 'auto', 'important');
        parent.style.setProperty('min-height', cs.height, 'important');
      }
      parent = parent.parentElement;
    }

    // Style the expanded top menu cleanly on mobile
    if (isMobile() && !navTarget.classList.contains('js-top-nav-circle')) {
      navTarget.style.setProperty('display', 'flex', 'important');
      navTarget.style.setProperty('flex-wrap', 'wrap', 'important');
      navTarget.style.setProperty('align-items', 'center', 'important');
      navTarget.style.setProperty('justify-content', 'flex-end', 'important');
      navTarget.style.setProperty('gap', '6px', 'important');
      navTarget.style.setProperty('max-width', 'calc(100vw - 24px)', 'important');
      navTarget.style.setProperty('height', 'auto', 'important');
      navTarget.style.setProperty('max-height', 'none', 'important');
      navTarget.style.setProperty('overflow', 'visible', 'important');
      navTarget.style.setProperty('padding', '8px 10px', 'important');
      navTarget.style.setProperty('border-radius', '18px', 'important');
      navTarget.style.setProperty('box-sizing', 'border-box', 'important');

      navTarget.querySelectorAll('a, button:not(#jsNavRestoreBtn)').forEach((item) => {
        if (item.id === 'jsNavMinimizeBtn') {
          item.style.setProperty('width', '32px', 'important');
          item.style.setProperty('height', '32px', 'important');
          item.style.setProperty('min-width', '32px', 'important');
          item.style.setProperty('padding', '0', 'important');
          return;
        }
        item.style.setProperty('font-size', '11px', 'important');
        item.style.setProperty('line-height', '1.25', 'important');
        item.style.setProperty('padding', '6px 10px', 'important');
        item.style.setProperty('margin', '0', 'important');
        item.style.setProperty('white-space', 'nowrap', 'important');
      });
    } else if (!isMobile() || navTarget.classList.contains('js-top-nav-circle')) {
      // Clear inline overrides when collapsed into circle or on desktop
      [
        'display', 'flex-wrap', 'align-items', 'justify-content', 'gap',
        'max-width', 'height', 'max-height', 'overflow', 'padding', 'border-radius'
      ].forEach((prop) => navTarget.style.removeProperty(prop));
    }
  }

  // Re-run on load, resize, and whenever the menu opens/closes
  applyFix();
  window.addEventListener('resize', applyFix);
  if (navTarget) {
    new MutationObserver(applyFix).observe(navTarget, {
      attributes: true,
      attributeFilter: ['class']
    });
  }
})();
