// WhatsApp Mention Notifier Debug Tool
// Run this in browser console on WhatsApp Web to debug audio issues

console.log("=== WhatsApp Mention Notifier Debug Tool ===");

// Test audio capabilities
function testAudioSupport() {
    console.log("1. Testing Audio Support:");
    
    // Check if Audio is supported
    const audio = new Audio();
    console.log("- Audio constructor available:", !!audio);
    
    // Check supported formats
    const formats = {
        'MP3': audio.canPlayType('audio/mpeg'),
        'WAV': audio.canPlayType('audio/wav'),
        'OGG': audio.canPlayType('audio/ogg')
    };
    console.log("- Supported formats:", formats);
    
    // Check AudioContext
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    console.log("- AudioContext available:", !!AudioContext);
    
    return audio;
}

// Test extension audio file
function testExtensionAudio() {
    console.log("\n2. Testing Extension Audio:");
    
    try {
        const extensionAudio = new Audio(chrome.runtime.getURL("ringtone.mp3"));
        extensionAudio.volume = 0.3; // Lower volume for testing
        
        console.log("- Extension audio created successfully");
        console.log("- Audio source:", extensionAudio.src);
        
        // Test play
        const playPromise = extensionAudio.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log("- Audio play successful");
                setTimeout(() => {
                    extensionAudio.pause();
                    console.log("- Audio stopped after test");
                }, 2000);
            }).catch(error => {
                console.error("- Audio play failed:", error);
            });
        }
        
        return extensionAudio;
    } catch (error) {
        console.error("- Extension audio creation failed:", error);
        return null;
    }
}

// Test user interaction requirement
function testUserInteraction() {
    console.log("\n3. Testing User Interaction:");
    
    let interactionDetected = false;
    
    function detectInteraction() {
        interactionDetected = true;
        console.log("- User interaction detected!");
        document.removeEventListener('click', detectInteraction);
        document.removeEventListener('keydown', detectInteraction);
    }
    
    document.addEventListener('click', detectInteraction);
    document.addEventListener('keydown', detectInteraction);
    
    setTimeout(() => {
        if (!interactionDetected) {
            console.log("- No user interaction detected in 5 seconds");
            console.log("- Try clicking anywhere or pressing a key");
        }
    }, 5000);
}

// Check current extension state
function checkExtensionState() {
    console.log("\n4. Checking Extension State:");
    
    // Check if extension is loaded
    if (typeof chrome !== 'undefined' && chrome.runtime) {
        console.log("- Chrome extension API available");
        console.log("- Extension ID:", chrome.runtime.id);
        
        // Try to get storage
        chrome.storage.sync.get("mentionName", (data) => {
            console.log("- Stored mention name:", data.mentionName || "Not set");
        });
        
        // Test messaging
        chrome.runtime.sendMessage({type: "ping"}, (response) => {
            if (chrome.runtime.lastError) {
                console.warn("- Extension messaging error:", chrome.runtime.lastError.message);
            } else {
                console.log("- Extension messaging working");
            }
        });
    } else {
        console.error("- Chrome extension API not available");
    }
}

// Test WhatsApp selectors
function testWhatsAppSelectors() {
    console.log("\n5. Testing WhatsApp Selectors:");
    
    const selectors = [
        '#pane-side [role="row"]',
        '#pane-side .x10l6tqk.xh8yej3.x1g42fcv',
        '#pane-side [role="listitem"]',
        '#pane-side ._ak8k span[dir="ltr"]',
        '#pane-side span[title]'
    ];
    
    selectors.forEach((selector, index) => {
        const elements = document.querySelectorAll(selector);
        console.log(`- Selector ${index + 1}: "${selector}" found ${elements.length} elements`);
    });
}

// Simulate mention detection
function simulateMention(testName = "Test") {
    console.log(`\n6. Simulating mention for "${testName}":`);
    
    if (typeof chrome !== 'undefined' && chrome.runtime) {
        chrome.runtime.sendMessage({
            type: "notify",
            message: `Test mention: ${testName} was mentioned`,
            showStopButton: true,
            forcePopup: true
        }, (response) => {
            if (chrome.runtime.lastError) {
                console.error("- Simulation failed:", chrome.runtime.lastError.message);
            } else {
                console.log("- Simulation sent successfully:", response);
            }
        });
    } else {
        console.error("- Cannot simulate - extension API not available");
    }
}

// Run all tests
function runAllTests() {
    testAudioSupport();
    testExtensionAudio();
    testUserInteraction();
    checkExtensionState();
    testWhatsAppSelectors();
    
    console.log("\n=== Debug Complete ===");
    console.log("To simulate a mention, run: simulateMention('YourName')");
}

// Start debugging
runAllTests();