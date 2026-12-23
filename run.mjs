// node run.mjs <label> <cypress args...>: starts the shop, times one run, prints one RESULT line
import {spawn} from 'child_process';
import fs from 'fs';
import os from 'os';
const [label, ...args] = process.argv.slice(2);
const srv = spawn(process.execPath, ['server.js']);
await new Promise(r => srv.stdout.once('data', r));
const cpu = () => os.cpus().reduce((a, c) => { const t = Object.values(c.times).reduce((x, y) => x + y); return [a[0] + t - c.times.idle, a[1] + t]; }, [0, 0]);
const used = () => { const m = fs.readFileSync('/proc/meminfo', 'utf8'); const v = k => +m.match(new RegExp(k + ':\\s+(\\d+)'))[1]; return (v('MemTotal') - v('MemAvailable')) / 2 ** 20; };
const base = used(); let peak = base; const iv = setInterval(() => peak = Math.max(peak, used()), 500);
const c0 = cpu(), t0 = Date.now();
const p = spawn('npx', ['cypress', 'run', '--browser', 'chrome', ...args], {env: {...process.env, NO_COLOR: '1'}});
let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
const code = await new Promise(r => p.on('close', r));
const secs = (Date.now() - t0) / 1000, c1 = cpu(); clearInterval(iv); srv.kill();
fs.mkdirSync('out', {recursive: true}); fs.writeFileSync(`out/${label}.txt`, out);
const sum = out.split('\n').filter(l => /specs? (passed|failed)|All specs/.test(l)).pop() || '';
console.log('RESULT ' + JSON.stringify({label, exit: code, seconds: +secs.toFixed(1), cpuBusyPct: Math.round(100 * (c1[0] - c0[0]) / (c1[1] - c0[1])), memStartGB: +base.toFixed(1), memPeakGB: +peak.toFixed(1), summary: sum.replace(/\s+/g, ' ').trim()}));
