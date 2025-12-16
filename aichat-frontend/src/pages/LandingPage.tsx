import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  const handleStartGame = () => {
    const roomId = Math.floor(Math.random() * 1000000);
    navigate(`/chat/${roomId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-12">
          AI 脑筋急转弯
        </h1>
        <button
          onClick={handleStartGame}
          className="px-20 py-6 text-2xl font-medium text-gray-800 bg-white border-4 border-gray-800 rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          开始游戏
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
