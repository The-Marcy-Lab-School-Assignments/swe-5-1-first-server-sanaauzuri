const { timeStamp } = require('node:console');
const http = require('node:http');
//  Importing node:http module
// Creating a server and passing in a callback function with parameters req and res
const server = http.createServer((req, res) => {
  // All request handling goes here
  const timeStamp = new Date().toISOString()
  const { method, url } = req;
  console.log(method, url, timeStamp)
  const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');
  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to the API');
    return;
  }
  if (method === 'GET' && url === '/api/joke') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const responseBody = JSON.stringify({ setup: 'Why did the chicken cross the road', punchline: 'To get to the other side', });
    res.end(responseBody);
    return;
  }
  if (method === 'GET' && pathname === '/api/rollDie') {
    const quantity = parseInt(searchParams.get('quantity') || 1)
    console.log(pathname)
    console.log(searchParams)
    const rollDie = () => Math.floor(Math.random() * 6) + 1
    const rolls = Array.from({length: quantity}, rollDie)
    res.writeHead(200, 'application/json')
    res.end(JSON.stringify({rolls}))
    return;
  } 
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
  return;
});
// Starting the server to listen for requests
server.listen(8080, () => {
  console.log('Server listening on http://localhost:8080');
});
