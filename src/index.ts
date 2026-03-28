import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from Express! Server is running.');
});

app.listen(port, () => {
  console.log('Test 2 Succeeded');
});
