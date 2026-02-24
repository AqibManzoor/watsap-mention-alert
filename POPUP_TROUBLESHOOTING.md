# 🔧 Popup Not Showing - Troubleshooting Guide

## Issue: Stop Sound Popup Not Appearing

### What Changed?
I've added extensive logging to help debug why the popup isn't showing.

## Testing Steps

### 1. Reload Extension
```
1. Go to chrome://extensions/
2. Find "WhatsApp Mention Notifier"
3. Click Reload button (🔄)
4. Make sure it's Enabled
```

### 2. Open WhatsApp Web Console
```
1. Go to https://web.whatsapp.com/
2. Press F12 (open console)
3. Look for initialization messages
```

### 3. Trigger a Mention
When a mention is detected, look for these console messages:

**In WhatsApp Web Console (content.js):**
```
🎯 WhatsApp Mention Notifier: MENTION DETECTED!
📝 Message text: ...
📤 Sending notification request to background script...
✅ Background message sent successfully, response: {success: true}
```

**In Background Console (background.js):**
To see background logs:
1. Go to chrome://extensions/
2. Find extension
3. Click "service worker" link (or "background page")
4. New console opens

You should see:
```
Background: Received notification request
Background: Creating popup window for stop button...
Background: Attempting to create popup window...
Background: ✅ Popup window created successfully with ID: 12345
```

### 4. Check for Popup Errors

**If you see:**
```
Background: Popup creation failed: Popup blocked
```
**Solution:** 
- Allow popups for the extension
- Check Chrome settings → Privacy → Popups
- Extension popups should be allowed by default

**If you see:**
```
Background: Trying fallback - opening as tab...
```
**This means:** Browser blocked popup window, opened as tab instead
**This is OK!** The stop button page will open as a tab.

## Common Popup Issues

### Issue 1: "Popup blocked" in background console
**Cause:** Chrome's popup blocker

**Solution:**
1. Go to chrome://settings/content/popups
2. Make sure "Sites can send pop-ups and use redirects" is ON
3. Or add exception for your extension

### Issue 2: Popup closes immediately
**Cause:** `currentPopupWindowId` tracking issue

**Solution:**
- Extension now has better tracking
- Reload extension to clear state

### Issue 3: Multiple popups appear
**Cause:** Old code didn't track existing popups

**Solution:**
- New code closes old popup before creating new
- Should only show one popup at a time

### Issue 4: No popup and no tab opens
**Cause:** Background script error

**Solution:**
1. Check background console for errors
2. Look for "Background: Received notification request"
3. If missing, content script isn't sending message
4. Check WhatsApp console for send errors

## Debugging Commands

### In WhatsApp Web Console:
```javascript
// Test if content script is loaded
typeof window.debugWhatsAppMentionNotifier
// Should return: "function"

// Check status
window.debugWhatsAppMentionNotifier()

// Test audio (doesn't test popup)
window.testMentionAudio()

// Force a notification (simulate mention)
chrome.runtime.sendMessage({
  type: "notify",
  message: "Test mention with @YourName",
  showStopButton: true,
  forcePopup: true
}, response => console.log("Response:", response))
```

### In Background Console:
```javascript
// Check current popup ID
currentPopupWindowId
// Should be: null (when no popup) or a number (when popup open)

// List all windows
chrome.windows.getAll({}, windows => {
  console.log("Open windows:", windows.length);
  windows.forEach(w => console.log(`  ID: ${w.id}, Type: ${w.type}`));
})
```

## What to Check

### ✅ Checklist:
- [ ] Extension reloaded after changes
- [ ] WhatsApp Web console shows initialization
- [ ] Background console accessible (click "service worker")
- [ ] Mention triggers detection logs
- [ ] "Sending notification request" appears in console
- [ ] Background receives "Received notification request"
- [ ] Background attempts to create popup
- [ ] Either popup appears OR tab opens as fallback

## Expected Behavior After Fixes

### When Mention Detected:

1. **WhatsApp Console Shows:**
   ```
   🎯 MENTION DETECTED!
   📤 Sending notification request...
   ✅ Background message sent successfully
   ```

2. **Background Console Shows:**
   ```
   Background: Received notification request
   Background: Creating popup window...
   Background: ✅ Popup window created with ID: 123
   ```

3. **User Sees:**
   - 🔔 System notification
   - 🔊 Sound plays (looping)
   - 🪟 Popup window appears with "Stop Sound" button
   - OR tab opens with stop button (if popup blocked)

4. **User Clicks Stop:**
   - Sound stops immediately
   - Popup/tab closes after 1 second
   - That message won't alert again

## New Features in This Update

### 1. Enhanced Logging
- Every action now logged with emojis
- Clear error messages
- Traces full flow from detection → popup

### 2. Faster Detection
- Changed from 3 seconds to **2 seconds** checking
- Monitors **10 chats** instead of 5
- Doesn't skip checks when audio playing

### 3. Safety Timeout
- If `isCurrentlyPlaying` stuck, resets after 2 minutes
- Prevents missing mentions due to stuck state

### 4. Better Popup Handling
- More detailed popup creation logs
- Proper fallback to tab if blocked
- Better tracking of existing popups

## Performance Impact

Checking every 2 seconds is still very efficient:
- Only looks at chat list (left sidebar)
- Stops at first mention found
- Skips checks if already checking
- Clean up happens automatically

## Real-time Detection Improvements

### Why Mentions Were Missed Before:

1. ❌ **Checked every 3 seconds** - Slower
2. ❌ **Skipped checks when audio playing** - Missed new mentions
3. ❌ **Only checked 5 chats** - Missed lower chats
4. ❌ **`isCurrentlyPlaying` could get stuck** - Stopped all checking

### What's Fixed Now:

1. ✅ **Checks every 2 seconds** - Faster
2. ✅ **Always checks (doesn't skip when playing)** - Catches all mentions
3. ✅ **Checks 10 chats** - Better coverage
4. ✅ **Safety timeout resets stuck flag** - Never stops monitoring

## Testing the Fixes

### Quick Test:
```javascript
// In WhatsApp Web console
console.log("Starting popup test...");

chrome.runtime.sendMessage({
  type: "notify",
  message: "Test popup @YourName",
  showStopButton: true,
  forcePopup: true
}, response => {
  console.log("Response received:", response);
  console.log("Check if popup appeared!");
});
```

Watch both consoles:
- WhatsApp console: Shows message sent
- Background console: Shows popup creation attempt

### Full Test:
1. Ask someone to mention you
2. Watch WhatsApp console for detection
3. Check background console for popup creation
4. Verify popup appears (or tab as fallback)
5. Click stop button
6. Verify sound stops

## If Popup Still Not Showing

### Last Resort Checks:

1. **Check Manifest Permissions:**
   ```json
   "permissions": ["storage", "notifications", "scripting"]
   ```
   Should be in manifest.json

2. **Check popup.html Exists:**
   - File should be in extension folder
   - Has stop button HTML

3. **Browser Popup Settings:**
   - Chrome might block extension popups
   - Check chrome://settings/content/popups

4. **Extension Error:**
   - Go to chrome://extensions/
   - Look for "Errors" button (red)
   - Click to see error details

5. **Service Worker Status:**
   - In chrome://extensions/
   - Extension should show "service worker" link
   - Should be "active" not "inactive"

## Manual Testing Script

Run this complete test:

```javascript
// Complete diagnostic test
(async function() {
  console.log("=== POPUP DIAGNOSTIC TEST ===");
  
  // 1. Check extension loaded
  console.log("1. Extension loaded:", typeof window.debugWhatsAppMentionNotifier !== 'undefined');
  
  // 2. Check background connection
  try {
    const response = await chrome.runtime.sendMessage({type: "testAudio"});
    console.log("2. Background connected:", !!response);
  } catch(e) {
    console.error("2. Background connection failed:", e);
  }
  
  // 3. Test popup creation
  console.log("3. Testing popup creation...");
  chrome.runtime.sendMessage({
    type: "notify",
    message: "Diagnostic test mention",
    showStopButton: true,
    forcePopup: true
  }, response => {
    console.log("3. Popup request response:", response);
    console.log("   Check background console for popup creation logs!");
    console.log("   Did a popup or tab appear?");
  });
  
  console.log("=== CHECK BACKGROUND CONSOLE NOW ===");
  console.log("Go to chrome://extensions/ → Click 'service worker' → Check logs");
})();
```

## Summary

**Main Changes:**
- ✅ Popup creation now heavily logged
- ✅ Faster checking (2 seconds vs 3 seconds)
- ✅ Never skips checks when audio playing
- ✅ Checks more chats (10 vs 5)
- ✅ Safety timeout prevents stuck state
- ✅ Better error messages

**To Test:**
1. Reload extension
2. Open both consoles (WhatsApp + Background)
3. Trigger mention
4. Watch logs in BOTH consoles
5. Verify popup appears

**If popup doesn't appear, the logs will tell you why!**
