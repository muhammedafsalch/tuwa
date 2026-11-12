const fs = require('fs');
const files = [
  'd:/codes/tuwa/src/i18n/dictionaries/en.json',
  'd:/codes/tuwa/src/i18n/dictionaries/ar.json',
  'd:/codes/tuwa/src/i18n/dictionaries/ml.json',
  'd:/codes/tuwa/src/app/sitemap.js',
  'd:/codes/tuwa/src/app/[locale]/services/page.js'
];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/"business-setup"/g, '"business-setup-agency-in-qatar"');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated ' + file);
});
