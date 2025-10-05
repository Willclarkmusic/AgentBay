import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import { Sparkles, Bot, Zap, Shield } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/30 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      </div>

      <div className="relative container mx-auto px-4 py-16 sm:py-24 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full glass mb-4 sm:mb-6">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium">Discover the Future of AI Assistance</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-4 sm:mb-6">
            Your AI Agent
            <span className="block gradient-text">Marketplace</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Connect with specialized AI agents designed to enhance productivity, creativity, and innovation across every domain.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-4">
            <Button
              size="lg"
              onClick={() => navigate('/browse')}
              className="group w-full sm:w-auto"
            >
              Explore Agents
              <Bot className="inline-block ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:rotate-12" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto"
            >
              Learn More
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-12 sm:mt-16 px-4">
            <div className="glass rounded-lg p-4 sm:p-6 hover:border-white/20 transition-all">
              <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-primary mb-3 sm:mb-4 mx-auto" />
              <h3 className="font-semibold text-base sm:text-lg mb-2">Lightning Fast</h3>
              <p className="text-gray-400 text-xs sm:text-sm">Connect with AI agents instantly and get immediate responses</p>
            </div>
            <div className="glass rounded-lg p-4 sm:p-6 hover:border-white/20 transition-all">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-secondary mb-3 sm:mb-4 mx-auto" />
              <h3 className="font-semibold text-base sm:text-lg mb-2">Secure & Private</h3>
              <p className="text-gray-400 text-xs sm:text-sm">Your conversations are encrypted and never stored permanently</p>
            </div>
            <div className="glass rounded-lg p-4 sm:p-6 hover:border-white/20 transition-all sm:col-span-2 lg:col-span-1">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-accent mb-3 sm:mb-4 mx-auto" />
              <h3 className="font-semibold text-base sm:text-lg mb-2">Always Evolving</h3>
              <p className="text-gray-400 text-xs sm:text-sm">New agents and capabilities added weekly</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;