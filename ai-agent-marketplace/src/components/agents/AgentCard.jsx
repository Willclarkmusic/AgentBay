import { useNavigate } from 'react-router-dom';
import { Star, Users, Zap } from 'lucide-react';
import Button from '../common/Button';

const AgentCard = ({ agent, variant = 'default' }) => {
  const navigate = useNavigate();

  const variants = {
    default: 'w-64 sm:w-72 flex-shrink-0',
    compact: 'w-56 sm:w-64 flex-shrink-0',
    featured: 'w-72 sm:w-80 flex-shrink-0',
    grid: 'w-full'
  };

  const cardClass = variants[variant] || variants.default;

  return (
    <div 
      className={`card group cursor-pointer hover:scale-105 hover:z-10 relative transition-all duration-300 ${cardClass}`}
      onClick={() => navigate(`/agent/${agent.id}`)}
    >
      {/* Agent Avatar */}
      <div className="flex items-center justify-center h-24 sm:h-32 mb-3 sm:mb-4 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
        <img
          src={agent.avatar}
          alt={agent.name}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full"
        />
      </div>

      {/* Agent Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-base sm:text-lg text-gray-100 line-clamp-1">{agent.name}</h3>
        <p className="text-xs sm:text-sm text-gray-400 line-clamp-2 leading-relaxed">{agent.description}</p>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-500 fill-current" />
            <span className="text-xs">{agent.rating}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-3 h-3" />
            <span className="text-xs">{agent.usageCount > 1000 ? `${Math.round(agent.usageCount/1000)}k` : agent.usageCount}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 pt-2">
          {agent.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs bg-surface/50 rounded-full text-gray-400 truncate"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Quick Action Button - Always visible on mobile */}
        <div className="pt-3 sm:pt-4 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <Button
            variant="primary"
            size="sm"
            className="w-full text-xs sm:text-sm flex items-center justify-center"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/chat/${agent.id}`);
            }}
          >
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
            Quick Start
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;