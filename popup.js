document.addEventListener('DOMContentLoaded', () => {
  const speedValue = document.getElementById('speedValue');
  const speedSlider = document.getElementById('speedSlider');
  const presetBtns = document.querySelectorAll('.preset-btn');
  
  // Update UI to match current speed
  function updateUI(speed) {
    speedValue.textContent = parseFloat(speed).toFixed(2);
    speedSlider.value = speed;
    
    presetBtns.forEach(btn => {
      if (parseFloat(btn.dataset.speed) === parseFloat(speed)) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Send speed to active tab and save it globally
  function setSpeed(speed) {
    updateUI(speed);
    chrome.storage.local.set({ globalSpeed: parseFloat(speed) });
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'setSpeed', speed: speed }, (response) => {
          // Ignore errors if content script isn't loaded (e.g. on new tab page)
          if (chrome.runtime.lastError) {
             console.log("Could not send message to tab. Is it a PW page?");
          }
        });
      }
    });
  }

  // Handle preset buttons
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      setSpeed(btn.dataset.speed);
    });
  });

  // Handle slider
  speedSlider.addEventListener('input', (e) => {
    setSpeed(e.target.value);
  });

  // Load initial state: try to get actual speed from active tab first
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    if (tabs[0]) {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'getSpeed' }, (response) => {
        if (!chrome.runtime.lastError && response && response.speed) {
          updateUI(response.speed);
        } else {
          // Fallback to global storage if we can't communicate with the tab
          chrome.storage.local.get(['globalSpeed'], (result) => {
            if (result.globalSpeed) {
              updateUI(result.globalSpeed);
            }
          });
        }
      });
    } else {
      // Fallback if no active tab
      chrome.storage.local.get(['globalSpeed'], (result) => {
        if (result.globalSpeed) {
          updateUI(result.globalSpeed);
        }
      });
    }
  });
});
