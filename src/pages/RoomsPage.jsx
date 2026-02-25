import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/client';

const RoomsPage = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadRooms = async () => {
      try {
        const { data } = await api.get('/rooms');
        setRooms(data.rooms);
      } catch {
        toast.error('Failed to load rooms');
      } finally {
        setLoading(false);
      }
    };
    loadRooms();
  }, []);

  const joinRoom = async (roomId) => {
    try {
      await api.post(`/rooms/${roomId}/join`);
      toast.success('Joined room');
      navigate(`/rooms/${roomId}`);
    } catch {
      toast.error('Unable to join room');
    }
  };

  if (loading) return <div className="text-slate-300">Loading rooms...</div>;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {rooms.map((room) => (
        <div key={room._id} className="card p-5">
          <h3 className="text-xl font-semibold text-white">{room.roomName}</h3>
          <p className="mt-1 text-slate-300">{room.roomType}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-400">
            <span>{room.participants.length} participants</span>
            <span>{room.isActive ? 'Active' : 'Idle'}</span>
          </div>
          <button onClick={() => joinRoom(room._id)} className="mt-4 w-full rounded-lg bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400 sm:w-auto">
            Join Room
          </button>
        </div>
      ))}
    </div>
  );
};

export default RoomsPage;
