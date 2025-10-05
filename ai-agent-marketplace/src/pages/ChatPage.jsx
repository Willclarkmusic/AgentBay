import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockAgents } from '../data/mockAgents';
import MessageList from '../components/chat/MessageList';
import MessageComposer from '../components/chat/MessageComposer';
import { ArrowLeft, Info } from 'lucide-react';

const ChatPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  
  const agent = mockAgents.find(a => a.id === id);

  useEffect(() => {
    // Load chat history from localStorage
    const savedMessages = localStorage.getItem(`chat-${id}`);
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
      // Initial greeting message
      setMessages([{
        id: '1',
        agentId: id,
        role: 'assistant',
        content: `Hello! I'm ${agent?.name}. ${agent?.description} How can I help you today?`,
        timestamp: new Date()
      }]);
    }
  }, [id, agent]);

  useEffect(() => {
    // Save messages to localStorage
    if (messages.length > 0) {
      localStorage.setItem(`chat-${id}`, JSON.stringify(messages));
    }
  }, [messages, id]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Prevent body scroll when chat is open (mobile)
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!agent) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Agent Not Found</h1>
        <p className="text-gray-400 mb-8">The agent you're looking for doesn't exist.</p>
        <button
          onClick={() => navigate('/browse')}
          className="btn-primary"
        >
          Browse All Agents
        </button>
      </div>
    );
  }

  const handleSendMessage = (content) => {
    const userMessage = {
      id: Date.now().toString(),
      agentId: id,
      role: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      const agentMessage = {
        id: (Date.now() + 1).toString(),
        agentId: id,
        role: 'assistant',
        content: generateAgentResponse(content, agent),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-background">
      {/* Fixed Chat Header */}
      <div className="glass border-b border-white/10 p-3 sm:p-4 z-10 backdrop-blur-lg">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div className="flex items-center space-x-2 sm:space-x-4 flex-1 min-w-0">
            <button
              onClick={() => navigate(-1)}
              className="p-1.5 sm:p-2 rounded-lg hover:bg-surface/50 transition-colors flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h1 className="font-semibold text-sm sm:text-base truncate">{agent.name}</h1>
                <p className="text-xs sm:text-sm text-gray-400 truncate">{agent.category}</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate(`/agent/${id}`)}
            className="p-1.5 sm:p-2 rounded-lg hover:bg-surface/50 transition-colors flex-shrink-0"
          >
            <Info className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable Messages Area */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-4 scrollbar-hide">
        <div className="max-w-4xl mx-auto py-4 sm:py-6 space-y-4 sm:space-y-6">
          <MessageList 
            messages={messages} 
            agent={agent}
            isTyping={isTyping}
          />
          <div ref={messagesEndRef} className="h-4" />
        </div>
      </div>

      {/* Fixed Message Composer */}
      <div className="border-t border-white/10 p-3 sm:p-4 z-10 glass backdrop-blur-lg">
        <div className="max-w-4xl mx-auto">
          <MessageComposer onSendMessage={handleSendMessage} />
        </div>
      </div>
    </div>
  );
};

// Simple response generator for demo purposes
const generateAgentResponse = (userMessage, agent) => {
  const responses = {
    'taskmaster-pro': [
      "I'll help you organize that task. Let me break it down into manageable steps...",
      "Based on your priorities, here's a suggested timeline for completion...",
      "I've analyzed your workflow. Here are some optimization suggestions..."
    ],
    'code-companion': [
      "Let me analyze your code and suggest improvements...",
      "Here's a more efficient implementation of that function...",
      "I can help debug that issue. First, let's check..."
    ],
    'design-spark': [
      "Great design question! Here are some creative suggestions...",
      "Based on current design trends, I recommend...",
      "Let's explore some color palettes that would work well..."
    ],
    'default': [
      "That's an interesting question. Let me help you with that...",
      "Based on my expertise, here's what I suggest...",
      "I understand what you're looking for. Here's my recommendation..."
    ]
  };

  const agentResponses = responses[agent.id] || responses.default;
  const randomResponse = agentResponses[Math.floor(Math.random() * agentResponses.length)];
  
  return `${randomResponse}\n\nRegarding "${userMessage}", ${agent.capabilities[0].toLowerCase()} is one of my core strengths. Would you like me to elaborate on specific aspects?`;
};

export default ChatPage;