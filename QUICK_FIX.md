# 🚀 Quick Fix Guide - Extension Not Monitoring

## The Problem
Extension is not checking new messages in real-time and not ringing.

## The Solution - 3 Steps

### Step 1: Reload Extension (30 seconds)

1. Open new tab → Type: `chrome://extensions/`
2. Find **"WhatsApp Mention Notifier"**
3. Click the **🔄 Reload** button (circular arrow)
4. Make sure it says **"Enabled"** (toggle should be ON/blue)

✅ **Done!** Extension is now reloaded with latest fixes.

---

### Step 2: Configure Your Name (30 seconds)

1. Click the **extension icon** in Chrome toolbar (puzzle piece icon)
2. Or go to `chrome://extensions/` → Click **"Options"** under the extension
3. **Enter your name** (e.g., "Aqib")
4. Click **"Save Settings"**
5. Should see: "Settings saved successfully!"

✅ **Done!** Your name is configured.

---

### Step 3: Test on WhatsApp Web (1 minute)

1. **Open WhatsApp Web:** https://web.whatsapp.com/
2. **Open Console:** Press **F12** or Right-click → Inspect → Console tab
3. **Look for these messages:**

```
✅ WhatsApp Mention Notifier: Successfully initialized!
✅ Monitoring for mentions of: Aqib
🔄 WhatsApp Mention Notifier: Starting monitoring interval...
💡 Debug commands available:
  - window.debugWhatsAppMentionNotifier()
  - window.testMentionAudio()
```

4. **Test audio** - In console, type:
```javascript
window.testMentionAudio()
```
Press Enter. You should hear a brief sound.

5. **Check status** - In console, type:
```javascript
window.debugWhatsAppMentionNotifier()
```
Press Enter. Should show your name and monitoring info.

✅ **Done!** Extension is working and monitoring.

---

## What You Should See Every 30 Seconds

In the console, you'll see:
```
🔄 WhatsApp Mention Notifier: Check #10 - Still monitoring...
✅ WhatsApp Mention Notifier: Found 12 chat items (primary selector)
```

This means the extension is **actively monitoring** your chats.

---

## Test With Real Mention

1. Ask someone to send: **"@Aqib test"** (use your name)
2. Or create a group and tag yourself
3. **You should see:**
   - 🔊 Sound plays continuously (loops)
   - 🪟 Popup appears with "Stop Sound" button
   - 📝 Console shows: "🎯 MENTION DETECTED!"

4. Click **"Stop Sound"** button
5. Sound stops, popup closes

---

## If Still Not Working

### Check 1: Is Extension Loaded?
In console, type:
```javascript
typeof window.debugWhatsAppMentionNotifier
```
- ✅ If it says `"function"` → Extension is loaded
- ❌ If it says `"undefined"` → Extension not loaded, reload it

### Check 2: Is Name Set?
In console, type:
```javascript
chrome.storage.sync.get('mentionName', data => console.log(data))
```
- ✅ Should show: `{mentionName: "Aqib"}`
- ❌ If empty `{}` → Go set your name in options

### Check 3: Are Chat Items Found?
In console, type:
```javascript
document.querySelectorAll('#pane-side [role="row"]').length
```
- ✅ If shows a number > 0 → Chat items detected
- ❌ If shows 0 → WhatsApp Web might not be fully loaded, refresh page

### Check 4: Is Monitoring Running?
Wait 30 seconds and look at console.
- ✅ If you see "Check #10", "Check #20" messages → Monitoring is running
- ❌ If no messages appear → Extension might have errors

---

## Common Error Messages & Fixes

### ❌ "Name not set! Please configure it in the extension settings."
**Fix:** Go to extension options and set your name.

### ⚠️ "No chat items found with primary selectors"
**Fix:** WhatsApp Web layout changed. Extension will try alternative selectors automatically. Just wait or refresh the page.

### ❌ "No chat elements found with any selector!"
**Fix:** 
1. Make sure you're on `https://web.whatsapp.com/`
2. Make sure WhatsApp Web is fully loaded (you can see chats)
3. Refresh the page
4. Check if you have any chats in your list

### "Audio play failed"
**Fix:**
1. Click anywhere on the page first (browsers require user interaction)
2. Check if site is muted (speaker icon in Chrome tab)
3. Check browser volume
4. Try: `window.testMentionAudio()` in console

---

## Debug Panel (Optional)

For a visual testing interface:

1. Go to: `chrome://extensions/`
2. Find extension ID (looks like: `abcdefghijklmnop...`)
3. Open: `chrome-extension://[YOUR-ID]/debug.html`
4. Use buttons to test features

---

## Expected Behavior Summary

✅ **What Should Happen:**
1. Extension checks chats every 3 seconds
2. When your name appears → Sound plays + Popup shows
3. Click "Stop Sound" → Sound stops, that message won't alert again
4. New mentions will still alert
5. Same mention won't alert again for 30 seconds (prevents spam)

✅ **Name Variations Detected:**
- Aqib
- @Aqib
- Ch Aqib
- @Ch Aqib
- (All case variations: AQIB, aqib, etc.)

---

## Still Having Issues?

1. **Copy all console output** (Ctrl+A in console, Ctrl+C)
2. **Run this and copy output:**
   ```javascript
   window.debugWhatsAppMentionNotifier()
   ```
3. **Check for errors** in `chrome://extensions/` → Click "Errors" button if visible
4. **Note:**
   - Chrome version: `chrome://version`
   - Does audio test work?
   - Are chat items found?
   - Is monitoring running? (Check count increasing?)

---

## Key Files Created for You

📄 **TESTING.md** - Complete testing guide (detailed)
📄 **DEBUG_SUMMARY.md** - Summary of changes made
📄 **debug.html** - Visual debug panel
📄 **QUICK_FIX.md** - This file (simple guide)

---

## Bottom Line

After reloading the extension:
1. ✅ Console should show initialization messages
2. ✅ Every 30 seconds shows "Check #X - Still monitoring..."
3. ✅ `window.debugWhatsAppMentionNotifier()` should work
4. ✅ `window.testMentionAudio()` should play sound
5. ✅ Real mentions should trigger alerts

**If you see all of the above → Extension is working correctly! 🎉**

If not, check the specific error message and use the fixes above.
