import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../types';
import { chatAPI } from '../services/api';
import ChatMessage from '../components/ChatMessage';
import HistorySidebar from '../components/HistorySidebar';

function ChatPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameEnded, setGameEnded] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (content: string) => {
    if (!content.trim() || !roomId || loading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      content,
      isAI: false,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      const aiResponse = await chatAPI.sendMessage(Number(roomId), content);

      const aiMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        isAI: true,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMessage]);

      if (aiResponse.includes('游戏已结束')) {
        setGameEnded(true);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        content: '抱歉，发送消息失败，请稍后重试。',
        isAI: true,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleStartGame = async () => {
    if (gameStarted) return;
    setGameStarted(true);
    await sendMessage('开始');
  };

  const handleEndGame = async () => {
    if (gameEnded) return;
    await sendMessage('结束');
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      sendMessage(inputValue);
      if (!gameStarted) {
        setGameStarted(true);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <HistorySidebar />

      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b-4 border-gray-800 p-6">
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            AI 脑筋急转弯 - 房间 {roomId}
          </h1>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="text-center text-gray-500 mt-8">
              点击"开始游戏"按钮开始对话
            </div>
          ) : (
            messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-white border-t-4 border-gray-800 p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 mb-4">
              <button
                onClick={handleStartGame}
                disabled={gameStarted || loading}
                className={`px-6 py-2 border-2 border-gray-800 rounded-lg font-medium transition-colors ${
                  gameStarted || loading
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-800 hover:bg-gray-800 hover:text-white'
                }`}
              >
                开始游戏
              </button>
              <button
                onClick={handleEndGame}
                disabled={gameEnded || !gameStarted || loading}
                className={`px-6 py-2 border-2 border-gray-800 rounded-lg font-medium transition-colors ${
                  gameEnded || !gameStarted || loading
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white text-gray-800 hover:bg-gray-800 hover:text-white'
                }`}
              >
                结束游戏
              </button>
            </div>

            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="请输入内容"
                disabled={loading}
                className="flex-1 px-4 py-3 border-2 border-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 disabled:bg-gray-100"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || loading}
                className={`px-8 py-3 border-2 border-gray-800 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  !inputValue.trim() || loading
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                <Send className="w-5 h-5" />
                发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
