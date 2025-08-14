let currentTimestamp = null;

chrome.commands.onCommand.addListener((command) => {
  if (command === "capture_timestamp") {
    captureTimestamp();
  }
});

function captureTimestamp() {
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    const currentTab = tabs[0];
    chrome.tabs.sendMessage(currentTab.id, {action: "getTimestamp"}, (response) => {
      if (response && response.timestamp) {
        currentTimestamp = response.timestamp;
        chrome.storage.local.set({lastTimestamp: currentTimestamp});
      }
    });
  });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getLastTimestamp") {
    chrome.storage.local.get("lastTimestamp", (result) => {
      sendResponse({timestamp: result.lastTimestamp || null});
    });
    return true;
  }
});