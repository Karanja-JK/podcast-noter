document.addEventListener('DOMContentLoaded', () => {
    const timestampElement = document.getElementById('currentTimestamp');
    const noteInput = document.getElementById('noteInput');
    const saveButton = document.getElementById('saveNote');
    const statusElement = document.getElementById('status');
    const notesList = document.getElementById('notesList');
    const SPOTIFY_CLIENT_ID = 'fe7a8bbb947c454eb7fb3fdc38fa7f03'; 
    const REDIRECT_URI = 'http://localhost:3000/callback'; 
    const SCOPES = 'user-read-playback-state user-modify-playback-state';
  
    // Get the last captured timestamp
    chrome.runtime.sendMessage({action: "getLastTimestamp"}, (response) => {
      if (response.timestamp) {
        timestampElement.textContent = response.timestamp;
      }
    });
  
    // Save note
    saveButton.addEventListener('click', () => {
      const timestamp = timestampElement.textContent;
      const note = noteInput.value.trim();
  
      if (note && timestamp !== "Not captured") {
        chrome.storage.local.get({notes: []}, (result) => {
          const notes = result.notes;
          notes.unshift({timestamp, note, date: new Date().toISOString()});
          chrome.storage.local.set({notes: notes}, () => {
            statusElement.textContent = "Note saved!";
            noteInput.value = "";
            updateRecentNotes();
          });
        });
      } else {
        statusElement.textContent = "Please capture a timestamp and enter a note.";
      }
    });
  
    function updateRecentNotes() {
      chrome.storage.local.get({notes: []}, (result) => {
        const notes = result.notes.slice(0, 5); // Get the 5 most recent notes
        notesList.innerHTML = "";
        notes.forEach((note) => {
          const li = document.createElement('li');
          li.textContent = `${note.timestamp}: ${note.note}`;
          notesList.appendChild(li);
        });
      });
    }

    // auth for spotify
    function authenticateSpotify() {
        const authUrl = `https://accounts.spotify.com/authorize?client_id=${SPOTIFY_CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&response_type=token`;
        window.open(authUrl, '_blank');
    }
    
    // Call this function when the user clicks a "Connect to Spotify" button
    document.getElementById('connectSpotify').addEventListener('click', authenticateSpotify);

    updateRecentNotes();
  });