// Leser kapittelfilene slik nettsiden gjør, så verktøyene bruker nøyaktig samme innhold.
const fs = require('fs'), path = require('path'), mappe = path.join(__dirname, '../nettside');
const filer = ['felles.js', 'figurer.js', ...fs.readdirSync(mappe).filter(f => /^kap\d\.js$/.test(f)).sort()];
module.exports = new Function(filer.map(f => fs.readFileSync(path.join(mappe, f), 'utf8')).join('\n') + '\nreturn { KAPITLER, komma, fasit };')();
