// Minimal read-only npm registry for the demo: serves one packument and one tarball on 127.0.0.1:4873.
const http = require('http'), fs = require('fs'), crypto = require('crypto');
const tgz = fs.readFileSync(process.argv[2]);
const shasum = crypto.createHash('sha1').update(tgz).digest('hex');
const integrity = 'sha512-' + crypto.createHash('sha512').update(tgz).digest('base64');
const name = '@socketsecurity/cli', version = '1.1.156';
const tarball = 'http://127.0.0.1:4873/' + name + '/-/cli-' + version + '.tgz';
const packument = { name, 'dist-tags': { latest: version }, versions: { [version]: {
  name, version, bin: { socket: 'bin/socket.js' }, dist: { tarball, shasum, integrity } } } };
http.createServer((req, res) => {
  console.log('REGISTRY served: ' + req.url);
  if (req.url.endsWith('.tgz')) { res.writeHead(200, {'content-type':'application/octet-stream'}); res.end(tgz); }
  else { res.writeHead(200, {'content-type':'application/json'}); res.end(JSON.stringify(packument)); }
}).listen(4873, '127.0.0.1', () => console.log('REGISTRY listening on 127.0.0.1:4873'));
