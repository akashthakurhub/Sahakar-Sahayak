const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`Sahakar Sahayak Prototype is Live!`);
  console.log(`Open in Browser: http://localhost:${PORT}`);
  console.log(`====================================================`);
});