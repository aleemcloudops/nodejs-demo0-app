// frontend/index.js

const express = require('express');
const fetch = require('node-fetch'); // Make sure this is installed

const app = express();
const PORT = 3000;

// Route to fetch from Flask API
app.get('/', async (req, res) => {
  try {
    const response = await fetch('http://backend:5000/api/message'); // Use Docker service name
    const data = await response.json();
    res.send(`<h1>${data.message}</h1>`);
  } catch (error) {
    console.error('Error fetching message from Flask:', error);
    res.status(500).send('Error fetching message from Flask');
  }
});

app.listen(PORT, () => {
  console.log(`Frontend listening on port ${PORT}`);
});
