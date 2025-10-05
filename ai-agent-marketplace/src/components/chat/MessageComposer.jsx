import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';

const MessageComposer = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end space-x-1 sm:space-x-2">
      {/* Attachment Button - Hidden on mobile */}
      <button
        type="button"
        className="hidden sm:block p-2 sm:p-3 rounded-lg hover:bg-surface/50 transition-colors text-gray-400"
        title="Attach file (coming soon)"
      >
        <Paperclip className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Message Input */}
      <div className="flex-1 relative">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          className="w-full px-3 py-2 sm:px-4 sm:py-3 bg-surface border border-white/10 rounded-lg resize-none focus:outline-none focus:border-primary transition-colors text-sm sm:text-base"
          rows="1"
        />
      </div>

      {/* Voice Button - Hidden on mobile */}
      <button
        type="button"
        className="hidden sm:block p-2 sm:p-3 rounded-lg hover:bg-surface/50 transition-colors text-gray-400"
        title="Voice input (coming soon)"
      >
        <Mic className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* Send Button */}
      <button
        type="submit"
        disabled={!message.trim()}
        className={`p-2 sm:p-3 rounded-lg transition-all ${
          message.trim()
            ? 'bg-primary hover:bg-primary/90 text-white'
            : 'bg-surface text-gray-500 cursor-not-allowed'
        }`}
      >
        <Send className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </form>
  );
};

export default MessageComposer;