const settings = {
    quotes: true,
    postureReminders: true,
    waterReminders: true,
    news: false,
    memes: false,
    fitnessPrompts: false,
    selfReflectionPrompts: false,
    popupInterval: 1,
  };
  
  // Function to save settings to local storage
  function saveSettings() {
    chrome.storage.local.set({ settings }, () => {
      console.log("Settings saved:", settings);
    });
  }
  
  // Function to load settings from local storage
  function loadSettings() {
    chrome.storage.local.get(["settings"], (result) => {
      if (result.settings) {
        Object.assign(settings, result.settings); // Merge saved settings into defaults
      }
      console.log("Loaded settings:", settings); // Debug log
      updateUI(); // Update UI based on the loaded settings
    });
  }
  
  // Function to update the UI
  function updateUI() {
    const toggleKeys = [
      "quotes",
      "postureReminders",
      "waterReminders",
      "news",
      "memes",
      "fitnessPrompts",
      "selfReflectionPrompts",
    ];
  
    toggleKeys.forEach((key) => {
      const toggleElement = document.getElementById(key);
      if (toggleElement) {
        toggleElement.checked = settings[key]; // Update toggle state
      }
    });
  
    // Update popup interval input
    const quantityInput = document.getElementById("quantity");
    if (quantityInput) {
      quantityInput.value = settings.popupInterval || 1;
    }
  }
  
  // Function to handle toggle switch changes
  function handleToggleChange(event) {
    const { id, checked } = event.target;
    settings[id] = checked; // Dynamically update settings
    saveSettings(); // Save the updated settings
  }
  
  // Function to handle popup interval changes
  function handlePopupIntervalChange(event) {
    const newValue = parseInt(event.target.value, 10) || 1; // Default to 1 if invalid
    settings.popupInterval = newValue;
    saveSettings(); // Save the updated interval
  }
  
  // Attach event listeners when the DOM is fully loaded
  document.addEventListener("DOMContentLoaded", () => {
    loadSettings(); // Load settings on page load
  
    // Add event listeners for toggle switches
    document.querySelectorAll(".toggle-input").forEach((toggle) => {
      toggle.addEventListener("change", handleToggleChange);
    });
  
    // Add event listener for popup interval input
    const quantityInput = document.getElementById("quantity");
    if (quantityInput) {
      quantityInput.addEventListener("input", handlePopupIntervalChange);
    }
  });
  