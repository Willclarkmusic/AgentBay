import { Copy, RotateCcw } from 'lucide-react';

const MessageList = ({ messages, agent, isTyping }) => {
  const handleCopy = (content) => {
    navigator.clipboard.writeText(content);
    // You could add a toast notification here
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {messages.map((message) => {
        const isUser = message.role === 'user';
        
        return (
          <div
            key={message.id}
            className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex space-x-2 sm:space-x-3 max-w-[85%] sm:max-w-[80%] ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
              {/* Avatar */}
              {!isUser && (
                <img
                  src={agent.avatar}
                  alt={agent.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex-shrink-0"
                />
              )}

              {/* Message Content */}
              <div className="group">
                <div
                  className={`rounded-lg px-3 py-2 sm:px-4 sm:py-3 ${
                    isUser
                      ? 'bg-primary text-white'
                      : 'bg-surface/50 text-gray-200'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{message.content}</p>
                </div>

                {/* Message Actions */}
                <div className={`flex items-center space-x-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <span className="text-xs text-gray-500">
                    {formatTimestamp(message.timestamp)}
                  </span>
                  {!isUser && (
                    <>
                      <button
                        onClick={() => handleCopy(message.content)}
                        className="p-1 rounded hover:bg-surface/50 transition-colors"
                        title="Copy message"
                      >
                        <Copy className="w-3 h-3 text-gray-500" />
                      </button>
                      <button
                        className="p-1 rounded hover:bg-surface/50 transition-colors"
                        title="Regenerate"
                      >
                        <RotateCcw className="w-3 h-3 text-gray-500" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing Indicator */}
      {isTyping && (
        <div className="flex justify-start">
          <div className="flex space-x-2 sm:space-x-3 max-w-[85%] sm:max-w-[80%]">
            <img
              src={agent.avatar}
              alt={agent.name}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex-shrink-0"
            />
            <div className="bg-surface/50 rounded-lg px-3 py-2 sm:px-4 sm:py-3">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MessageList;