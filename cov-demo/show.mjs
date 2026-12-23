import fs from 'fs';
const c = JSON.parse(fs.readFileSync('.nyc_output/out.json', 'utf8'));
const hit = Object.entries(c).filter(([, f]) => Object.values(f.s).some(n => n > 0)).map(([p]) => p.split('/').pop()).sort();
console.log(`RESULT coverage ${process.argv[2]}: ${hit.length} of 4 files covered (${hit.join(', ')})`);
