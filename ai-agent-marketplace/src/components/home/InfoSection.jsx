import { CheckCircle, Users, Shield, Zap, Globe, Headphones } from 'lucide-react';

const InfoSection = () => {
  const features = [
    {
      icon: Users,
      title: 'Diverse AI Specialists',
      description: 'Access hundreds of specialized AI agents, each trained for specific tasks and industries.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and privacy controls ensure your data remains confidential.'
    },
    {
      icon: Zap,
      title: 'Real-time Responses',
      description: 'Get instant assistance with sub-second response times from our optimized infrastructure.'
    },
    {
      icon: Globe,
      title: 'Global Availability',
      description: '24/7 access from anywhere in the world with 99.9% uptime guarantee.'
    },
    {
      icon: Headphones,
      title: 'Premium Support',
      description: 'Dedicated support team available to help you maximize your AI agent experience.'
    },
    {
      icon: CheckCircle,
      title: 'Quality Assured',
      description: 'Every agent is rigorously tested and continuously improved based on user feedback.'
    }
  ];

  const stats = [
    { number: '500+', label: 'AI Agents' },
    { number: '1M+', label: 'Active Users' },
    { number: '50M+', label: 'Conversations' },
    { number: '99.9%', label: 'Uptime' }
  ];

  return (
    <div className="py-20">
      {/* How It Works Section */}
      <section id="how-it-works" className="container mx-auto px-4 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 gradient-text">How It Works</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Getting started with AI Agent Hub is simple and takes just minutes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Browse Agents</h3>
            <p className="text-gray-400">Explore our curated collection of AI agents across various categories</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-secondary">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Select & Connect</h3>
            <p className="text-gray-400">Choose the perfect agent for your needs and start a conversation instantly</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-accent">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Get Results</h3>
            <p className="text-gray-400">Receive intelligent assistance and solutions tailored to your requirements</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose AI Agent Hub</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Built for professionals who demand excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="glass rounded-xl p-6 hover:border-white/20 transition-all">
                <Icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="glass rounded-2xl p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Workflow?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals using AI agents to accelerate their productivity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">Get Started Free</button>
            <button className="btn-secondary">Schedule Demo</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InfoSection;