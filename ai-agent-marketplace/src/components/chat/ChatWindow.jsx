import { useRef, useEffect } from 'react';
import MessageList from './MessageList';
import MessageComposer from './MessageComposer';

const ChatWindow = ({ messages, agent, onSendMessage, isTyping }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  return (
    <div className="h-full flex flex-col glass rounded-xl">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4">
        <MessageList 
          messages={messages} 
          agent={agent}
          isTyping={isTyping}
        />
        <div ref={messagesEndRef} />
      </div>

      {/* Message Composer */}
      <div className="border-t border-white/10 p-3 sm:p-4">
        <MessageComposer onSendMessage={onSendMessage} />
      </div>
    </div>
  );
};

export default ChatWindow;