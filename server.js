const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    // Route for HTML file
    if (req.url === '/' || req.url === '/index.html') {
      fs.readFile('./public/index.html', (err, data) => {
        if (err) {
          res.writeHead(500);
          return res.end('Error loading HTML');
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
      });
    }

    // Route for CSS
    else if (req.url === '/style.css') {
      fs.readFile('./public/style.css', (err, data) => {
        if (err) {
          res.writeHead(500);
          return res.end('Error loading CSS');
        }
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(data);
      });
    }

    // Invalid GET route
    else {
      res.writeHead(404);
      res.end('404 Not Found');
    }
  }

  // Route for POST /signup
  else if (req.method === 'POST' && req.url === '/signup') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      const user = JSON.parse(body);
      console.log('User submitted:', user);

      // Save to file (simple demo, not production-safe)
      fs.appendFile('members.txt', JSON.stringify(user) + '\n', (err) => {
        if (err) {
          res.writeHead(500);
          return res.end('Error saving data');
        }
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Signup successful!');
      });
    });
  }

  else {
    res.writeHead(405);
    res.end('Method Not Allowed');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
