// Skapa en timer som körs varje timme
chrome.alarms.create("refreshPage", { periodInMinutes: 60 });

// När alarmet går av, uppdatera den aktiva fliken
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "refreshPage") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.reload(tabs[0].id);
        console.log("Sidan uppdaterades automatiskt!");
      }
    });
  }
});
