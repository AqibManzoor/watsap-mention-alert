console.log("WhatsApp Mention Notifier: Content script loaded and starting...");

chrome.storage.sync.get("mentionName", function (data) {
  console.log("WhatsApp Mention Notifier: Storage retrieved:", data);
  
  const YOUR_NAME = data.mentionName;
  if (!YOUR_NAME) {
    console.error("⚠️ WhatsApp Mention Notifier: Name not set! Please configure it in the extension settings.");
    console.error("⚠️ Go to Extensions > WhatsApp Mention Alert > Options to set your name");
    return;
  }

  console.log("✅ WhatsApp Mention Notifier: Successfully initialized!");
  console.log("✅ Monitoring for mentions of:", YOUR_NAME);

  const sound = new Audio(chrome.runtime.getURL("ringtone.mp3"));
  sound.volume = 0.7; // Set a reasonable volume
  sound.preload = 'auto'; // Preload the audio
  let recentMentions = new Map(); // Track recent mentions with timestamp to prevent immediate duplicates
  let stoppedMentions = new Set(); // Track manually stopped mentions to never alert again
  let isCurrentlyPlaying = false; // Track if sound is currently playing
  let lastAlertTime = 0; // Track last alert time to prevent spam
  const ALERT_COOLDOWN = 5000; // 5 seconds cooldown between alerts
  const MENTION_MEMORY_TIME = 30000; // Remember mentions for 30 seconds only
  let audioContext = null; // For better audio handling
  let currentMentionText = null; // Track the current mention being alerted
  
  // Load previously stopped mentions from storage
  chrome.storage.local.get("stoppedMentions", (data) => {
    if (data.stoppedMentions && Array.isArray(data.stoppedMentions)) {
      stoppedMentions = new Set(data.stoppedMentions);
      console.log("WhatsApp Mention Notifier: Loaded", stoppedMentions.size, "previously stopped mentions");
    }
  });
  
  // Initialize audio context after user interaction
  function initializeAudio() {
    try {
      if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      sound.load(); // Preload the audio
      console.log("WhatsApp Mention Notifier: Audio initialized");
    } catch (error) {
      console.warn("Audio context not supported:", error);
    }
  }
  
  // Enable audio after user interaction
  document.addEventListener('click', initializeAudio, { once: true });
  document.addEventListener('keydown', initializeAudio, { once: true });
  
  // Function to check for mentions in text
  function checkForMention(text) {
    const currentTime = Date.now();
    
    // Check if this mention was manually stopped before - if so, never alert again
    if (stoppedMentions.has(text)) {
      console.log("WhatsApp Mention Notifier: Mention was previously stopped, skipping:", text.substring(0, 50) + "...");
      return false;
    }
    
    // Check if we've seen this exact text very recently (within memory time)
    if (recentMentions.has(text)) {
      const lastSeenTime = recentMentions.get(text);
      if ((currentTime - lastSeenTime) < MENTION_MEMORY_TIME) {
        // Still within memory window, don't alert
        return false;
      } else {
        // Memory expired, remove from recent mentions
        recentMentions.delete(text);
      }
    }
    
    // Check cooldown period and current playing status
    if (!text || isCurrentlyPlaying || (currentTime - lastAlertTime) < ALERT_COOLDOWN) {
      return false;
    }
    
    // Clean up old entries from recentMentions Map periodically
    if (recentMentions.size > 50) {
      const now = Date.now();
      for (let [mentionText, timestamp] of recentMentions.entries()) {
        if ((now - timestamp) > MENTION_MEMORY_TIME) {
          recentMentions.delete(mentionText);
        }
      }
    }
    
    // Generate multiple name variations dynamically
    const baseNames = [
      YOUR_NAME,
      'Ch ' + YOUR_NAME,
      'CH ' + YOUR_NAME,
      'ch ' + YOUR_NAME
    ];
    
    const nameVariations = [];
    
    // Add all case variations for each base name
    baseNames.forEach(baseName => {
      nameVariations.push(baseName);
      nameVariations.push(baseName.toLowerCase());
      nameVariations.push(baseName.toUpperCase());
      nameVariations.push('@' + baseName);
      nameVariations.push('@' + baseName.toLowerCase());
      nameVariations.push('@' + baseName.toUpperCase());
    });
    
    // Remove duplicates
    const uniqueVariations = [...new Set(nameVariations)];
    
    const hasMention = uniqueVariations.some(name => 
      text.toLowerCase().includes(name.toLowerCase())
    );

    if (hasMention) {
      console.log("🎯 WhatsApp Mention Notifier: MENTION DETECTED!");
      console.log("📝 Message text:", text.substring(0, 100));
      console.log("⏰ Current time:", new Date().toLocaleTimeString());
      console.log("🔊 Is currently playing:", isCurrentlyPlaying);
      console.log("⏱️ Time since last alert:", (currentTime - lastAlertTime) + "ms");
      
      // Set playing flag and update last alert time
      isCurrentlyPlaying = true;
      lastAlertTime = currentTime;
      currentMentionText = text; // Store the current mention text
      
      // Safety timeout: Reset isCurrentlyPlaying after 2 minutes if not stopped manually
      // This prevents the flag from being stuck if something goes wrong
      setTimeout(() => {
        if (isCurrentlyPlaying) {
          console.warn("⚠️ Safety timeout: Resetting isCurrentlyPlaying flag after 2 minutes");
          isCurrentlyPlaying = false;
        }
      }, 120000); // 2 minutes
      
      // Stop any existing audio first
      sound.pause();
      sound.currentTime = 0;
      
      // Set up audio for looping
      sound.loop = true;
      
      // Remove previous event listeners to avoid conflicts
      sound.removeEventListener('ended', handleAudioEnd);
      sound.removeEventListener('pause', handleAudioPause);
      sound.removeEventListener('play', handleAudioPlay);
      
      // Add new event listeners
      function handleAudioPlay() {
        console.log("Audio play event triggered");
        isCurrentlyPlaying = true;
      }
      
      function handleAudioPause() {
        console.log("Audio pause event triggered");
        if (!sound.ended) {
          // Only reset if manually paused, not if ended naturally
          isCurrentlyPlaying = false;
        }
      }
      
      function handleAudioEnd() {
        console.log("Audio ended event triggered");
        isCurrentlyPlaying = false;
      }
      
      sound.addEventListener('play', handleAudioPlay);
      sound.addEventListener('pause', handleAudioPause);
      sound.addEventListener('ended', handleAudioEnd);
      
      // Try to play audio
      const playPromise = sound.play();
      
      if (playPromise !== undefined) {
        playPromise.then(() => {
          console.log("WhatsApp Mention Notifier: Audio started successfully and looping");
        }).catch(error => {
          console.warn("Audio play failed:", error);
          isCurrentlyPlaying = false;
        });
      } else {
        // Fallback for older browsers
        try {
          sound.play();
          console.log("WhatsApp Mention Notifier: Audio started (fallback method)");
        } catch (error) {
          console.warn("Audio play failed (fallback):", error);
          isCurrentlyPlaying = false;
        }
      }

      // Send message to background script for notification and popup
      try {
        console.log("📤 Sending notification request to background script...");
        chrome.runtime.sendMessage({
          type: "notify",
          message: text,
          showStopButton: true,
          forcePopup: true // Force popup creation
        }, function(response) {
          if (chrome.runtime.lastError) {
            console.error("❌ Message error:", chrome.runtime.lastError.message);
          } else {
            console.log("✅ Background message sent successfully, response:", response);
          }
        });
      } catch (e) {
        console.error("❌ SendMessage failed:", e.message);
      }

      // Add to recent mentions with current timestamp
      recentMentions.set(text, currentTime);

      return true;
    }
    return false;
  }
  
  // Function to stop audio
  function stopAudio() {
    if (sound) {
      sound.pause();
      sound.currentTime = 0;
      sound.loop = false;
      
      // Add current mention to stopped mentions list to never alert again
      if (currentMentionText) {
        stoppedMentions.add(currentMentionText);
        console.log("WhatsApp Mention Notifier: Audio stopped - this mention will not alert again");
        
        // Save stopped mentions to storage
        chrome.storage.local.set({ 
          stoppedMentions: [...stoppedMentions] 
        }, () => {
          if (chrome.runtime.lastError) {
            console.warn("Could not save stopped mentions:", chrome.runtime.lastError);
          } else {
            console.log("Stopped mentions saved to storage");
          }
        });
        
        // Clean up stopped mentions if too many (keep last 100)
        if (stoppedMentions.size > 100) {
          const stoppedArray = [...stoppedMentions];
          stoppedMentions = new Set(stoppedArray.slice(-50));
          // Update storage with cleaned list
          chrome.storage.local.set({ stoppedMentions: [...stoppedMentions] });
        }
        
        currentMentionText = null; // Clear current mention
      }
      
      isCurrentlyPlaying = false; // Reset playing flag
      console.log("WhatsApp Mention Notifier: Audio stopped");
    }
  }
  
  // Create a simple audio test function
  function testAudio() {
    console.log("Testing audio playback...");
    const testSound = new Audio(chrome.runtime.getURL("ringtone.mp3"));
    testSound.volume = 0.1;
    testSound.play().then(() => {
      console.log("Audio test successful");
      testSound.pause();
    }).catch(error => {
      console.warn("Audio test failed:", error);
    });
  }
  
  // Add global debug function accessible from console
  window.debugWhatsAppMentionNotifier = function() {
    console.log("=== WhatsApp Mention Notifier Debug Info ===");
    console.log("Your Name:", YOUR_NAME);
    console.log("Is Currently Playing:", isCurrentlyPlaying);
    console.log("Last Alert Time:", new Date(lastAlertTime).toLocaleTimeString());
    console.log("Recent Mentions Count:", recentMentions.size);
    console.log("Stopped Mentions Count:", stoppedMentions.size);
    console.log("Check Count:", checkCount);
    console.log("Is Checking:", isChecking);
    
    // Test selectors
    const chatItems = document.querySelectorAll('#pane-side [role="row"]');
    console.log("Chat items found:", chatItems.length);
    
    if (chatItems.length > 0) {
      console.log("First chat preview:", chatItems[0].innerText.substring(0, 100));
    }
    
    console.log("=== End Debug Info ===");
    console.log("To test audio: window.testMentionAudio()");
    return "Debug info printed above";
  };
  
  window.testMentionAudio = function() {
    testAudio();
    return "Audio test triggered";
  };
  
  console.log("💡 Debug commands available:");
  console.log("  - window.debugWhatsAppMentionNotifier() - Show debug info");
  console.log("  - window.testMentionAudio() - Test audio playback");
  
  // Listen for stop audio message from background/popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "stopAudio") {
      stopAudio();
      sendResponse({success: true});
    } else if (request.type === "testAudio") {
      testAudio();
      sendResponse({success: true});
    } else if (request.type === "clearStoppedMentions") {
      // Clear stopped mentions from memory
      stoppedMentions.clear();
      console.log("WhatsApp Mention Notifier: Stopped mentions history cleared");
      sendResponse({success: true});
    }
  });
  
  let isChecking = false; // Prevent overlapping checks
  let checkCount = 0; // Count how many times we've checked
  
  console.log("🔄 WhatsApp Mention Notifier: Starting monitoring interval (checking every 2 seconds)...");
  
  setInterval(() => {
    checkCount++;
    
    // Log every 15th check to show it's working (every 30 seconds)
    if (checkCount % 15 === 0) {
      console.log(`🔄 WhatsApp Mention Notifier: Check #${checkCount} - Still monitoring...`);
      console.log(`   📊 Status: isPlaying=${isCurrentlyPlaying}, recentMentions=${recentMentions.size}, stoppedMentions=${stoppedMentions.size}`);
    }
    
    // Skip if already checking
    if (isChecking) {
      if (checkCount % 30 === 0) {
        console.log("⏸️ Skipping check - already checking (this shouldn't happen often)");
      }
      return;
    }
    
    // Don't skip if playing - we want to catch new mentions even while audio is playing
    // The checkForMention function will handle the cooldown logic
    
    isChecking = true;
    
    try {
      // Updated selectors for WhatsApp's new DOM structure
      const chatItems = document.querySelectorAll('#pane-side [role="row"]') ||
                       document.querySelectorAll('#pane-side .x10l6tqk.xh8yej3.x1g42fcv') ||
                       document.querySelectorAll('#pane-side [role="listitem"]') || 
                       document.querySelectorAll('[data-testid="chat-list"] > div') ||
                       document.querySelectorAll('div[data-testid="chat"]');
      
      if (chatItems.length === 0) {
        if (checkCount % 20 === 0) {
          console.warn("⚠️ WhatsApp Mention Notifier: No chat items found with primary selectors");
        }
        // Alternative approach - look for chat previews directly using the new WhatsApp structure
        const alternativeChats = document.querySelectorAll('#pane-side ._ak8k span[dir="ltr"]') ||
                               document.querySelectorAll('#pane-side .x78zum5.x1cy8zhl span') ||
                               document.querySelectorAll('#pane-side ._ak8k span') ||
                               document.querySelectorAll('#pane-side .x1iyjqo2.x6ikm8r.x10wlt62.x1n2onr6');
        
        if (alternativeChats.length === 0) {
          if (checkCount % 20 === 0) {
            console.error("❌ WhatsApp Mention Notifier: No chat elements found with any selector!");
            console.error("❌ Make sure you're on WhatsApp Web (web.whatsapp.com)");
          }
          isChecking = false;
          return;
        }
        
        if (checkCount % 20 === 0) {
          console.log("✅ WhatsApp Mention Notifier: Found", alternativeChats.length, "chat elements (alternative selector)");
        }
        
        // Check alternative chat elements for mentions
        for (let i = 0; i < Math.min(alternativeChats.length, 10); i++) {
          const chatElement = alternativeChats[i];
          const preview = chatElement.innerText || chatElement.textContent || "";
          const titleText = chatElement.getAttribute('title') || '';
          const combinedText = preview + ' ' + titleText;
          
          if (combinedText && checkForMention(combinedText)) {
            break;
          }
        }
        isChecking = false;
        return;
      }
      
      if (checkCount % 20 === 0) {
        console.log("✅ WhatsApp Mention Notifier: Found", chatItems.length, "chat items (primary selector)");
      }
      
      const maxChatsToCheck = 2; // Increased from 5 to 10 for better coverage
      for (let i = 0; i < Math.min(chatItems.length, maxChatsToCheck); i++) {
        const chat = chatItems[i];
        const preview = chat.innerText || chat.textContent || "";
        
        // Also check title attributes of spans within the chat
        const spanElements = chat.querySelectorAll('span[title]');
        let titleText = '';
        spanElements.forEach(span => {
          const title = span.getAttribute('title');
          if (title) {
            titleText += title + ' ';
          }
        });
        
        const combinedText = preview + ' ' + titleText;

        if (combinedText && checkForMention(combinedText)) {
          break; // Only notify once per interval
        }
      }
    } catch (error) {
      console.error("WhatsApp Mention Notifier error:", error);
    }
    
    // Additional fallback: Check for specific mention patterns in the visible text
    try {
      const messageElements = document.querySelectorAll('#pane-side span[dir="ltr"], #pane-side span[title]');
      for (let element of messageElements) {
        const text = element.innerText || element.textContent || "";
        const titleText = element.getAttribute('title') || '';
        const combinedText = text + ' ' + titleText;
        
        if (combinedText && combinedText.length > 3 && checkForMention(combinedText)) {
          break;
        }
      }
    } catch (fallbackError) {
      console.warn("WhatsApp Mention Notifier fallback error:", fallbackError);
    }
    
    isChecking = false;
  }, 2000); // Check every 2 seconds for faster detection
});

// (function () {
//     const RINGTONE_PATH = chrome.runtime.getURL("ringtone.mp3");

//     if (Notification.permission !== "granted") {
//         Notification.requestPermission();
//     }

//     chrome.storage.sync.get("mentionName", function (data) {
//         const YOUR_NAME = data.mentionName;

//         if (!YOUR_NAME) {
//             console.warn("WhatsApp Mention Notifier: Name not set. Please configure it in the extension settings.");
//             return;
//         }

//         const playSound = () => {
//             const audio = new Audio(RINGTONE_PATH);
//             audio.play();
//         };

//         const notifyUser = (text) => {
//             if (Notification.permission === "granted") {
//                 new Notification("You were mentioned in WhatsApp", {
//                     body: text,
//                     icon: "https://web.whatsapp.com/img/favicon/1x/favicon.png"
//                 });
//             }
//         };

//         let lastMessage = "";

//         setInterval(() => {
//             const messages = document.querySelectorAll("div.message-in span.selectable-text");
//             if (messages.length === 0) return;

//             const currentMessage = messages[messages.length - 1].textContent;

//             if (currentMessage !== lastMessage) {
//                 lastMessage = currentMessage;

//                 if (currentMessage.includes(YOUR_NAME)) {
//                     playSound();
//                     notifyUser(currentMessage);
//                 }
//             }
//         }, 3000);
//     });
// })();

