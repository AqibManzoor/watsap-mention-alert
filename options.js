document.addEventListener("DOMContentLoaded", function () {
  // Load saved name
  chrome.storage.sync.get("mentionName", (data) => {
    if (data.mentionName) {
      document.getElementById("name").value = data.mentionName;
    }
  });
  
  // Load and display stopped mentions count
  function updateHistoryStatus() {
    chrome.storage.local.get("stoppedMentions", (data) => {
      const count = data.stoppedMentions ? data.stoppedMentions.length : 0;
      const historyStatus = document.getElementById("historyStatus");
      if (historyStatus) {
        if (count > 0) {
          historyStatus.textContent = `Currently ${count} stopped mention${count > 1 ? 's' : ''} in history`;
        } else {
          historyStatus.textContent = "No stopped mentions in history";
        }
      }
    });
  }
  
  // Update status on load
  updateHistoryStatus();

  // Save name
  document.getElementById("save").addEventListener("click", function () {
    const name = document.getElementById("name").value.trim();
    if (name) {
      chrome.storage.sync.set({ mentionName: name }, () => {
        if (chrome.runtime.lastError) {
          document.getElementById("status").textContent = "Error saving name!";
          document.getElementById("status").style.color = "red";
        } else {
          document.getElementById("status").textContent = "Name saved successfully!";
          document.getElementById("status").style.color = "green";
          console.log("Mention name saved:", name);
        }
        setTimeout(() => {
          document.getElementById("status").textContent = "";
          document.getElementById("status").style.color = "";
        }, 3000);
      });
    } else {
      document.getElementById("status").textContent = "Please enter a valid name!";
      document.getElementById("status").style.color = "red";
      setTimeout(() => {
        document.getElementById("status").textContent = "";
        document.getElementById("status").style.color = "";
      }, 3000);
    }
  });
  
  // Test notification button
  if (document.getElementById("test")) {
    document.getElementById("test").addEventListener("click", function () {
      chrome.runtime.sendMessage({
        type: "notify",
        message: "This is a test notification for WhatsApp Mention Notifier",
        showStopButton: true
      });
    });
  }
  
  // Test audio button
  if (document.getElementById("testAudio")) {
    document.getElementById("testAudio").addEventListener("click", function () {
      chrome.tabs.query({url: "https://web.whatsapp.com/*"}, (tabs) => {
        if (tabs.length > 0) {
          chrome.tabs.sendMessage(tabs[0].id, {type: "testAudio"}, (response) => {
            if (chrome.runtime.lastError) {
              document.getElementById("status").textContent = "Error: Make sure WhatsApp Web is open";
              document.getElementById("status").style.color = "red";
            } else {
              document.getElementById("status").textContent = "Audio test sent to WhatsApp Web";
              document.getElementById("status").style.color = "blue";
            }
            setTimeout(() => {
              document.getElementById("status").textContent = "";
              document.getElementById("status").style.color = "";
            }, 3000);
          });
        } else {
          document.getElementById("status").textContent = "Please open WhatsApp Web first";
          document.getElementById("status").style.color = "orange";
        }
      });
    });
  }
  
  // Stop sound button
  if (document.getElementById("stopSound")) {
    document.getElementById("stopSound").addEventListener("click", function () {
      chrome.runtime.sendMessage({
        type: "stopAudio"
      }, (response) => {
        if (response && response.success) {
          document.getElementById("status").textContent = "Sound stopped!";
          document.getElementById("status").style.color = "green";
        } else {
          document.getElementById("status").textContent = "No sound to stop or error occurred";
          document.getElementById("status").style.color = "orange";
        }
        setTimeout(() => {
          document.getElementById("status").textContent = "";
          document.getElementById("status").style.color = "";
        }, 3000);
      });
    });
  }
  
  // Clear stopped mentions history button
  if (document.getElementById("clearHistory")) {
    document.getElementById("clearHistory").addEventListener("click", function () {
      if (confirm("Are you sure you want to clear all stopped mentions history? You will start getting alerts for all mentions again.")) {
        // Clear from storage
        chrome.storage.local.remove("stoppedMentions", () => {
          if (chrome.runtime.lastError) {
            document.getElementById("status").textContent = "Error clearing history!";
            document.getElementById("status").style.color = "red";
          } else {
            // Also notify content script to clear its memory
            chrome.tabs.query({url: "https://web.whatsapp.com/*"}, (tabs) => {
              tabs.forEach(tab => {
                chrome.tabs.sendMessage(tab.id, {type: "clearStoppedMentions"}, () => {
                  if (chrome.runtime.lastError) {
                    console.warn("Could not notify tab:", chrome.runtime.lastError);
                  }
                });
              });
            });
            
            document.getElementById("status").textContent = "Stopped mentions history cleared successfully!";
            document.getElementById("status").style.color = "green";
            
            // Update history status
            updateHistoryStatus();
          }
          setTimeout(() => {
            document.getElementById("status").textContent = "";
            document.getElementById("status").style.color = "";
          }, 3000);
        });
      }
    });
  }
});
