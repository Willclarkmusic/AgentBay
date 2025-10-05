import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import AgentCard from '../agents/AgentCard';

const CategoryRow = ({ title, agents }) => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const navigate = useNavigate();

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      const currentScroll = scrollRef.current.scrollLeft;
      
      scrollRef.current.scrollTo({
        left: direction === 'left' 
          ? currentScroll - scrollAmount 
          : currentScroll + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="mb-8 sm:mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6 px-4 sm:px-0">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-100">{title}</h2>
        <button
          onClick={() => navigate(`/browse?category=${title.toLowerCase()}`)}
          className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
        >
          <span className="text-xs sm:text-sm font-medium">See All</span>
          <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Scrollable Container */}
      <div className="relative overflow-visible">
        {/* Left Arrow - Hidden on mobile */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-background/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-surface/90 transition-all"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Right Arrow - Hidden on mobile */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-background/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-surface/90 transition-all"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Agent Cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex space-x-3 sm:space-x-4 overflow-x-auto scrollbar-hide py-6 px-4 sm:px-0"
        >
          {agents.map((agent, index) => (
            <div key={agent.id} className="hover:z-10 relative group">
              <AgentCard
                agent={agent}
                variant="default"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryRow;