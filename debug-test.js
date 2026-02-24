// Debug script to test WhatsApp mention detection
// Paste this in the browser console on WhatsApp Web to test the selectors

console.log("=== WhatsApp Extension Debug Test ===");

// Test all the selectors we're using
const selectors = [
  '#pane-side [role="row"]',
  '#pane-side .x10l6tqk.xh8yej3.x1g42fcv',
  '#pane-side [role="listitem"]',
  '[data-testid="chat-list"] > div',
  'div[data-testid="chat"]',
  '#pane-side ._ak8k span[dir="ltr"]',
  '#pane-side .x78zum5.x1cy8zhl span',
  '#pane-side ._ak8k span',
  '#pane-side .x1iyjqo2.x6ikm8r.x10wlt62.x1n2onr6',
  '#pane-side span[dir="ltr"]'
];

selectors.forEach((selector, index) => {
  const elements = document.querySelectorAll(selector);
  console.log(`Selector ${index + 1}: "${selector}" - Found ${elements.length} elements`);
  
  if (elements.length > 0 && elements.length < 20) {
    // Show first few elements' text
    for (let i = 0; i < Math.min(3, elements.length); i++) {
      const text = elements[i].innerText || elements[i].textContent || "";
      if (text.trim()) {
        console.log(`  Element ${i + 1}: "${text.substring(0, 100)}..."`);
      }
    }
  }
});

// Test if we can find the specific mention text from your example
const mentionText = "@Ch Aqib";
const allTextElements = document.querySelectorAll('#pane-side *');
let foundMention = false;

for (let element of allTextElements) {
  const text = element.innerText || element.textContent || "";
  if (text.includes(mentionText)) {
    console.log(`Found mention "${mentionText}" in element:`, element);
    console.log(`Full text: "${text}"`);
    foundMention = true;
    break;
  }
}

if (!foundMention) {
  console.log(`Mention "${mentionText}" not found in current view`);
}

console.log("=== Debug Test Complete ===");