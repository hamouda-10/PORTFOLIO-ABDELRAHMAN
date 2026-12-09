const express = require('express');
const path = require('path');
const fs = require('fs');
const zlib = require('zlib');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

// Serve only needed Three.js ES modules under /vendor/three/ (lazy-loaded by My Services 3D hero)
const threeBuildDir = path.join(__dirname, 'node_modules', 'three', 'build');
const threeAddonsDir = path.join(__dirname, 'node_modules', 'three', 'examples', 'jsm');

function sendGzippedVendorJs(req, res, baseDir) {
  const rel = decodeURIComponent(req.path).replace(/^\/+/, '');
  const filePath = path.resolve(baseDir, rel);
  if (!filePath.startsWith(baseDir) || !filePath.endsWith('.js') || !fs.existsSync(filePath)) {
    return res.status(404).end();
  }
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (acceptEncoding.includes('gzip')) {
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    return fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
  }
  return fs.createReadStream(filePath).pipe(res);
}

app.use('/vendor/three/addons', (req, res) => sendGzippedVendorJs(req, res, threeAddonsDir));
app.use('/vendor/three', (req, res) => sendGzippedVendorJs(req, res, threeBuildDir));

// Prevent serving server/config/security-audit files as static assets
app.use((req, res, next) => {
  const blocked = [
    '/server.js',
    '/package.json',
    '/package-lock.json',
    '/metadata.json',
    '/firestore.rules',
    '/firebase-blueprint.json',
    '/security_spec.md',
    '/eslint.config.mjs'
  ];
  if (blocked.includes(req.path) || req.path.startsWith('/node_modules')) {
    return res.status(404).end();
  }
  next();
});

// Lightweight native gzip compression for text assets (HTML, CSS, JS, SVG)
const compressibleExt = new Set(['.html', '.css', '.js', '.svg', '.json']);
app.use((req, res, next) => {
  const acceptEncoding = req.headers['accept-encoding'] || '';
  if (!acceptEncoding.includes('gzip')) return next();

  const urlPath = req.path === '/' ? '/index.html' : req.path;
  const ext = path.extname(urlPath).toLowerCase();
  if (!compressibleExt.has(ext)) return next();

  const relPath = decodeURIComponent(urlPath).replace(/^\/+/, '');
  const candidates = [
    path.join(__dirname, 'public', relPath),
    path.join(__dirname, relPath)
  ];
  const filePath = candidates.find(p => p.startsWith(__dirname) && fs.existsSync(p) && fs.statSync(p).isFile());
  if (!filePath) return next();

  const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.json': 'application/json; charset=utf-8'
  };

  res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
  res.setHeader('Content-Encoding', 'gzip');
  res.setHeader('Vary', 'Accept-Encoding');
  res.setHeader('Cache-Control', ext === '.svg' ? 'public, max-age=2592000, immutable' : 'no-cache');

  fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
});

const staticOptions = {
  etag: true,
  lastModified: true,
  maxAge: 0,
  setHeaders(res, filePath) {
    if (/\.(html|css|js)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'no-cache');
    } else if (/\.(jpg|jpeg|png|webp|ico|svg)$/i.test(filePath)) {
      res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
    }
  }
};

app.use(express.static(path.join(__dirname, 'public'), staticOptions));
app.use(express.static(__dirname, staticOptions));

app.get('*', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
