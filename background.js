// Skapa en timer som körs varje timme
chrome.alarms.create("refreshPage", { periodInMinutes: 60 });

// När alarmet triggas
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "refreshPage") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        // Ladda om sidan
        chrome.tabs.reload(tabs[0].id, () => {
          // Vänta lite innan vi kör fullscreen (så att sidan hinner laddas)
          setTimeout(() => {
            chrome.scripting.executeScript({
              target: { tabId: tabs[0].id },
              func: enterFullscreen
            });
          }, 3000); // 3 sekunders fördröjning
        });
      }
    });
  }
});

// Funktion som körs i sidan efter reload
function enterFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) el.requestFullscreen();
  else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen(); // Safari
  else if (el.msRequestFullscreen) el.msRequestFullscreen(); // IE11
}
