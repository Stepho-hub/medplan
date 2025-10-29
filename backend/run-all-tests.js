const fs = require('fs');
const path = require('path');

const testDir = path.join(__dirname, 'src', 'tests');
const jsTests = fs.readdirSync(testDir).filter(f => f.endsWith('-test.js'));

(async () => {
    for (const file of jsTests) {
        console.log(`\n======= Running ${file} =======\n`);
        try {
            await require(path.join(testDir, file));
        } catch (e) {
            console.error(`FAILED: ${file}`);
            console.error(e);
            process.exit(1);
        }
    }
    console.log('\nAll tests completed (success means no above errors).\n');
    process.exit(0);
})();
