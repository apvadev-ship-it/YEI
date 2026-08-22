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
      const match = code.match(/[a-zA-Z0-9_$]{0,20}\.fetch\s*=/g);
      if (match) {
        for(const m of match) {
           if (!m.includes('this.fetch')) console.log("File:", full, "Match:", m);
        }
      }
    }
  }
}
search('.output/public/assets');
