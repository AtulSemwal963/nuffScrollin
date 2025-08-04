// Background script: Set default toggle state during installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ togglePopupsState: "on" }, () => {
    console.log("Default togglePopupsState set to 'on'");
  });
});

document.addEventListener('DOMContentLoaded', () => {
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  function displayBrowsingTime() {
    chrome.storage.local.get(['browsingTime'], (result) => {
      const browsingTime = result.browsingTime || 0;
      document.getElementById('browsingTime').textContent = formatTime(browsingTime);
    });
  }

  // Display browsing time on load
  displayBrowsingTime();

  // Update browsing time every second
  setInterval(displayBrowsingTime, 1000);

  function saveToggleState() {
    const toggleSwitch = document.getElementById("togglePopups");
    const toggleState = toggleSwitch.checked ? "on" : "off";

    chrome.storage.local.set({ togglePopupsState: toggleState }, () => {
      console.log("Toggle Popup state saved:", toggleState);
    });
  }

  function loadToggleState() {
    const toggleSwitch = document.getElementById("togglePopups");

    chrome.storage.local.get(["togglePopupsState"], (result) => {
      if (result.togglePopupsState === "on" || result.togglePopupsState === undefined) {
        // Default to "on" if not set
        toggleSwitch.checked = true;
      } else {
        toggleSwitch.checked = false;
      }
    });
  }

  // Event listener for the toggle switch
  document.getElementById("togglePopups").addEventListener("change", saveToggleState);

  // Load the toggle state on page load
  loadToggleState();
});
