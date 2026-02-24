let currentAudio = null;
let currentPopupWindowId = null; // Track current popup to prevent multiple popups

// Initialize extension on startup
chrome.runtime.onStartup.addListener(() => {
  console.log("WhatsApp Mention Notifier: Extension started");
});

chrome.runtime.onInstalled.addListener(() => {
  console.log("WhatsApp Mention Notifier: Extension installed/updated");
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "notify") {
    console.log("Background: Received notification request");
    
    // Stop any current audio
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    
    // Create notification
    chrome.notifications.create({
      type: "basic",
      iconUrl: "https://web.whatsapp.com/img/favicon/1x/favicon.png",
      title: "You were mentioned in WhatsApp",
      message: request.message.length > 100 ? 
               request.message.substring(0, 100) + "..." : 
               request.message
    }, (notificationId) => {
      if (chrome.runtime.lastError) {
        console.error("Notification error:", chrome.runtime.lastError);
      } else {
        console.log("Notification created:", notificationId);
      }
    });
    
    // Always try to show popup when requested
    if (request.showStopButton || request.forcePopup) {
      console.log("Background: Creating popup window for stop button...");
      
      // Function to create popup
      const createPopup = () => {
        console.log("Background: Attempting to create popup window...");
        
        chrome.windows.create({
          url: chrome.runtime.getURL("popup.html"),
          type: "popup",
          width: 320,
          height: 180,
          focused: true,
          alwaysOnTop: true
        }, (window) => {
          if (chrome.runtime.lastError) {
            console.error("Background: Popup creation failed:", chrome.runtime.lastError.message);
            console.log("Background: Trying fallback - opening as tab...");
            
            // Fallback: try to open as a tab if popup fails
            chrome.tabs.create({
              url: chrome.runtime.getURL("popup.html"),
              active: true
            }, (tab) => {
              if (chrome.runtime.lastError) {
                console.error("Background: Tab fallback also failed:", chrome.runtime.lastError.message);
              } else {
                console.log("Background: Opened popup as tab instead, tab ID:", tab.id);
              }
            });
          } else if (window) {
            currentPopupWindowId = window.id;
            console.log("Background: ✅ Popup window created successfully with ID:", currentPopupWindowId);
          } else {
            console.error("Background: Popup creation returned undefined window");
          }
        });
      };
      
      // Close existing popup first, then create new one
      if (currentPopupWindowId) {
        console.log("Background: Closing existing popup ID:", currentPopupWindowId);
        chrome.windows.remove(currentPopupWindowId, () => {
          if (chrome.runtime.lastError) {
            console.warn("Background: Error closing existing popup:", chrome.runtime.lastError.message);
          }
          currentPopupWindowId = null;
          // Create popup after closing previous one
          setTimeout(createPopup, 200);
        });
      } else {
        // No existing popup, create immediately
        createPopup();
      }
    }
    
    // Send response to confirm message received
    sendResponse({success: true});
  }
  
  if (request.type === 'stopSound' || request.type === 'stopAudio') {
    // Close current popup window if it exists
    if (currentPopupWindowId) {
      chrome.windows.remove(currentPopupWindowId, () => {
        if (chrome.runtime.lastError) {
          console.warn("Error closing popup:", chrome.runtime.lastError);
        }
        currentPopupWindowId = null;
      });
    }
    
    // Send stop message to content script
    chrome.tabs.query({url: "https://web.whatsapp.com/*"}, (tabs) => {
      tabs.forEach(tab => {
        chrome.tabs.sendMessage(tab.id, {type: "stopAudio"}, (response) => {
          if (chrome.runtime.lastError) {
            console.warn("Could not send stop message to tab:", chrome.runtime.lastError);
          }
        });
      });
    });
    
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
    sendResponse({success: true});
  }
  
  return true; // Keep message channel open for async response
});

// Listen for window closed events to reset popup tracking
chrome.windows.onRemoved.addListener((windowId) => {
  if (windowId === currentPopupWindowId) {
    console.log("Popup window closed, resetting tracking");
    currentPopupWindowId = null;
  }
});
