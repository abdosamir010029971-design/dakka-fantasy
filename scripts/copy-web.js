
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'www');

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of ['index.html', '11.jpeg']) {
  const source = path.join(root, file);

  if (!fs.existsSync(source)) {
    throw new Error(`Required project file is missing: ${file}`);
  }

  fs.copyFileSync(source, path.join(output, file));
}

console.log('Dakka web files copied to www/');
