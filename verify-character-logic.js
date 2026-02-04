const fs = require('fs');
const path = require('path');

// Load data
const constitutions = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'constitutions.json'), 'utf8'));
const characters = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'characters.json'), 'utf8'));

// Simulation parameters
const TEST_CASES = [
    { gender: 'female', age: 9, constitution: 'taeeum', expectedGroup: 'girl_under_13', expectedName: '방글핑' },
    { gender: 'male', age: 9, constitution: 'soyang', expectedGroup: 'boy_under_13', expectedName: '파이리' },
    { gender: 'female', age: 20, constitution: 'soeum', expectedGroup: 'female_over_13', expectedName: '신사임당' },
    { gender: 'male', age: 20, constitution: 'taeyang', expectedGroup: 'male_over_13', expectedName: '이제마' },
];

console.log("=== Character Logic Verification ===\n");

TEST_CASES.forEach(test => {
    const { gender, age, constitution, expectedGroup, expectedName } = test;
    console.log(`Test: Age ${age}, Gender ${gender}, Constitution ${constitution}`);

    // Logic from page.tsx simulation
    const isFemale = gender === 'female' || gender === '여성';
    const isUnder13 = age < 13;

    let groupKey = '';
    if (isUnder13) {
        groupKey = isFemale ? 'girl_under_13' : 'boy_under_13';
    } else {
        groupKey = isFemale ? 'female_over_13' : 'male_over_13';
    }

    console.log(`  > Determined Group: ${groupKey}`);

    if (groupKey !== expectedGroup) {
        console.error(`  [FAIL] Expected group ${expectedGroup} but got ${groupKey}`);
        return;
    }

    if (characters[groupKey] && characters[groupKey][constitution]) {
        const charData = characters[groupKey][constitution];
        console.log(`  > Character: ${charData.name}`);

        if (charData.name === expectedName) {
            console.log(`  [PASS] Correctly identified ${charData.name}\n`);
        } else {
            console.error(`  [FAIL] Expected name ${expectedName} but got ${charData.name}\n`);
        }
    } else {
        console.error(`  [FAIL] Character data not found for valid key.\n`);
    }
});
