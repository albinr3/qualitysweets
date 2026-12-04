const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.join(__dirname, 'live_provider_6.html'), 'utf8');
const regex = /<script\s+id=["']([^"']+)["'][^>]*>/g;
let match;
while ((match = regex.exec(content)) !== null) {
  console.log('Script tag found:', match[0]);
}

