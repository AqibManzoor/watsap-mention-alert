# WhatsApp Mention Alert - Chrome Extension

A powerful Chrome extension that alerts you when someone mentions you in WhatsApp Web with a custom ringtone and notifications.

## Features

### 🔔 Smart Mention Detection
- Detects multiple name variations automatically
- Case-insensitive matching (Aqib, aqib, AQIB)
- Supports prefix variations (Ch Aqib, CH AQIB, ch aqib)
- Supports @ mentions (@Aqib, @Ch Aqib, @ch aqib)
- Checks both visible text and HTML title attributes

### 🔊 Audio Alerts
- Plays custom looping ringtone when mentioned
- Manual stop control - click "Stop Alert Sound" button
- Automatic popup with stop button
- Volume control (default 70%)

### 🎯 Smart Alert Management (NEW!)
- **One-time alerts**: Once you stop an alert for a message, it will NEVER alert you again for that same message
- **Persistent memory**: Stopped mentions are saved even after browser restart
- **History management**: Clear stopped mentions history anytime to reset
- **Prevents spam**: 5-second cooldown between new alerts

### 🛠️ Control Options
- Configure your mention name in extension settings
- Test notifications and audio
- Stop current playing sound
- Clear stopped mentions history
- View count of stopped mentions

## Installation

1. Go to `chrome://extensions/` in Chrome
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select the extension folder
5. The extension icon will appear in your toolbar

## Setup

1. Click the extension icon
2. Enter your name (e.g., "Aqib")
3. Click "Save Settings"
4. Open WhatsApp Web (https://web.whatsapp.com/)
5. Click anywhere on the page to enable audio
6. You're ready!

## How It Works

### Mention Detection
The extension automatically detects these variations of your name:

If your name is **"Aqib"**, it will detect:
- Aqib, aqib, AQIB
- Ch Aqib, ch aqib, CH AQIB
- @Aqib, @aqib, @AQIB
- @Ch Aqib, @ch aqib, @CH AQIB

### Alert Behavior

1. **First mention**: 
   - Plays looping ringtone
   - Shows popup with stop button
   - Shows browser notification

2. **When you click "Stop Alert Sound"**:
   - Audio stops immediately
   - This specific message is marked as "seen"
   - You will NEVER get alerted for this exact message again
   - Other new mentions will still alert you normally

3. **Same message appears again**:
   - No alert (you already stopped it once)
   - Logged in console for debugging

### Cooldown System
- 5-second cooldown between different alerts
- Prevents spam from rapid mentions
- Each unique message can only alert once (unless you clear history)

## Settings & Options

### Extension Popup
- **Save Settings**: Save your mention name
- **Test Notification**: Test popup and audio
- **Test Audio Only**: Test just the audio
- **Stop Current Sound**: Stop any playing alert
- **Clear Stopped Mentions History**: Reset all stopped mentions

### History Status
The extension shows how many mentions you've stopped:
- "Currently X stopped mentions in history"
- "No stopped mentions in history"

## Storage

The extension uses two storage areas:

1. **Sync Storage** (chrome.storage.sync):
   - Your mention name
   - Syncs across Chrome browsers

2. **Local Storage** (chrome.storage.local):
   - Stopped mentions list
   - Keeps last 100 stopped mentions
   - Persists across browser restarts

## Debugging

### Console Logs
Open WhatsApp Web → Press F12 → Console tab

You'll see logs like:
```
WhatsApp Mention Notifier: Monitoring for mentions of: Aqib
WhatsApp Mention Notifier: Found 412 chat items
WhatsApp Mention Notifier: Mention detected: @Ch Aqib please check this
WhatsApp Mention Notifier: Audio started successfully and looping
WhatsApp Mention Notifier: Audio stopped - this mention will not alert again
WhatsApp Mention Notifier: Mention was previously stopped, skipping: @Ch Aqib please check this...
```

### Debug Tools
Run the `debug-audio.js` script in console for comprehensive testing:
- Audio support detection
- Extension audio testing
- User interaction testing
- Extension state checking
- WhatsApp selector testing
- Simulate mentions

## File Structure

```
whatsapp-mention-alert/
├── manifest.json           # Extension configuration
├── background.js          # Background service worker
├── content.js            # Main content script
├── popup.html            # Stop button popup
├── popup.js              # Popup logic
├── options.html          # Settings page
├── options.js            # Settings logic
├── ringtone.mp3         # Alert sound
├── debug-audio.js       # Debug tool
└── test-name-variations.js  # Name variations tester
```

## Permissions Used

- **storage**: Save settings and stopped mentions
- **notifications**: Show browser notifications
- **scripting**: Inject content script
- **host_permissions**: Access WhatsApp Web

## Browser Compatibility

- Chrome 88+
- Edge 88+
- Any Chromium-based browser

## Troubleshooting

### Audio not playing?
1. Click anywhere on WhatsApp Web to enable audio
2. Check browser volume settings
3. Run `debug-audio.js` in console
4. Use "Test Audio Only" button

### Popup not appearing?
1. Check if popup blocker is enabled
2. Allow popups for WhatsApp Web
3. Check browser console for errors

### Not detecting mentions?
1. Verify your name is saved correctly
2. Check console logs for detection messages
3. Make sure WhatsApp Web is fully loaded
4. Try different name variations

### Want to get alerts again for stopped messages?
1. Open extension settings
2. Click "Clear Stopped Mentions History"
3. Confirm the action
4. All previous stops are reset

## Privacy

- **No data collection**: Extension doesn't send any data anywhere
- **Local storage only**: All data stays on your computer
- **No tracking**: No analytics or tracking code
- **Open source**: Review the code yourself

## Version History

### v1.3 - Smart Alert Management
- Added one-time alert feature
- Stopped mentions are never alerted again
- Persistent storage of stopped mentions
- History management and clear function
- Status display for stopped mentions

### v1.2 - Enhanced Detection
- Multiple name variation support
- Improved WhatsApp selector compatibility
- Better error handling

### v1.1 - Audio Improvements
- Looping audio until manually stopped
- Better popup management
- Cooldown system

### v1.0 - Initial Release
- Basic mention detection
- Audio alerts
- Browser notifications

## Support

For issues or suggestions:
1. Check console logs for errors
2. Run debug tools
3. Review this README
4. Check browser permissions

## License

Free to use and modify for personal use.

---

**Made with ❤️ for better WhatsApp Web experience**