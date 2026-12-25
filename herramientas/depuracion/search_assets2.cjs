const fs = require('fs');
const path = require('path');
function search(dir) {
  if (!fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      search(full);
    } else if (full.endsWith('.js') || full.endsWith('.mjs')) {
      const code = fs.readFileSync(full, 'utf8');
      const matches = code.match(/.{0,30}\.fetch\s*=[^;]+/g);
      if (matches) {
        console.log("MATCH in JS:", full);
        console.log(matches.join('\n'));
      }
    }
  }
}
search('.output/public/assets');
