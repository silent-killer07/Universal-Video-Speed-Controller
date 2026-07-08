// content.js - Runs in isolated world and all frames

// 1. Inject script into main world to intercept playbackRate setters
const script = document.createElement('script');
script.src = chrome.runtime.getURL('inject.js');
script.onload = function() {
    this.remove();
};
(document.head || document.documentElement).appendChild(script);

let currentSpeed = 1;

// Load saved speed from storage
chrome.storage.local.get(['globalSpeed'], (result) => {
  if (result.globalSpeed) {
    setSpeed(result.globalSpeed, false); // false to not save again unnecessarily
  }
});

function setSpeed(speed, save = true) {
  currentSpeed = parseFloat(speed);
  
  if (save) {
    chrome.storage.local.set({ globalSpeed: currentSpeed });
  }

  // Send to main world script
  window.postMessage({ type: 'UNIVERSAL_SPEED_CONTROLLER_SET_SPEED', speed: currentSpeed }, '*');

  // Bruteforce fallback: forcefully set speed on all videos in this frame
  document.querySelectorAll('video').forEach(video => {
    video.playbackRate = currentSpeed;
    video.preservesPitch = true;
  });
}

// Aggressive loop to ensure video speed doesn't reset and new videos get the speed
setInterval(() => {
  if (currentSpeed !== 1) {
    document.querySelectorAll('video').forEach(video => {
      if (video.playbackRate !== currentSpeed) {
        video.playbackRate = currentSpeed;
        video.preservesPitch = true;
      }
    });
  }
}, 1000);

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'setSpeed') {
    setSpeed(request.speed);
  } else if (request.action === 'getSpeed') {
    sendResponse({ speed: currentSpeed });
  }
});
