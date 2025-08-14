chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "getTimestamp") {
      // This is a basic implementation. You'll need to adapt this for different podcast players.
      const audioElement = document.querySelector('audio, video');
      if (audioElement) {
        const currentTime = audioElement.currentTime;
        const minutes = Math.floor(currentTime / 60);
        const seconds = Math.floor(currentTime % 60);
        const timestamp = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        sendResponse({timestamp: timestamp});
      } else {
        sendResponse({timestamp: null});
      }
    }
  });