// Small shop app with one shared in-memory "database"
const http=require('http');let items=[];
const page=`<!doctype html><title>Shop</title><h1>Shop</h1><input id=n aria-label="Item name"><button id=a>Add item</button><button id=s>Save <b>draft</b></button><ul id=l></ul><script>
async function load(){const r=await fetch('/api/items');l.innerHTML=(await r.json()).map(i=>'<li>'+i+'</li>').join('')}
a.onclick=async()=>{await fetch('/api/items',{method:'POST',body:n.value});setTimeout(load,300)};load()</script>`;
http.createServer((q,r)=>{if(q.url==='/api/items'){if(q.method==='POST'){let b='';q.on('data',c=>b+=c).on('end',()=>{items.push(b);r.end('ok')});return}
if(q.method==='DELETE'){items=[];return r.end('ok')}r.setHeader('content-type','application/json');return r.end(JSON.stringify(items))}
r.setHeader('content-type','text/html');r.end(page)}).listen(4599,()=>console.log('up'));
