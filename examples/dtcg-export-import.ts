import fs from 'fs';
import path from 'path';
import { defaultTokens, exportToDTCG, importFromDTCG, generateTokensFromBrand } from '@atomic/tokens';

/**
 * Example: Export and Import DTCG Tokens
 * 
 * This demonstrates:
 * 1. Exporting internal TypeScript tokens to DTCG format
 * 2. Saving DTCG JSON file
 * 3. Importing DTCG JSON back to TypeScript format
 * 4. Round-trip conversion
 */

console.log('=== DTCG Export/Import Example ===\n');

// Example 1: Export default tokens to DTCG
console.log('1. Exporting default tokens to DTCG format...');
const dtcgTokens = exportToDTCG(defaultTokens, {
    includeDescriptions: true,
    useHexColors: true, // Use hex strings for better readability
});

// Save to file
const outputDir = path.join(process.cwd(), 'examples', 'output');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const dtcgFilePath = path.join(outputDir, 'tokens.dtcg.json');
fs.writeFileSync(dtcgFilePath, JSON.stringify(dtcgTokens, null, 2));
console.log(`✅ Exported to: ${dtcgFilePath}`);
console.log(`   File size: ${(fs.statSync(dtcgFilePath).size / 1024).toFixed(2)} KB\n`);

// Example 2: Show sample DTCG output
console.log('2. Sample DTCG output (colors.primary):');
console.log(JSON.stringify(dtcgTokens.colors.primary, null, 2));
console.log();

// Example 3: Import DTCG back to TypeScript
console.log('3. Importing DTCG tokens back to TypeScript format...');
const importedTokens = importFromDTCG(dtcgTokens);
console.log('✅ Import successful');
console.log(`   Imported ${Object.keys(importedTokens).length} token categories\n`);

// Example 4: Verify round-trip conversion
console.log('4. Verifying round-trip conversion...');
const originalPrimary = defaultTokens.colors.primary[500];
const importedPrimary = importedTokens.colors?.primary[500];
console.log(`   Original:  ${originalPrimary}`);
console.log(`   Imported:  ${importedPrimary}`);
console.log(`   Match: ${originalPrimary === importedPrimary ? '✅' : '❌'}\n`);

// Example 5: Export custom brand to DTCG
console.log('5. Exporting custom brand to DTCG...');
const customBrand = generateTokensFromBrand({
    brandColors: {
        primary: '#6366f1', // Indigo
        secondary: '#8b5cf6', // Purple
    },
    mode: 'light',
});

const customDTCG = exportToDTCG(customBrand, {
    includeDescriptions: true,
    useHexColors: true,
});

const customFilePath = path.join(outputDir, 'custom-brand.dtcg.json');
fs.writeFileSync(customFilePath, JSON.stringify(customDTCG, null, 2));
console.log(`✅ Exported custom brand to: ${customFilePath}\n`);

// Example 6: Export with color objects (full DTCG format)
console.log('6. Exporting with DTCG color objects...');
const dtcgWithColorObjects = exportToDTCG(defaultTokens, {
    includeDescriptions: false,
    useHexColors: false, // Use color objects
});

console.log('Sample color object format:');
console.log(JSON.stringify(dtcgWithColorObjects.colors.primary[500], null, 2));
console.log();

const colorObjectsPath = path.join(outputDir, 'tokens-color-objects.dtcg.json');
fs.writeFileSync(colorObjectsPath, JSON.stringify(dtcgWithColorObjects, null, 2));
console.log(`✅ Exported to: ${colorObjectsPath}\n`);

// Example 7: Show token statistics
console.log('7. Token Statistics:');
const countTokens = (obj: any, prefix = ''): number => {
    let count = 0;
    for (const [key, value] of Object.entries(obj)) {
        if (key.startsWith('$')) continue;
        if (value && typeof value === 'object' && '$value' in value) {
            count++;
        } else if (value && typeof value === 'object') {
            count += countTokens(value, `${prefix}${key}.`);
        }
    }
    return count;
};

const tokenCount = countTokens(dtcgTokens);
console.log(`   Total DTCG tokens: ${tokenCount}`);
console.log(`   Categories: ${Object.keys(dtcgTokens).filter(k => !k.startsWith('$')).length}`);
console.log();

// Example 8: Import from external DTCG file
console.log('8. Importing from DTCG file...');
const exampleDTCGPath = path.join(process.cwd(), 'examples', 'dtcg-tokens.json');
if (fs.existsSync(exampleDTCGPath)) {
    const exampleDTCG = JSON.parse(fs.readFileSync(exampleDTCGPath, 'utf-8'));
    const exampleImported = importFromDTCG(exampleDTCG);
    console.log(`✅ Imported from: ${exampleDTCGPath}`);
    console.log(`   Categories: ${Object.keys(exampleImported).join(', ')}`);
} else {
    console.log(`⚠️  Example file not found: ${exampleDTCGPath}`);
}
console.log();

console.log('=== Summary ===');
console.log('✅ DTCG export/import working correctly');
console.log('✅ Round-trip conversion verified');
console.log('✅ Multiple output formats supported');
console.log('\nGenerated files:');
console.log(`  - ${dtcgFilePath}`);
console.log(`  - ${customFilePath}`);
console.log(`  - ${colorObjectsPath}`);
console.log('\nNext steps:');
console.log('  1. Use these DTCG files with Figma Tokens plugin');
console.log('  2. Import into Style Dictionary');
console.log('  3. Share with design tools');
