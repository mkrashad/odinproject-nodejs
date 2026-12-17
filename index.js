const http = require('node:http');
const fs = require('node:fs');

const server = http.createServer();

server.on('request', (req, res) => {
  let filePath;

  if (req.url === '/') {
    filePath = './index.html';
  } else if (req.url === '/about') {
    filePath = './about.html';
  } else if (req.url === '/contact-me') {
    filePath = './contact-me.html';
  } else {
    filePath = './404.html';
  }

  const statusCode =
    req.url in
    {
      '/': true,
      '/about': true,
      '/contact-me': true,
    }
      ? 200
      : 404;

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Server error');ß
      return;
    }
    res.writeHead(statusCode, {
      'Content-Type': 'text/html',
    });
    res.end(data);
  });
});

server.listen(8000);
