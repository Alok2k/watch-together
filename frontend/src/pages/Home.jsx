import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [roomName, setRoomName] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const navigate = useNavigate();

  const createRoom = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/rooms', {
        name: roomName,
        videoUrl,
      });
      navigate(`/room/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert('Error creating room');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Create a Room</h1>
      <input
        placeholder="Room Name"
        value={roomName}
        onChange={e => setRoomName(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: 300 }}
      />
      <input
        placeholder="YouTube Video URL"
        value={videoUrl}
        onChange={e => setVideoUrl(e.target.value)}
        style={{ display: 'block', marginBottom: 10, width: 300 }}
      />
      <button onClick={createRoom}>Create Room</button>
    </div>
  );
}
