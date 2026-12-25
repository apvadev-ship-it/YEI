const fs = require('fs');
const code = fs.readFileSync('.output/public/assets/routes-C86YavUG.js', 'utf8');
const regex = /.{0,50}\.fetch\s*=[^;]{0,50}/g;
let match;
while ((match = regex.exec(code)) !== null) {
  console.log(match[0]);
}
