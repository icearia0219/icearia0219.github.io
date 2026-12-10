(() => {
  "use strict";

  const tracks = [
    ["2700286665", "wanna go"],
    ["2659449974", "lonelyxmas"],
    ["1381723556", "Call your name <Gv>"],
    ["3451003254", "宝船"],
    ["2749425343", "空空"],
    ["3394662619", "Shh!"],
  ];
  const volumeKey = "yuyan-portfolio-music-volume";
  const defaultVolume = .65;

  const dock = document.createElement("div");
  dock.className = "music-dock glass-nav";
  dock.setAttribute("role", "group");
  dock.setAttribute("aria-label", "音乐播放器");
  dock.innerHTML = `
    <button class="music-dock-toggle music-dock-button" type="button" aria-label="播放" title="播放">
      <span class="music-dock-play-icon" aria-hidden="true"></span>
    </button>
    <button class="music-dock-next music-dock-button" type="button" aria-label="下一首" title="下一首">
      <span class="music-dock-next-icon" aria-hidden="true"></span>
    </button>
    <div class="music-dock-volume">
      <button class="music-dock-volume-toggle music-dock-button" type="button" aria-label="调节音量" aria-expanded="false" aria-controls="music-volume-slider" title="调节音量">
        <span class="music-dock-volume-icon" aria-hidden="true"></span>
      </button>
      <div class="music-dock-volume-slider" id="music-volume-slider" aria-hidden="true" inert>
        <input type="range" min="0" max="1" step=".01" value=".65" aria-label="音量" title="音量">
      </div>
    </div>
    <audio preload="none" hidden></audio>
    <p class="sr-only" role="status"></p>
    <p class="music-dock-error" role="status" hidden></p>
  `;
  document.body.append(dock);

  const audio = dock.querySelector("audio");
  const toggle = dock.querySelector(".music-dock-toggle");
  const next = dock.querySelector(".music-dock-next");
  const volume = dock.querySelector("input");
  const volumeGroup = dock.querySelector(".music-dock-volume");
  const volumeToggle = dock.querySelector(".music-dock-volume-toggle");
  const volumeSlider = dock.querySelector(".music-dock-volume-slider");
  const status = dock.querySelector(".sr-only");
  const errorMessage = dock.querySelector(".music-dock-error");
  let trackIndex = 0;
  let playbackRequest = 0;
  let wantsPlayback = false;
  let starting = false;
  let volumeTimer;
  let volumeBeforeDrag = null;

  let initialVolume = defaultVolume;
  try {
    const saved = localStorage.getItem(volumeKey);
    if (saved !== null && Number.isFinite(Number(saved))) initialVolume = Number(saved);
  } catch {}
  volume.value = String(initialVolume);
  audio.volume = .5;
  if (audio.volume !== .5) {
    volume.disabled = true;
    volumeToggle.disabled = true;
    volumeToggle.title = "请使用设备音量键";
    volumeToggle.setAttribute("aria-label", "音量，请使用设备音量键");
  } else {
    audio.volume = volume.valueAsNumber;
  }
  volume.addEventListener("input", () => {
    audio.volume = volume.valueAsNumber;
    try { localStorage.setItem(volumeKey, volume.value); } catch {}
    if (volumeBeforeDrag === null) scheduleVolumeCollapse();
  });

  function setVolumeOpen(open, restoreFocus = false) {
    clearTimeout(volumeTimer);
    if (!open) volumeBeforeDrag = null;
    if (!open && volumeSlider.contains(document.activeElement)) {
      if (restoreFocus) volumeToggle.focus({ preventScroll: true });
      else volume.blur();
    }
    volumeToggle.setAttribute("aria-expanded", String(open));
    volumeSlider.inert = !open;
    volumeSlider.setAttribute("aria-hidden", String(!open));
    if (open) volume.focus({ preventScroll: true });
  }

  function scheduleVolumeCollapse() {
    clearTimeout(volumeTimer);
    volumeTimer = setTimeout(() => setVolumeOpen(false, true), 750);
  }

  volumeToggle.addEventListener("click", () => setVolumeOpen(volumeSlider.inert));
  volume.addEventListener("pointerdown", () => {
    clearTimeout(volumeTimer);
    volumeBeforeDrag = volume.value;
  });
  function finishVolumeDrag() {
    if (volumeBeforeDrag === null) return;
    const changed = volume.value !== volumeBeforeDrag;
    volumeBeforeDrag = null;
    if (changed) scheduleVolumeCollapse();
  }
  document.addEventListener("pointerup", finishVolumeDrag);
  document.addEventListener("pointercancel", finishVolumeDrag);
  document.addEventListener("pointerdown", event => {
    if (!volumeSlider.inert && !volumeGroup.contains(event.target)) setVolumeOpen(false);
  });
  volumeGroup.addEventListener("focusout", event => {
    if (event.relatedTarget && !volumeGroup.contains(event.relatedTarget)) setVolumeOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !volumeSlider.inert) setVolumeOpen(false, true);
  });

  function updatePlayback(active) {
    wantsPlayback = active;
    const label = active ? "暂停" : "播放";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    toggle.dataset.playing = String(active);
  }

  function showError(message) {
    updatePlayback(false);
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  }

  async function playFrom(first, restart = false) {
    const request = ++playbackRequest;
    starting = true;
    errorMessage.hidden = true;
    updatePlayback(true);

    for (let skipped = 0; skipped < tracks.length; skipped++) {
      trackIndex = (first + skipped) % tracks.length;
      const [id, title] = tracks[trackIndex];
      const source = "https://music.163.com/song/media/outer/url?id=" + id + ".mp3";
      if (audio.getAttribute("src") !== source || restart || audio.error) audio.src = source;
      try {
        await audio.play();
        if (request === playbackRequest) {
          starting = false;
          status.textContent = "正在播放 " + title;
        }
        return;
      } catch (error) {
        if (request !== playbackRequest) return;
        if (error.name === "NotAllowedError" || error.name === "AbortError") {
          starting = false;
          showError("点播放即可重新开始。");
          return;
        }
      }
    }

    starting = false;
    showError("暂时没有可播放的曲目。");
  }

  function playNext() {
    playFrom((trackIndex + 1) % tracks.length, true);
  }

  toggle.addEventListener("click", () => {
    if (wantsPlayback) {
      playbackRequest++;
      starting = false;
      audio.pause();
      updatePlayback(false);
    } else {
      playFrom(trackIndex);
    }
  });
  next.addEventListener("click", playNext);
  audio.addEventListener("ended", playNext);
  audio.addEventListener("playing", () => {
    if (!audio.paused) updatePlayback(true);
  });
  audio.addEventListener("pause", () => {
    if (!starting && audio.paused) updatePlayback(false);
  });
  audio.addEventListener("error", () => {
    if (!starting && wantsPlayback) showError("播放中断，可以切到下一首。");
  });
})();
