// Small shop app with an in-memory "database". ?list=<name> picks a separate list.
const http = require('http');
const lists = {};
const page = `<!doctype html><title>Shop</title><h1>Shop</h1><input id=n aria-label="Item name"><button id=a>Add item</button><button id=s>Save <b>draft</b></button><ul id=l></ul><script>
const api='/api/items'+location.search;
async function load(){const r=await fetch(api);l.innerHTML=(await r.json()).map(i=>'<li>'+i+'</li>').join('')}
a.onclick=async()=>{await fetch(api,{method:'POST',body:n.value});setTimeout(load,300)};load()</script>`;
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  const k = u.searchParams.get('list') || 'main';
  lists[k] ??= [];
  if (u.pathname === '/api/items') {
    if (q.method === 'POST') { let b = ''; q.on('data', c => b += c).on('end', () => { lists[k].push(b); r.end('ok'); }); return; }
    if (q.method === 'DELETE') { lists[k] = []; return r.end('ok'); }
    r.setHeader('content-type', 'application/json');
    return r.end(JSON.stringify(lists[k]));
  }
  r.setHeader('content-type', 'text/html'); r.end(page);
}).listen(4599, () => console.log('up'));
