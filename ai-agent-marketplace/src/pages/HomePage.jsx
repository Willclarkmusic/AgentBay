import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/home/HeroSection';
import CategoryRow from '../components/home/CategoryRow';
import InfoSection from '../components/home/InfoSection';
import { categories, getAgentsByCategory } from '../data/mockAgents';
import Button from '../components/common/Button';
import { ArrowRight } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <HeroSection />
      
      {/* Browse All Button Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/browse')}
            className="group"
          >
            Browse All Agents
            <ArrowRight className="inline-block ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Category Sections */}
      <div className="container mx-auto px-4 py-12 overflow-visible">
        {categories.map((category) => (
          <CategoryRow
            key={category}
            title={category}
            agents={getAgentsByCategory(category)}
          />
        ))}
      </div>

      {/* Info Sections */}
      <InfoSection />
    </div>
  );
};

export default HomePage;