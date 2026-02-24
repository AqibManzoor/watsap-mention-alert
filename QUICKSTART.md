# Quick Start Guide 🚀

## WhatsApp Mention Alert Extension v1.3

### 📦 Installation (30 seconds)

1. Open Chrome → Go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select this extension folder
5. Done! ✅

### ⚙️ Setup (1 minute)

1. **Click the extension icon** in your Chrome toolbar
2. **Enter your name** (e.g., "Aqib")
3. **Click "Save Settings"**
4. **Open WhatsApp Web**: https://web.whatsapp.com/
5. **Click anywhere on the page** (to enable audio)
6. You're ready! 🎉

### 🎯 How to Use

#### When Someone Mentions You:
```
Someone writes: "@Ch Aqib please check this"
    ↓
🔔 Ringtone plays (loops continuously)
    ↓
📱 Popup appears with "STOP ALERT SOUND" button
    ↓
🔕 Click button to stop
    ↓
✅ This message will NEVER alert you again!
```

#### Smart Behavior:
- **Same message again** → ❌ No alert (you already stopped it)
- **Different message** → ✅ New alert (different content)
- **After clearing history** → ✅ All alerts work again

### 🎛️ Available Buttons

| Button | What It Does |
|--------|-------------|
| **Save Settings** | Saves your mention name |
| **Test Notification** | Tests popup + audio + notification |
| **Test Audio Only** | Tests just the ringtone |
| **Stop Current Sound** | Stops any playing alert |
| **Clear Stopped Mentions History** | Resets all stopped mentions |

### 📊 Status Display

The extension shows you:
```
Currently 5 stopped mentions in history
```

This means you've stopped alerts for 5 different messages.

### 🔄 Reset Everything

Want to start fresh and get alerts for everything again?

1. Click extension icon
2. Click "Clear Stopped Mentions History"
3. Confirm
4. Done! All history cleared ✨

### 🎨 Name Variations Auto-Detected

If your name is **"Aqib"**, these ALL work:

✅ Aqib  
✅ aqib  
✅ AQIB  
✅ Ch Aqib  
✅ ch aqib  
✅ CH AQIB  
✅ @Aqib  
✅ @aqib  
✅ @AQIB  
✅ @Ch Aqib  
✅ @ch aqib  
✅ @CH AQIB  

**You only need to enter "Aqib" once!**

### 🐛 Troubleshooting

#### Audio not playing?
1. ✅ Click anywhere on WhatsApp Web page
2. ✅ Check browser volume
3. ✅ Click "Test Audio Only" button

#### Popup not showing?
1. ✅ Allow popups for WhatsApp Web
2. ✅ Check browser settings

#### Not detecting mentions?
1. ✅ Verify name is saved in settings
2. ✅ Press F12 → Console tab → Look for extension logs

#### Want alerts for stopped messages?
1. ✅ Click "Clear Stopped Mentions History"

### 💡 Pro Tips

1. **Test first**: Use "Test Notification" before relying on it
2. **Check console**: F12 → Console shows detailed logs
3. **Clear history**: Clear history weekly if you want to re-enable old mentions
4. **Multiple names**: Just enter your main name, variations are auto-detected

### 📝 Example Scenarios

#### Scenario 1: Team Meeting Mention
```
10:00 AM - Someone mentions: "@Ch Aqib join the meeting"
         → Alert plays, you join meeting
         → Click stop button
         
10:05 AM - Same message still in chat preview
         → No alert (already stopped)
         
10:30 AM - New mention: "@Aqib can you share screen"
         → New alert (different message)
```

#### Scenario 2: Group Chat
```
You're in "Team General" group
- Message 1: "@Aqib please review the PR"
  → Alert → Stop → Remembered
  
- Message 2: "@Aqib urgent bug fix needed"
  → Alert → Stop → Remembered
  
- Message 1 appears again
  → No alert (already stopped)
  
- Message 2 appears again  
  → No alert (already stopped)
```

### 🔍 Checking What's Stopped

Open extension settings to see:
```
Currently 12 stopped mentions in history
```

To see details (for developers):
1. Open WhatsApp Web
2. Press F12 → Console
3. Type: 
```javascript
chrome.storage.local.get("stoppedMentions", console.log)
```

### 🎓 Learning the Console

Press **F12** on WhatsApp Web to see real-time logs:

```
✅ Good logs:
WhatsApp Mention Notifier: Monitoring for mentions of: Aqib
WhatsApp Mention Notifier: Found 412 chat items
WhatsApp Mention Notifier: Mention detected: @Aqib test
WhatsApp Mention Notifier: Audio started successfully
WhatsApp Mention Notifier: Audio stopped - this mention will not alert again

🔄 Skip logs:
WhatsApp Mention Notifier: Mention was previously stopped, skipping: @Aqib test...
```

### 📞 Need Help?

1. Check README.md for detailed documentation
2. Check CHANGELOG.md for feature updates
3. Run debug-audio.js in console for diagnostics
4. Check browser console for error messages

---

**Ready to get started?** Follow the Installation steps above! 🎉