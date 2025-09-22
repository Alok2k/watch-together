// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const Room = require('./models/Room');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// connect to MongoDB
connectDB();

// simple health route
app.get('/api/health', (req, res) => res.json({ ok: true, time: Date.now() }));

// GET room by id
app.get('/api/rooms/:id', async (req, res) => {
  const Room = require('./models/Room');
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found' });
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// sample route to create room (quick test)
app.post('/api/rooms', async (req, res) => {
  const { name, videoUrl } = req.body;
  const newRoom = await Room.create({ name, videoUrl });
  res.status(201).json(newRoom);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
