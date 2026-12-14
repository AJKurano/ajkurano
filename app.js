const TRACKS = [
  {
    id: 'rehbar',
    title: 'Rehbar (2026)',
    uri: 'spotify:track:2VbenilDp8vlCP7hhptwgx',
    spotifyUrl: 'https://open.spotify.com/track/2VbenilDp8vlCP7hhptwgx',
    embedUrl: 'https://open.spotify.com/embed/track/2VbenilDp8vlCP7hhptwgx?utm_source=generator&theme=0'
  },
  {
    id: 'mere-jaaneya',
    title: 'Mere Jaaneya (2026)',
    uri: 'spotify:track:5nrNe37PSyWgSg16tENDsF',
    spotifyUrl: 'https://open.spotify.com/track/5nrNe37PSyWgSg16tENDsF',
    embedUrl: 'https://open.spotify.com/embed/track/5nrNe37PSyWgSg16tENDsF?utm_source=generator&theme=0'
  },
  {
    id: 'best-thing',
    title: 'Best thing that happened (2026)',
    uri: 'spotify:track:1C12zgbQljzyTv9HvYXzi9',
    spotifyUrl: 'https://open.spotify.com/track/1C12zgbQljzyTv9HvYXzi9',
    embedUrl: 'https://open.spotify.com/embed/track/1C12zgbQljzyTv9HvYXzi9?utm_source=generator&theme=0'
  },
  {
    id: 'this-feeling',
    title: 'This Feeling (2026)',
    uri: 'spotify:track:5jWneYvTa8Mwe0UTGYq1Ek',
    spotifyUrl: 'https://open.spotify.com/track/5jWneYvTa8Mwe0UTGYq1Ek',
    embedUrl: 'https://open.spotify.com/embed/track/5jWneYvTa8Mwe0UTGYq1Ek?utm_source=generator&theme=0'
  },
  {
    id: 'assurance',
    title: 'Assurance (2026)',
    uri: 'spotify:track:2xgunbxrkwUTPiXWe8MtfI',
    spotifyUrl: 'https://open.spotify.com/track/2xgunbxrkwUTPiXWe8MtfI',
    embedUrl: 'https://open.spotify.com/embed/track/2xgunbxrkwUTPiXWe8MtfI?utm_source=generator&theme=0'
  },
  {
    id: 'mi-chiquita',
    title: 'Mi Chiquita (2026)',
    uri: 'spotify:track:14TZv2bBSJ3VUVE0aYmMei',
    spotifyUrl: 'https://open.spotify.com/track/14TZv2bBSJ3VUVE0aYmMei',
    embedUrl: 'https://open.spotify.com/embed/track/14TZv2bBSJ3VUVE0aYmMei?utm_source=generator&theme=0'
  },
  {
    id: 'aadatein',
    title: 'Aadatein (2025)',
    uri: 'spotify:track:6Kbhodn2j4fYj0HW2JAUfM',
    spotifyUrl: 'https://open.spotify.com/track/6Kbhodn2j4fYj0HW2JAUfM',
    embedUrl: 'https://open.spotify.com/embed/track/6Kbhodn2j4fYj0HW2JAUfM?utm_source=generator&theme=0'
  },
  {
    id: 'lightswitch',
    title: 'lightswitch (with urbann) (2025)',
    uri: 'spotify:track:4CV1m0Sg74p24VV9rKDYvo',
    spotifyUrl: 'https://open.spotify.com/track/4CV1m0Sg74p24VV9rKDYvo',
    embedUrl: 'https://open.spotify.com/embed/track/4CV1m0Sg74p24VV9rKDYvo?utm_source=generator&theme=0'
  },
  {
    id: 'letitgo',
    title: 'letitgo* (2026) – from the release NEWERA*',
    uri: 'spotify:track:5ZgR0a7PfiYUqyCzy9IWAj',
    spotifyUrl: 'https://open.spotify.com/track/5ZgR0a7PfiYUqyCzy9IWAj',
    embedUrl: 'https://open.spotify.com/embed/track/5ZgR0a7PfiYUqyCzy9IWAj?utm_source=generator&theme=0'
  },
  {
    id: 'udd-jaa',
    title: 'Udd Jaa (feat. AJ Kurano & Genome) (2026) – from the Bikhra EP',
    uri: 'spotify:track:3OqvQGp3D7nbhiMKBAzu3p',
    spotifyUrl: 'https://open.spotify.com/track/3OqvQGp3D7nbhiMKBAzu3p',
    embedUrl: 'https://open.spotify.com/embed/track/3OqvQGp3D7nbhiMKBAzu3p?utm_source=generator&theme=0'
  },
  {
    id: 'aa-tuu',
    title: 'Aa Tuu (feat. Veer Kalakaar & AJ Kurano) (2026) – from the Bikhra EP',
    uri: 'spotify:track:7dC9c3VOZJt14ibK6N9mtu',
    spotifyUrl: 'https://open.spotify.com/track/7dC9c3VOZJt14ibK6N9mtu',
    embedUrl: 'https://open.spotify.com/embed/track/7dC9c3VOZJt14ibK6N9mtu?utm_source=generator&theme=0'
  },
  {
    id: 'cozyness-remix',
    title: 'cozy(ness) (AJ Kurano Remix) (2025) – original by TheKrypt',
    uri: 'spotify:track:6jmBsuk8vzdJgRLJgH1sn5',
    spotifyUrl: 'https://open.spotify.com/track/6jmBsuk8vzdJgRLJgH1sn5',
    embedUrl: 'https://open.spotify.com/embed/track/6jmBsuk8vzdJgRLJgH1sn5?utm_source=generator&theme=0'
  },
  {
    id: 'cozyness-orig',
    title: 'cozy(ness) (TheKrypt feat. AJ Kurano & Nishchay Joshi) (2025)',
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