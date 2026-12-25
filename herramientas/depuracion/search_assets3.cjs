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
      if (code.match(/(window|self|globalThis|global|e)\[['"]fetch['"]\]\s*=/)) {
        console.log("MATCH bracket:", full);
      }
    }
  }
}
search('.output/public/assets');
