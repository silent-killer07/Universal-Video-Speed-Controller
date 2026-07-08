(function() {
  let _lockedSpeed = null;
  try {
    const originalDescriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'playbackRate');
    
    Object.defineProperty(HTMLMediaElement.prototype, 'playbackRate', {
      get: function() {
        return originalDescriptor.get.call(this);
      },
      set: function(val) {
        // If we have a locked speed, force it instead of what the player wants
        if (_lockedSpeed !== null) {
          originalDescriptor.set.call(this, _lockedSpeed);
        } else {
          originalDescriptor.set.call(this, val);
        }
      }
    });
  } catch(e) {
    console.error("Universal Speed Controller: Could not override playbackRate", e);
  }

  window.addEventListener('message', (event) => {
    if (event.source !== window || !event.data.type) return;
    
    if (event.data.type === 'UNIVERSAL_SPEED_CONTROLLER_SET_SPEED') {
      _lockedSpeed = event.data.speed;
      document.querySelectorAll('video').forEach(video => {
        try {
          video.playbackRate = _lockedSpeed;
          video.preservesPitch = true;
        } catch(e) {}
      });
    }
  });
})();
