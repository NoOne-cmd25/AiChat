import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { ChatRoom } from '../types';
import { chatAPI } from '../services/api';

function HistorySidebar() {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();
  const { roomId } = useParams();

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const roomList = await chatAPI.getRoomList();
      setRooms(roomList);
    } catch (error) {
      console.error('Failed to load rooms:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateNewChat = async () => {
    setCreating(true);
    try {
      const newRoom: ChatRoom = {
        id: Math.floor(Math.random() * 1000000),
        createdAt: Date.now()
      };
      setRooms(prev => [newRoom, ...prev]);
      navigate(`/chat/${newRoom.id}`);
    } catch (error) {
      console.error('Failed to create new chat:', error);
      alert('创建新对话失败，请检查服务器是否正常运行');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteRoom = async (e: React.MouseEvent, idToDelete: number) => {
    e.stopPropagation();
    if (confirm('确定要删除此对话吗？')) {
      try {
        await chatAPI.deleteRoom(idToDelete);
        await loadRooms();
        if (String(roomId) === String(idToDelete)) {
          navigate('/');
        }
      } catch (error) {
        console.error('Failed to delete room:', error);
      }
    }
  };

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    } else if (date.toDateString() === yesterday.toDateString()) {
      return '昨天';
    } else {
      return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="w-64 bg-white border-r-4 border-gray-800 flex flex-col h-screen">
      <div className="p-4 border-b-2 border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">历史对话</h2>
          <button
            onClick={handleCreateNewChat}
            disabled={creating}
            className="p-2 text-gray-800 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            title="开始新对话"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {loading ? (
          <div className="text-center text-gray-500 mt-4">加载中...</div>
        ) : rooms.length === 0 ? (
          <div className="text-center text-gray-500 mt-4">暂无对话记录</div>
        ) : (
          rooms.map((room) => (
            <div
              key={room.id}
              className={`mb-2 border-2 border-gray-800 rounded-lg overflow-hidden transition-colors ${
                roomId === String(room.id) ? 'bg-gray-800' : 'bg-white hover:bg-gray-50'
              }`}
            >
              <button
                onClick={() => navigate(`/chat/${room.id}`)}
                className={`w-full text-left px-4 py-3 transition-colors ${
                  roomId === String(room.id)
                    ? 'text-white'
                    : 'text-gray-800'
                }`}
              >
                <div className="font-medium text-sm">
                  {room.name || `对话 ${room.id}`}
                </div>
                {room.createdAt && (
                  <div className={`text-xs ${roomId === String(room.id) ? 'text-gray-200' : 'text-gray-500'} mt-1`}>
                    {formatDate(room.createdAt)}
                  </div>
                )}
              </button>
              <button
                onClick={(e) => handleDeleteRoom(e, room.id)}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2 text-xs transition-colors border-t border-gray-200 ${
                  roomId === String(room.id)
                    ? 'text-gray-200 hover:bg-gray-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Trash2 className="w-4 h-4" />
                删除
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default HistorySidebar;
