import express from 'express';

const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// GET endpoint: /mockserver/test
app.get('/mockserver/test', (req, res) => {
  res.json({
    message: 'GET endpoint working',
    timeStamp: new Date().toISOString(),
    method: 'GET',
    path: '/mockserver/test'
  });
});

// POST endpoint: /mockserver/dummy
app.post('/mockserver/dummy', (req, res) => {
  console.log(req.body);
  res.json({
    message: 'POST endpoint working',
    timeStamp: new Date().toISOString(),
    method: 'POST',
    path: '/mockserver/dummy',
    receivedData: req.body
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Mock server is running on http://localhost:${PORT}`);
  console.log(`Available endpoints:`);
  console.log(`  GET  http://localhost:${PORT}/mockserver/test`);
  console.log(`  POST http://localhost:${PORT}/mockserver/dummy`);
});
