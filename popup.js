// Immediately show the window and focus it
if (window.focus) {
  window.focus();
}

// Don't auto-stop any audio - let user control it
console.log("Stop button popup opened");

document.addEventListener('DOMContentLoaded', function() {
  const stopBtn = document.getElementById('stopBtn');
  
  if (stopBtn) {
    stopBtn.addEventListener('click', function () {
      console.log("Stop button clicked");
      
      // Send stop message to background script
      chrome.runtime.sendMessage({ type: 'stopAudio' }, (response) => {
        if (response && response.success) {
          console.log("Audio stopped successfully");
          
          // Update button to show it worked
          stopBtn.textContent = "Sound Stopped!";
          stopBtn.style.background = "#28a745";
          
          // Close popup after a short delay
          setTimeout(() => {
            window.close();
          }, 1000);
        } else {
          console.warn("Failed to stop audio");
          stopBtn.textContent = "Error - Try Again";
          stopBtn.style.background = "#dc3545";
        }
      });
    });
  }
  
  // Auto-focus the stop button
  if (stopBtn) {
    stopBtn.focus();
  }
});
