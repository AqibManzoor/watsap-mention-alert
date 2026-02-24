# Testing Guide for WhatsApp Mention Alert Extension

## Step-by-Step Testing Instructions

### 1. **Install/Reload the Extension**

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked" and select the extension folder
4. OR if already installed, click the "Reload" button (circular arrow icon)

### 2. **Configure Your Name**

1. Click the extension icon in Chrome toolbar
2. OR right-click extension icon → "Options"
3. Enter your name (e.g., "Aqib")
4. Click "Save Settings"
5. You should see: "Settings saved successfully!"

### 3. **Open WhatsApp Web**

1. Go to https://web.whatsapp.com/
2. Scan QR code to log in if needed
3. **Open the Browser Console:**
   - Press `F12` OR
   - Right-click → "Inspect" → "Console" tab

### 4. **Verify Extension is Running**

In the console, you should see these messages:

```
WhatsApp Mention Notifier: Content script loaded and starting...
WhatsApp Mention Notifier: Storage retrieved: {mentionName: "Aqib"}
✅ WhatsApp Mention Notifier: Successfully initialized!
✅ Monitoring for mentions of: Aqib
🔄 WhatsApp Mention Notifier: Starting monitoring interval (checking every 3 seconds)...
WhatsApp Mention Notifier: Loaded X previously stopped mentions
💡 Debug commands available:
  - window.debugWhatsAppMentionNotifier() - Show debug info
  - window.testMentionAudio() - Test audio playback
```

**If you don't see these messages:**
- Extension might not be loaded properly → Reload extension
- You might not be on WhatsApp Web → Check URL
- Name might not be set → Check Options page

### 5. **Check Monitoring Status**

Every 10 checks (30 seconds), you should see:
```
🔄 WhatsApp Mention Notifier: Check #10 - Still monitoring...
✅ WhatsApp Mention Notifier: Found X chat items (primary selector)
```

**If you see:**
```
⚠️ WhatsApp Mention Notifier: No chat items found with primary selectors
```
This means the DOM selectors need updating. The extension will try alternative selectors.

### 6. **Test Audio**

In the console, type:
```javascript
window.testMentionAudio()
```

You should hear a brief sound. If not:
- Check browser sound settings
- Check if site is muted
- Try clicking on the page first (audio needs user interaction)

### 7. **Test Mention Detection**

**Option A: Use Debug Command**
In console, type:
```javascript
window.debugWhatsAppMentionNotifier()
```

This shows:
- Your configured name
- Current status
- Number of chat items found
- First chat preview text

**Option B: Trigger Real Mention**
1. Ask someone to mention you in WhatsApp
2. OR send yourself a message with your name: "@Aqib test"
3. Watch the console for:
```
🎯 WhatsApp Mention Notifier: MENTION DETECTED!
📝 Message text: ...
🔊 Is currently playing: false
```

### 8. **Expected Behavior When Mention is Detected**

1. **Console shows:**
   ```
   🎯 WhatsApp Mention Notifier: MENTION DETECTED!
   🔊 Audio started successfully and looping
   Background message sent successfully
   ```

2. **Sound plays:** Ringtone loops continuously

3. **Popup appears:** A popup window with "Stop Sound" button

4. **Notification shows:** System notification

### 9. **Test Stop Button**

1. When ringtone is playing, click "Stop Sound" button
2. Sound should stop immediately
3. Popup closes after 1 second
4. That specific message will never alert again

### 10. **Test One-Time Alert Feature**

1. Get a mention → Stop it
2. The same exact message should NOT trigger alert again
3. Check console: `Mention was previously stopped, skipping...`
4. New mentions with your name WILL still alert

### 11. **Troubleshooting**

#### Problem: Extension not loading
**Solution:**
- Check `chrome://extensions/` → Extension should be enabled
- Check for errors in extension
- Reload extension

#### Problem: No console messages
**Solution:**
- Refresh WhatsApp Web page
- Check if you're on `https://web.whatsapp.com/`
- Open extension options and verify name is set

#### Problem: "Name not set" error
**Solution:**
- Click extension icon → Enter your name → Save
- Refresh WhatsApp Web

#### Problem: No chat items found
**Solution:**
- Make sure WhatsApp Web is fully loaded
- Try scrolling chat list
- Check if you have any chats
- Run: `document.querySelectorAll('#pane-side [role="row"]').length` in console

#### Problem: Audio not playing
**Solution:**
- Run `window.testMentionAudio()` in console
- Check browser sound settings
- Click on page first (browsers require user interaction for audio)
- Check if site is muted in Chrome tab

#### Problem: Popup not showing
**Solution:**
- Check browser popup blocker settings
- Look for popup blocked icon in address bar
- Check console for "Could not create popup window" errors

#### Problem: Not detecting mentions
**Solution:**
1. Run `window.debugWhatsAppMentionNotifier()` in console
2. Check if monitoring is running (see check count)
3. Verify your name is set correctly
4. Check name variations being generated
5. Make sure the mention appears in chat list (left sidebar)

### 12. **Advanced Debugging**

#### Check if content script is injected:
```javascript
// In console, check if debug function exists
typeof window.debugWhatsAppMentionNotifier
// Should return "function"
```

#### Manually check for mentions:
```javascript
// Get all chat items
const chats = document.querySelectorAll('#pane-side [role="row"]');
console.log("Found", chats.length, "chats");

// Check first chat text
if (chats.length > 0) {
  console.log("First chat:", chats[0].innerText);
}
```

#### Test name variations:
```javascript
// See what name variations are being checked
const yourName = "Aqib"; // Replace with your name
const baseNames = [yourName, 'Ch ' + yourName, 'CH ' + yourName, 'ch ' + yourName];
const variations = [];
baseNames.forEach(name => {
  variations.push(name, name.toLowerCase(), name.toUpperCase());
  variations.push('@' + name, '@' + name.toLowerCase(), '@' + name.toUpperCase());
});
console.log("Name variations:", [...new Set(variations)]);
```

### 13. **Test Checklist**

- [ ] Extension loads without errors
- [ ] Name is configured in options
- [ ] Console shows initialization messages
- [ ] Monitoring interval is running (check #10, #20, etc.)
- [ ] Chat items are being found
- [ ] Test audio plays successfully
- [ ] Mention detection triggers alert
- [ ] Sound plays and loops
- [ ] Popup appears with stop button
- [ ] Stop button stops sound
- [ ] Stopped mention doesn't alert again
- [ ] New mentions still alert
- [ ] Name variations work (Aqib, @Aqib, Ch Aqib, etc.)

### 14. **Performance Check**

The extension should:
- Check every 3 seconds
- Not cause lag or slowdown
- Clean up old mentions automatically
- Handle multiple chats efficiently

### 15. **Getting Help**

If issues persist:

1. **Collect debug info:**
   - Run `window.debugWhatsAppMentionNotifier()`
   - Copy all console output
   - Note browser version: `chrome://version`

2. **Check extension errors:**
   - Go to `chrome://extensions/`
   - Look for red "Errors" button
   - Click to see error details

3. **Export settings:**
   - Open options page
   - Note your configured name
   - Check stopped mentions count

## Common Success Indicators

✅ **Working correctly if you see:**
- Regular "Check #X - Still monitoring..." messages
- "Found X chat items" messages
- Mention detection when your name appears
- Audio plays continuously
- Popup shows stop button
- Stopped mentions are remembered

❌ **Not working if you see:**
- No console messages at all
- "Name not set" errors
- "No chat items found" repeatedly
- "Audio play failed" errors
- No sound when mention detected
- Popup doesn't appear

## Quick Test Command

Run this in console for a complete test:
```javascript
console.log("=== QUICK TEST ===");
console.log("1. Extension loaded:", typeof window.debugWhatsAppMentionNotifier);
console.log("2. Chat items:", document.querySelectorAll('#pane-side [role="row"]').length);
window.testMentionAudio();
setTimeout(() => window.debugWhatsAppMentionNotifier(), 1000);
```
