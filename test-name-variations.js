// WhatsApp Mention Notifier - Name Variations Test
// Run this in browser console on WhatsApp Web to test name detection

function testNameVariations(baseName) {
    console.log("=== WhatsApp Mention Notifier - Name Variations Test ===");
    console.log("Base name:", baseName);
    console.log("");
    
    // Generate the same variations as the extension
    const baseNames = [
        baseName,
        'Ch ' + baseName,
        'CH ' + baseName,
        'ch ' + baseName
    ];
    
    const nameVariations = [];
    
    // Add all case variations for each base name
    baseNames.forEach(name => {
        nameVariations.push(name);
        nameVariations.push(name.toLowerCase());
        nameVariations.push(name.toUpperCase());
        nameVariations.push('@' + name);
        nameVariations.push('@' + name.toLowerCase());
        nameVariations.push('@' + name.toUpperCase());
    });
    
    // Remove duplicates
    const uniqueVariations = [...new Set(nameVariations)];
    
    console.log("All name variations that will trigger alerts:");
    uniqueVariations.forEach((variation, index) => {
        console.log(`${index + 1}. "${variation}"`);
    });
    
    console.log("");
    console.log("Example messages that would trigger alerts:");
    const examples = [
        `Hey ${baseName}, how are you?`,
        `@${baseName} please check this`,
        `Ch ${baseName} can you help?`,
        `@Ch ${baseName} where are you?`,
        `${baseName.toUpperCase()} PLEASE RESPOND`,
        `ch ${baseName.toLowerCase()} are you there?`
    ];
    
    examples.forEach((example, index) => {
        console.log(`${index + 1}. "${example}"`);
    });
    
    return uniqueVariations;
}

// Test with "Aqib" as example
testNameVariations("Aqib");

// To test with your own name, call:
// testNameVariations("YourName");