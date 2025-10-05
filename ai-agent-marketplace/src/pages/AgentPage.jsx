import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { mockAgents } from '../data/mockAgents';
import Button from '../components/common/Button';
import { 
  Star, 
  Users, 
  MessageSquare, 
  Share2, 
  Heart, 
  Calendar,
  Zap,
  CheckCircle
} from 'lucide-react';

const AgentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  
  const agent = mockAgents.find(a => a.id === id);

  if (!agent) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Agent Not Found</h1>
        <p className="text-gray-400 mb-8">The agent you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/browse')}>Browse All Agents</Button>
      </div>
    );
  }

  const handleStartChat = () => {
    navigate(`/chat/${agent.id}`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // You could add a toast notification here
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="glass rounded-xl p-4 sm:p-6 lg:p-8 mb-8">
        {/* Mobile-First Layout */}
        <div className="space-y-6">
          {/* Top Section - Avatar and Actions */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-center space-x-4">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <img
                    src={agent.avatar}
                    alt={agent.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-xl"
                  />
                </div>
              </div>

              {/* Title and Category */}
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-bold mb-1 truncate">{agent.name}</h1>
                <p className="text-gray-400 text-sm sm:text-base">{agent.category}</p>
              </div>
            </div>

            {/* Action Icons */}
            <div className="flex space-x-2 self-start sm:self-auto">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`p-2 rounded-lg transition-colors ${
                  isFavorite 
                    ? 'bg-red-500/20 text-red-500' 
                    : 'bg-surface hover:bg-surface/80 text-gray-400'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="p-2 rounded-lg bg-surface hover:bg-surface/80 text-gray-400 transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{agent.description}</p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="font-semibold">{agent.rating}</span>
              <span className="text-gray-400 text-sm">Rating</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="font-semibold">{agent.usageCount.toLocaleString()}</span>
              <span className="text-gray-400 text-sm">Users</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-secondary" />
              <span className="text-gray-400 text-sm">Updated {new Date(agent.lastUpdated).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              size="lg"
              onClick={handleStartChat}
              className="w-full sm:flex-1 flex items-center justify-center"
            >
              <MessageSquare className="w-5 h-5 mr-2" />
              Start Chat
              <Zap className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:flex-1"
            >
              Add to Workspace
            </Button>
          </div>
        </div>
      </div>

      {/* Capabilities Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
        <div className="glass rounded-xl p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Capabilities</h2>
          <div className="space-y-3">
            {agent.capabilities.map((capability, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-base">{capability}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-xl p-4 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Tags</h2>
          <div className="flex flex-wrap gap-2">
            {agent.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 sm:px-4 sm:py-2 bg-surface/50 rounded-full text-gray-300 hover:bg-surface/70 transition-colors cursor-pointer text-sm sm:text-base"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Example Interactions */}
      <div className="glass rounded-xl p-4 sm:p-6 mb-8">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">Example Interactions</h2>
        <div className="space-y-4">
          <div className="bg-surface/50 rounded-lg p-3 sm:p-4">
            <p className="text-xs sm:text-sm text-gray-400 mb-2">You:</p>
            <p className="text-gray-200 text-sm sm:text-base">Can you help me with {agent.capabilities[0].toLowerCase()}?</p>
          </div>
          <div className="bg-primary/10 rounded-lg p-3 sm:p-4">
            <p className="text-xs sm:text-sm text-primary mb-2">{agent.name}:</p>
            <p className="text-gray-200 text-sm sm:text-base">
              Absolutely! I'm specialized in {agent.capabilities[0].toLowerCase()} and would be happy to assist you. 
              What specific aspect would you like help with?
            </p>
          </div>
        </div>
      </div>

      {/* Related Agents */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Related Agents</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {mockAgents
            .filter(a => a.category === agent.category && a.id !== agent.id)
            .slice(0, 3)
            .map((relatedAgent) => (
              <div
                key={relatedAgent.id}
                className="card cursor-pointer hover:scale-105 transition-transform"
                onClick={() => navigate(`/agent/${relatedAgent.id}`)}
              >
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <img
                    src={relatedAgent.avatar}
                    alt={relatedAgent.name}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base truncate">{relatedAgent.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-400 line-clamp-2">{relatedAgent.description}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AgentPage;