// Serves /a.html to /d.html, each loading one instrumented script
const http = require('http'), fs = require('fs');
http.createServer((q, r) => {
  const m = q.url.match(/^\/([a-d])\.(html|js)$/);
  if (!m) { r.statusCode = q.url === '/' ? 200 : 404; return r.end('ok'); }
  if (m[2] === 'js') { r.setHeader('content-type', 'text/javascript'); return r.end(fs.readFileSync(`coverage/instrumented/${m[1]}.js`)); }
  r.setHeader('content-type', 'text/html'); r.end(`<!doctype html><body><script src="/${m[1]}.js"></script></body>`);
}).listen(4600);
