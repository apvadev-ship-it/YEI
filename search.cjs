const fs = require('fs');
const path = require('path');
function search(dir) {
  for (const file of fs.readdirSync(dir)) {
    const full = path.join(dir, file);
    if (fs.statSync(full).isDirectory()) {
      search(full);
    } else if (full.endsWith('.js') || full.endsWith('.mjs') || full.endsWith('.cjs')) {
      const code = fs.readFileSync(full, 'utf8');
      if (code.match(/(window|self|globalThis|global|e)\.fetch\s*=/)) {
        console.log("MATCH:", full);
      }
    }
  }
}
search('node_modules');
