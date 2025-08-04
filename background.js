

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ browsingTime: 0, togglePopupsState: "on", settings: { popupInterval: 1 } });
});

let browsingTime = 0;

function incrementBrowsingTime() {
  browsingTime++;
  chrome.storage.local.set({ browsingTime });

  chrome.storage.local.get(['togglePopupsState', 'settings'], (result) => {
    const togglePopupsState = result.togglePopupsState || "on";
    const popupInterval = result.settings?.popupInterval || 1;

    if (togglePopupsState === "on" && browsingTime % (popupInterval * 60) === 0) {
      showPopup();
    }
  });
}

chrome.storage.local.get(['browsingTime'], (result) => {
  browsingTime = result.browsingTime || 0;
});


function showPopup() {
  chrome.storage.local.get(['settings'], (result) => {
    const settings = result.settings || {
      quotes: true,
      postureReminders: true,
      waterReminders: true,
    };

    const contentOptions = [];
    if (settings.quotes) {
      contentOptions.push(
                "Victory is reserved for those who are willing to pay its price.",
        "Know yourself and you will win all battles.",
        "If you know the enemy and know yourself, you need not fear the result of a hundred battles.",
        "Opportunities multiply as they are seized.",
        "In the midst of chaos, there is also opportunity.",
        "The supreme art of war is to subdue the enemy without fighting.",
        "The wise warrior avoids the battle.",
        "Do not engage the enemy unless it is to your advantage.",
        "He will win who knows when to fight and when not to fight.",
        "The greatest victory is that which requires no battle.",
        "What the ancients called a clever fighter is one who not only wins but excels in winning with ease.",
        "To know your enemy, you must become your enemy.",
        "Plan for what is difficult while it is easy; do what is great while it is small.",
        "The quality of decision is like the well-timed swoop of a falcon which enables it to strike and destroy its victim.",
        "He who exercises no forethought but makes light of his opponents is sure to be captured by them.",
        "The opportunity of defeating the enemy is provided by the enemy himself.",
        "Ponder and deliberate before you make a move.",
        "A skilled commander seeks victory from the situation, and does not demand it of his subordinates.",
        "Move swift as the Wind and closely-formed as the Wood. Attack like the Fire and be still as the Mountain.",
        "Appear at points which the enemy must hasten to defend; march swiftly to places where you are not expected.",
        "The wise warrior is never overconfident.",
        "To secure ourselves against defeat lies in our own hands.",
        "Energy may be likened to the bending of a crossbow; decision, to the releasing of a trigger.",
        "Great results can be achieved with small forces.",
        "You have to believe in yourself.",
        "He will win who, prepared himself, waits to take the enemy unprepared.",
        "One may know how to conquer without being able to do it.",
        "All warfare is based on deception.",
        "Let your plans be dark and impenetrable as night, and when you move, fall like a thunderbolt.",
        "Wheels of justice grind slow but grind fine.",
        "By method and discipline are to be understood the marshaling of the army in its proper subdivisions, the graduations of rank among the officers, the maintenance of roads by which supplies may reach the army, and the control of military expenditure.",
        "To fight and conquer in all your battles is not supreme excellence; supreme excellence consists in breaking the enemy's resistance without fighting.",
        "Build your opponent a golden bridge to retreat across.",
        "He will win who has military capacity and is not interfered with by the sovereign.",
        "Regard your soldiers as your children, and they will follow you into the deepest valleys; look on them as your own beloved sons, and they will stand by you even unto death.",
        "If you are far from the enemy, make him believe you are near.",
        "Pretend inferiority and encourage his arrogance.",
        "Do not repeat the tactics which have gained you one victory, but let your methods be regulated by the infinite variety of circumstances.",
        "He who is prudent and lies in wait for an enemy who is not, will be victorious.",
        "All men can see these tactics whereby I conquer, but what none can see is the strategy out of which victory is evolved.",
        "Who wishes to fight must first count the cost.",
        "Rouse him, and learn the principle of his activity or inactivity.",
        "There is no instance of a nation benefiting from prolonged warfare.",
        "Supreme excellence consists in breaking the enemy's resistance without fighting.",
        "Be extremely subtle, even to the point of formlessness. Be extremely mysterious, even to the point of soundlessness. Thereby you can be the director of the opponent's fate.",
        "Treat your men as you would your own beloved sons. And they will follow you into the deepest valley."
      );
    }
    if (settings.postureReminders) {
      contentOptions.push(
        "A gentle reminder to sit up straight and align your back.",
        "Let's just roll our shoulders back and down, alright?",
        "Take a moment to adjust your posture and squint your eyes."
      );
    }
    if (settings.waterReminders) {
      contentOptions.push(
        "Drink a glass of water to stay hydrated.",
        "Hydration is key to focus and energy. Take a sip of water!",
        "Pause and drink some water to refresh yourself."
      );
    }


    if (contentOptions.length === 0) return;

    const messageText = contentOptions[Math.floor(Math.random() * contentOptions.length)];

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          func: (message) => {
            const existingPopup = document.getElementById('motivational-popup');
            if (existingPopup) return; 

            const popup = document.createElement('div');
            popup.id = 'motivational-popup';
            popup.style.position = "fixed";
            popup.style.top = "50%";
            popup.style.left = "50%";
            popup.style.transform = "translate(-50%, -50%)";
            popup.style.zIndex = "10000";
            popup.style.backgroundColor = "#333";
            popup.style.padding = "25px";
            popup.style.borderRadius = "8px";
            popup.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
            popup.style.color = "white";
            popup.style.width = "max-content";
            popup.style.textAlign = "center";
            popup.style.fontSize='20px';

            const popupText = document.createElement('p');
            popupText.textContent = message;
            popupText.style.margin = '0';

            const closeButton = document.createElement('button');
            closeButton.textContent = 'Close';
            closeButton.style.marginTop = '10px';
            closeButton.style.padding = '5px 10px';
            closeButton.style.border = 'none';
            closeButton.style.borderRadius = '5px';
            closeButton.style.background = "linear-gradient(45deg, #f7b42c, #fc575e, #9c0d53)";
            closeButton.style.color = 'white';
            closeButton.style.cursor = 'pointer';
            closeButton.style.fontWeight = 700;

            closeButton.addEventListener('click', () => {
              popup.remove();
            });

            popup.appendChild(popupText);
            popup.appendChild(closeButton);
            document.body.appendChild(popup);
          },
          args: [messageText],
        });
      }
    });
  });
}


setInterval(incrementBrowsingTime, 1000);
