const fs = require('fs');
const code = fs.readFileSync('.output/public/assets/routes-C86YavUG.js', 'utf8');
const regex = /.{0,50}\.fetch\s*=[^;]{0,50}/g;
let match;
while ((match = regex.exec(code)) !== null) {
  const index = match.index;
  const context = code.substring(Math.max(0, index - 200), index + 100);
  console.log("-------------------");
  console.log(context);
}
