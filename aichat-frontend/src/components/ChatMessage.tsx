import { Bot, User } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../types';

interface ChatMessageProps {
  message: ChatMessageType;
}

function ChatMessage({ message }: ChatMessageProps) {
  return (
    <div className={`flex items-start gap-3 mb-4 ${message.isAI ? '' : 'flex-row-reverse'}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        message.isAI ? 'bg-gray-800' : 'bg-blue-500'
      }`}>
        {message.isAI ? (
          <Bot className="w-6 h-6 text-white" />
        ) : (
          <User className="w-6 h-6 text-white" />
        )}
      </div>
      <div className={`max-w-[70%] px-4 py-3 rounded-2xl ${
        message.isAI
          ? 'bg-white border-2 border-gray-800 text-gray-800'
          : 'bg-blue-500 text-white'
      }`}>
        <p className="text-base leading-relaxed">{message.content}</p>
      </div>
    </div>
  );
}

export default ChatMessage;
