const pads = document.querySelectorAll(".drum-pad");
const display = document.getElementById("display");

function formatClipName(padId) {
  return padId.replace(/-/g, " ");
}

function triggerPad(pad) {
  if (!pad) return;

  const audio = pad.querySelector("audio.clip");
  if (!audio) return;

  audio.currentTime = 0;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }

  display.innerText = formatClipName(pad.id);

  pad.classList.add("active");
  window.setTimeout(() => {
    pad.classList.remove("active");
  }, 140);
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    triggerPad(pad);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;

  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);
  if (audio && audio.classList.contains("clip")) {
    const pad = audio.closest(".drum-pad");
    triggerPad(pad);
  }
});