# Changelog - WhatsApp Mention Alert Extension

## [v1.3] - 2025-10-19 - Smart Alert Management 🎯

### ✨ New Features
- **One-Time Alerts**: Messages you manually stop will NEVER alert you again
  - Once you click "Stop Alert Sound", that specific message is remembered
  - Future appearances of the same message won't trigger alerts
  - Prevents annoying repeated alerts for the same conversation

- **Persistent Memory**: Stopped mentions are saved across browser sessions
  - Uses chrome.storage.local for persistence
  - Survives browser restarts and crashes
  - Automatically manages storage (keeps last 100 stopped mentions)

- **History Management**: Full control over stopped mentions
  - "Clear Stopped Mentions History" button in settings
  - View count of currently stopped mentions
  - Confirmation dialog before clearing
  - Real-time status updates

### 🔧 Improvements
- Better console logging for debugging
- Clearer user feedback in options page
- Improved documentation
- Added history status display

### 📝 Technical Details
- New `stoppedMentions` Set to track manually stopped messages
- `currentMentionText` variable to track active alert
- Storage cleanup mechanism (max 100 entries)
- Message passing between content script and options page

---

## [v1.2] - Previous Updates

### Enhanced Detection
- Multiple name variation support
  - Base name (Aqib)
  - With prefix (Ch Aqib)
  - With @ symbol (@Aqib, @Ch Aqib)
  - All case variations (uppercase, lowercase)

- Improved WhatsApp Web compatibility
  - Multiple fallback selectors
  - Title attribute checking
  - Better DOM structure handling

### Audio Improvements
- Looping audio until manually stopped
- Better browser autoplay compatibility
- Audio context support
- User interaction detection

### Popup Management
- Prevents multiple popups
- Auto-close old popup before creating new
- Fallback to tab if popup fails
- Better focus management

---

## [v1.1] - Audio System Overhaul

### Features
- Continuous looping ringtone
- Manual stop button popup
- 5-second cooldown between alerts
- Better error handling

### Bug Fixes
- Fixed audio stopping automatically
- Fixed multiple popup issue
- Improved audio playback reliability

---

## [v1.0] - Initial Release

### Core Features
- Basic mention detection in WhatsApp Web
- Custom ringtone alerts
- Browser notifications
- Simple settings page

---

## Migration Notes

### Upgrading to v1.3

**What's New:**
- Your stopped alerts are now remembered forever (until you clear them)
- No more repeated alerts for messages you've already dismissed

**What to Know:**
- First time upgrade will have empty stopped mentions history
- Use "Clear Stopped Mentions History" if you want to reset everything
- Storage is limited to last 100 stopped mentions (auto-cleanup)

**Breaking Changes:**
- None! Fully backward compatible

---

## Usage Examples

### Example 1: First-Time Mention
```
1. Someone writes: "@Ch Aqib please check this"
2. ✅ Alert plays, popup appears
3. You click "Stop Alert Sound"
4. ✅ Alert stops, message is marked as "seen"
```

### Example 2: Same Message Again
```
1. Same message appears in chat preview: "@Ch Aqib please check this"
2. ❌ NO ALERT (you already stopped this one)
3. Console shows: "Mention was previously stopped, skipping..."
```

### Example 3: New Different Mention
```
1. Someone writes: "@Aqib can you help?"
2. ✅ Alert plays (different message)
3. Works normally
```

### Example 4: Clearing History
```
1. Open extension settings
2. See: "Currently 15 stopped mentions in history"
3. Click "Clear Stopped Mentions History"
4. Confirm
5. ✅ All previous stops reset
6. Now shows: "No stopped mentions in history"
7. You'll get alerts for all mentions again (including previously stopped ones)
```

---

## Technical Implementation

### Storage Schema

**Sync Storage** (chrome.storage.sync):
```json
{
  "mentionName": "Aqib"
}
```

**Local Storage** (chrome.storage.local):
```json
{
  "stoppedMentions": [
    "@Ch Aqib please check this message",
    "Hey Aqib, where are you?",
    "@aqib urgent task for you"
  ]
}
```

### Message Flow

```
WhatsApp Web Page (content.js)
    ↓ Detects mention
    ↓ Checks if in stoppedMentions Set
    ↓ If not stopped → Play audio + Show popup
    ↓ User clicks stop
    ↓ Add to stoppedMentions Set
    ↓ Save to chrome.storage.local
    ↓ Future checks skip this message
```

### Cleanup Strategy

- Keeps last 100 stopped mentions
- When exceeding 100, keeps most recent 50
- Automatic cleanup on each new stop
- Storage efficient (text-only)

---

## Performance Impact

- **Memory**: ~1-5KB for 100 stopped mentions
- **CPU**: Minimal - only checks Set membership
- **Storage**: ~0.01MB (negligible)
- **Network**: Zero (all local)

---

## Future Enhancements (Planned)

- [ ] Export/import stopped mentions
- [ ] Time-based expiration of stopped mentions
- [ ] Per-chat stopped mentions management
- [ ] Statistics dashboard
- [ ] Custom cooldown periods
- [ ] Multiple ringtone support
- [ ] Dark mode for popup

---

## Developer Notes

### Testing Stopped Mentions

1. Set your name in settings
2. Have someone mention you
3. Stop the alert
4. Have them send the EXACT same message again
5. Verify no alert plays
6. Check console for "previously stopped" message

### Debugging

```javascript
// Check stopped mentions in console (on WhatsApp Web)
chrome.storage.local.get("stoppedMentions", (data) => {
  console.log("Stopped mentions:", data.stoppedMentions);
});

// Clear stopped mentions via console
chrome.storage.local.remove("stoppedMentions", () => {
  console.log("Cleared!");
});
```

---

**Last Updated**: October 19, 2025