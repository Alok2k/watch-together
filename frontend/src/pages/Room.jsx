import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Room() {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/rooms/${roomId}`);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
        setError('Room not found or server error.');
      }
    };
    fetchRoom();
  }, [roomId]);

  // Function to safely get YouTube embed URL
  const getEmbedUrl = (url) => {
    if (!url) return '';
    try {
      const match = url.match(
        /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
      );
      if (match) {
        return `https://www.youtube.com/embed/${match[1]}?rel=0&modestbranding=1`;
      }
      return url; // fallback to raw URL if regex fails
    } catch {
      return '';
    }
  };

  if (error) return <div style={{ padding: 20 }}>{error}</div>;
  if (!room) return <div style={{ padding: 20 }}>Loading room...</div>;

  const embedUrl = getEmbedUrl(room.videoUrl);

  return (
    <div style={{ padding: 20 }}>
      <h1>{room.name}</h1>

      {embedUrl ? (
        <iframe
          width="560"
          height="315"
          src={embedUrl}
          title="YouTube video player"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      ) : (
        <p>Video cannot be embedded. Please try another YouTube URL.</p>
      )}

      <p>Room ID: {room._id}</p>
    </div>
  );
}
