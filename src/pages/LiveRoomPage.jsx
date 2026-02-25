import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { formatTimer } from '../utils/helpers';

const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const LiveRoomPage = () => {
  const { roomId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [timer, setTimer] = useState({ phase: 'focus', timeLeft: 1500, isRunning: false, cycleCount: 0 });
  const [participants, setParticipants] = useState({ count: 0, participants: [] });
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState('');

  const socketRef = useRef(null);
  const chatContainerRef = useRef(null);

  useEffect(() => {
    const loadRoom = async () => {
      try {
        const { data } = await api.get('/rooms');
        const found = data.rooms.find((r) => r._id === roomId);
        if (!found) {
          toast.error('Room not found');
          navigate('/rooms');
          return;
        }
        setRoom(found);
      } catch {
        toast.error('Failed to load room');
      }
    };
    loadRoom();
  }, [navigate, roomId]);

  useEffect(() => {
    if (!user || !roomId) return;

    const socket = io(socketUrl, { transports: ['websocket'] });
    socketRef.current = socket;

    socket.emit('room:join', { roomId, user });

    socket.on('timer:update', (payload) => {
      setTimer((prev) => ({ ...prev, ...payload }));
    });

    socket.on('timer:sessionCompleted', (payload) => {
      toast.success(`Focus session completed by ${payload.completedBy} participants`);
    });

    socket.on('room:participants', (payload) => {
      setParticipants(payload);
    });

    socket.on('room:notification', ({ message: note }) => {
      toast(note);
    });

    socket.on('chat:receive', (payload) => {
      setChat((prev) => [...prev, payload]);
    });

    return () => {
      socket.emit('room:leave', { roomId, userId: user._id, userName: user.name });
      socket.disconnect();
    };
  }, [roomId, user]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chat]);

  const leaveRoom = async () => {
    try {
      await api.post(`/rooms/${roomId}/leave`);
      socketRef.current?.emit('room:leave', { roomId, userId: user._id, userName: user.name });
      navigate('/rooms');
    } catch {
      toast.error('Could not leave room');
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    const text = message.trim();
    if (!text) return;

    socketRef.current?.emit('chat:send', {
      roomId,
      userName: user.name,
      message: text
    });
    setMessage('');
  };

  const timerPercent = useMemo(() => {
    const total = timer.phase === 'focus' ? 1500 : 300;
    return Math.max(0, Math.min(100, Math.round((timer.timeLeft / total) * 100)));
  }, [timer]);

  return (
    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <section className="space-y-4">
        <div className="card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white sm:text-2xl">{room?.roomName || 'Live Room'}</h2>
              <p className="text-sm text-slate-300 sm:text-base">{room?.roomType}</p>
            </div>
            <button onClick={leaveRoom} className="rounded-lg bg-rose-500/20 px-4 py-2 text-sm text-rose-300 hover:bg-rose-500/30 sm:text-base">Leave</button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm uppercase tracking-widest text-sky-300">{timer.phase} mode</p>
            <p className="mt-2 text-5xl font-bold text-white sm:text-6xl">{formatTimer(timer.timeLeft)}</p>
            <p className="mt-2 text-slate-300">Cycle #{timer.cycleCount}</p>
          </div>

          <div className="mt-4 h-2 rounded-full bg-slate-800">
            <div className="h-2 rounded-full bg-sky-500 transition-all" style={{ width: `${timerPercent}%` }} />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button onClick={() => socketRef.current?.emit('timer:start', { roomId })} className="rounded-lg bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Start</button>
            <button onClick={() => socketRef.current?.emit('timer:pause', { roomId })} className="rounded-lg bg-amber-500 px-4 py-2 font-semibold text-slate-950">Pause</button>
            <button onClick={() => socketRef.current?.emit('timer:reset', { roomId })} className="rounded-lg bg-slate-700 px-4 py-2 text-slate-100">Reset</button>
          </div>
        </div>
      </section>

      <aside className="space-y-4">
        <div className="card p-4">
          <h3 className="font-semibold text-white">Participants ({participants.count})</h3>
          <ul className="mt-3 space-y-1 text-sm text-slate-300">
            {participants.participants.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold text-white">Room Chat</h3>
          <div ref={chatContainerRef} className="mt-3 h-56 overflow-y-auto rounded-lg border border-slate-800 p-2 sm:h-64">
            {chat.map((entry, idx) => (
              <div key={`${entry.at}-${idx}`} className="mb-2 rounded bg-slate-800/60 p-2 text-sm">
                <p className="font-medium text-sky-300">{entry.userName}</p>
                <p className="text-slate-200">{entry.message}</p>
              </div>
            ))}
          </div>
          <form className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]" onSubmit={sendMessage}>
            <input
              className="flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
              placeholder="Type message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950">Send</button>
          </form>
        </div>
      </aside>
    </div>
  );
};

export default LiveRoomPage;
