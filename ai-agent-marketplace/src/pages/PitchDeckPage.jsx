import { useState } from 'react';
import { ChevronLeft, ChevronRight, Coins, Lock, Zap, Users, TrendingUp, Rocket, Shield, DollarSign, Network, FileCheck, BarChart3, AlertCircle, UserCheck, GitBranch, Brain, Workflow } from 'lucide-react';
import Button from '../components/common/Button';

const PitchDeckPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      title: "AI Agent Marketplace",
      subtitle: "Decentralized AI Assistant Platform",
      content: (
        <div className="text-center space-y-8">
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            AI Agent Marketplace
          </div>
          <div className="text-3xl text-gray-300">
            Powered by Polkadot Blockchain
          </div>
          <div className="text-xl text-gray-400 max-w-2xl mx-auto">
            Access specialized AI agents through tokenized ownership and flexible credit systems
          </div>
        </div>
      )
    },

    // Slide 2: The Problem
    {
      title: "The Problem",
      subtitle: "Current AI Assistant Landscape",
      content: (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-red-400">Pain Points</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Limited access to specialized AI tools</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>High subscription costs with no flexibility</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>No ownership or investment opportunities</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Fragmented platforms and tools</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Limited payment options (fiat only)</span>
              </li>
            </ul>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-6 border border-red-500/30">
            <h4 className="text-xl font-semibold mb-4 text-gray-200">Market Gap</h4>
            <p className="text-gray-300 leading-relaxed">
              Users need a unified marketplace where they can discover, access, and even own
              specialized AI agents with flexible payment options and transparent pricing.
            </p>
          </div>
        </div>
      )
    },

    // Slide 3: The Solution
    {
      title: "Our Solution",
      subtitle: "Decentralized AI Agent Ecosystem",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
              <Zap className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Netflix-Style Discovery</h3>
              <p className="text-gray-300">Browse 45+ specialized AI agents across 5 categories with intuitive search and filtering</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
              <Coins className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Tokenized Access</h3>
              <p className="text-gray-300">Own agents through Polkadot-based tokenized hashes with transferable ownership rights</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/20 rounded-lg p-6 border border-cyan-500/30">
              <DollarSign className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Flexible Credits</h3>
              <p className="text-gray-300">Pay-as-you-go or subscribe with crypto (Polkadot) and fiat (Stripe) options</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: Platform Overview
    {
      title: "Platform Features",
      subtitle: "Complete AI Agent Ecosystem",
      content: (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-blue-400">Agent Categories</h3>
            <div className="space-y-3">
              <div className="bg-slate-800/50 rounded p-4 border border-slate-700">
                <div className="font-semibold text-lg">💼 Productivity</div>
                <div className="text-sm text-gray-400">Task management, scheduling, email assistance</div>
              </div>
              <div className="bg-slate-800/50 rounded p-4 border border-slate-700">
                <div className="font-semibold text-lg">🎨 Creative</div>
                <div className="text-sm text-gray-400">Design, writing, music, video, branding</div>
              </div>
              <div className="bg-slate-800/50 rounded p-4 border border-slate-700">
                <div className="font-semibold text-lg">💻 Development</div>
                <div className="text-sm text-gray-400">Coding, debugging, DevOps, security</div>
              </div>
              <div className="bg-slate-800/50 rounded p-4 border border-slate-700">
                <div className="font-semibold text-lg">🔬 Research</div>
                <div className="text-sm text-gray-400">Academic search, data analysis, fact-checking</div>
              </div>
              <div className="bg-slate-800/50 rounded p-4 border border-slate-700">
                <div className="font-semibold text-lg">🎮 Entertainment</div>
                <div className="text-sm text-gray-400">Gaming, movies, travel, hobbies</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-purple-400">Key Features</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Real-time chat interfaces with AI agents</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Agent ratings and usage statistics</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Favorites and personalized recommendations</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Advanced search and filtering</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Chat history and export functionality</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Mobile-responsive design</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },

    // Slide 5: Tokenization
    {
      title: "Blockchain Integration",
      subtitle: "Polkadot-Powered Agent Ownership",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-pink-900/30 to-purple-900/30 rounded-lg p-8 border border-pink-500/30">
            <h3 className="text-2xl font-semibold mb-4 text-pink-300">Tokenized Agent Access</h3>
            <p className="text-lg text-gray-300 mb-6">
              Each AI agent is represented by a unique tokenized hash on the Polkadot blockchain,
              enabling true ownership, transferability, and investment opportunities.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-900/50 rounded p-4">
                <Shield className="w-8 h-8 text-blue-400 mb-2" />
                <div className="font-semibold">Secure Ownership</div>
                <div className="text-sm text-gray-400">Blockchain-verified agent access</div>
              </div>
              <div className="bg-slate-900/50 rounded p-4">
                <Coins className="w-8 h-8 text-purple-400 mb-2" />
                <div className="font-semibold">Transferable Assets</div>
                <div className="text-sm text-gray-400">Trade or sell agent tokens</div>
              </div>
              <div className="bg-slate-900/50 rounded p-4">
                <Lock className="w-8 h-8 text-cyan-400 mb-2" />
                <div className="font-semibold">Decentralized</div>
                <div className="text-sm text-gray-400">No single point of failure</div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="text-xl font-semibold mb-3">Why Polkadot?</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Cross-chain interoperability</li>
                <li>• Low transaction fees</li>
                <li>• High scalability</li>
                <li>• Strong developer ecosystem</li>
              </ul>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
              <h4 className="text-xl font-semibold mb-3">Token Utility</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Access premium agents</li>
                <li>• Pay for usage credits</li>
                <li>• Governance participation</li>
                <li>• Staking rewards (future)</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: Credit System
    {
      title: "Credit System",
      subtitle: "Flexible, Transparent Usage-Based Pricing",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-lg p-6 border border-blue-500/30">
            <h3 className="text-2xl font-semibold mb-4 text-blue-300">How Credits Work</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold mb-3 text-cyan-300">Credit Pricing</h4>
                <div className="space-y-2 text-gray-300">
                  <p>• <strong>1 Credit</strong> = 1 AI message interaction</p>
                  <p>• <strong>Simple agents</strong>: 1-2 credits per message</p>
                  <p>• <strong>Advanced agents</strong>: 3-5 credits per message</p>
                  <p>• <strong>Premium agents</strong>: 5-10 credits per message</p>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3 text-cyan-300">Credit Packages</h4>
                <div className="space-y-2 text-gray-300">
                  <p>• <strong>Starter</strong>: 100 credits - $9.99</p>
                  <p>• <strong>Pro</strong>: 500 credits - $39.99 (20% bonus)</p>
                  <p>• <strong>Business</strong>: 2000 credits - $129.99 (38% bonus)</p>
                  <p>• <strong>Enterprise</strong>: Custom pricing</p>
                </div>
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <div className="text-3xl mb-2">💳</div>
              <div className="font-semibold text-lg mb-2">Pay-As-You-Go</div>
              <div className="text-sm text-gray-400">Purchase credits anytime, no commitment</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <div className="text-3xl mb-2">♻️</div>
              <div className="font-semibold text-lg mb-2">Never Expire</div>
              <div className="text-sm text-gray-400">Credits roll over indefinitely</div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <div className="text-3xl mb-2">📊</div>
              <div className="font-semibold text-lg mb-2">Real-Time Tracking</div>
              <div className="text-sm text-gray-400">Monitor usage and balance instantly</div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 7: Subscription Tiers
    {
      title: "Subscription Tiers",
      subtitle: "Monthly Plans with Bonus Credits",
      content: (
        <div className="grid md:grid-cols-3 gap-6">
          {/* Free Tier */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 rounded-lg p-6 border border-slate-600">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-gray-300">Free</h3>
              <div className="text-4xl font-bold text-gray-400 my-3">$0</div>
              <div className="text-gray-400">per month</div>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>50 credits/month</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Access to basic agents</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Community support</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-2">✗</span>
                <span className="text-gray-500">Premium agents</span>
              </li>
              <li className="flex items-start">
                <span className="text-gray-600 mr-2">✗</span>
                <span className="text-gray-500">Priority support</span>
              </li>
            </ul>
          </div>

          {/* Pro Tier */}
          <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/30 rounded-lg p-6 border-2 border-blue-500 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              MOST POPULAR
            </div>
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-blue-300">Pro</h3>
              <div className="text-4xl font-bold text-blue-400 my-3">$29</div>
              <div className="text-gray-400">per month</div>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span><strong>500 credits/month</strong> (+100 bonus)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>All basic & intermediate agents</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Priority email support</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Advanced analytics</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>API access</span>
              </li>
            </ul>
          </div>

          {/* Enterprise Tier */}
          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/30 rounded-lg p-6 border border-purple-500">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-purple-300">Enterprise</h3>
              <div className="text-4xl font-bold text-purple-400 my-3">$199</div>
              <div className="text-gray-400">per month</div>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span><strong>5000 credits/month</strong> (+1500 bonus)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>All agents including premium</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>24/7 priority support</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Custom agent development</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>White-label options</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },

    // Slide 8: Payment Options
    {
      title: "Payment Flexibility",
      subtitle: "Crypto & Fiat Payment Options",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/20 rounded-lg p-6 border border-purple-500/30">
              <Coins className="w-16 h-16 text-purple-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Cryptocurrency</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span><strong>Polkadot (DOT)</strong> - Primary payment token</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Get 10% bonus credits with crypto payments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Instant transactions, no chargebacks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Lower fees than traditional payment methods</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Future: Multi-chain support (ETH, BTC, USDC)</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/20 rounded-lg p-6 border border-blue-500/30">
              <DollarSign className="w-16 h-16 text-blue-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-4 text-blue-300">Traditional Payments</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span><strong>Stripe Integration</strong> - Cards, Apple Pay, Google Pay</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>All major credit/debit cards accepted</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Secure PCI-compliant processing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Automatic subscription renewals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  <span>Invoice management for businesses</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <h3 className="text-xl font-semibold mb-4 text-center">Hybrid Payment Model Benefits</h3>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl mb-2">🌍</div>
                <div className="font-semibold">Global Access</div>
                <div className="text-sm text-gray-400">Accept payments worldwide</div>
              </div>
              <div>
                <div className="text-3xl mb-2">💎</div>
                <div className="font-semibold">Crypto Rewards</div>
                <div className="text-sm text-gray-400">Bonus credits for DOT users</div>
              </div>
              <div>
                <div className="text-3xl mb-2">🔒</div>
                <div className="font-semibold">Secure</div>
                <div className="text-sm text-gray-400">Bank-level encryption</div>
              </div>
              <div>
                <div className="text-3xl mb-2">⚡</div>
                <div className="font-semibold">Instant</div>
                <div className="text-sm text-gray-400">Credits added immediately</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: Market Opportunity
    {
      title: "Market Opportunity",
      subtitle: "Massive Growth Potential",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/20 rounded-lg p-6 border border-green-500/30">
              <TrendingUp className="w-12 h-12 text-green-400 mb-4" />
              <div className="text-4xl font-bold text-green-400 mb-2">$60B+</div>
              <div className="text-gray-300">AI Market Size (2024)</div>
              <div className="text-sm text-gray-400 mt-2">Expected to reach $300B by 2030</div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/40 to-sky-900/20 rounded-lg p-6 border border-blue-500/30">
              <Users className="w-12 h-12 text-blue-400 mb-4" />
              <div className="text-4xl font-bold text-blue-400 mb-2">500M+</div>
              <div className="text-gray-300">AI Tool Users Globally</div>
              <div className="text-sm text-gray-400 mt-2">Growing 40% year-over-year</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-violet-900/20 rounded-lg p-6 border border-purple-500/30">
              <Coins className="w-12 h-12 text-purple-400 mb-4" />
              <div className="text-4xl font-bold text-purple-400 mb-2">$2T+</div>
              <div className="text-gray-300">Crypto Market Cap</div>
              <div className="text-sm text-gray-400 mt-2">Web3 adoption accelerating</div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <h3 className="text-2xl font-semibold mb-4 text-center">Target Markets</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold mb-3 text-blue-300">Primary</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Developers & tech professionals</li>
                  <li>• Content creators & designers</li>
                  <li>• Researchers & academics</li>
                  <li>• Small to medium businesses</li>
                  <li>• Crypto-native users</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3 text-purple-300">Secondary</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Enterprise organizations</li>
                  <li>• Educational institutions</li>
                  <li>• Marketing agencies</li>
                  <li>• Freelancers & consultants</li>
                  <li>• Web3 projects & DAOs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Roadmap
    {
      title: "Roadmap",
      subtitle: "From MVP to Market Leader",
      content: (
        <div className="space-y-6">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

            <div className="space-y-8">
              {/* Q1 2025 */}
              <div className="flex items-center gap-6">
                <div className="flex-1 text-right">
                  <div className="bg-blue-900/40 rounded-lg p-4 border border-blue-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-blue-300 mb-2">Q1 2025 - MVP Launch</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>✓ Platform beta release</li>
                      <li>✓ 45+ AI agents live</li>
                      <li>✓ Basic credit system</li>
                      <li>✓ Stripe integration</li>
                    </ul>
                  </div>
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1"></div>
              </div>

              {/* Q2 2025 */}
              <div className="flex items-center gap-6">
                <div className="flex-1"></div>
                <div className="w-8 h-8 bg-purple-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1">
                  <div className="bg-purple-900/40 rounded-lg p-4 border border-purple-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-purple-300 mb-2">Q2 2025 - Blockchain Integration</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Polkadot token launch</li>
                      <li>• Agent tokenization</li>
                      <li>• DOT payment integration</li>
                      <li>• Wallet connectivity</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Q3 2025 */}
              <div className="flex items-center gap-6">
                <div className="flex-1 text-right">
                  <div className="bg-pink-900/40 rounded-lg p-4 border border-pink-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-pink-300 mb-2">Q3 2025 - Marketplace Expansion</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• 100+ agents available</li>
                      <li>• Agent creator program</li>
                      <li>• Revenue sharing model</li>
                      <li>• Mobile app release</li>
                    </ul>
                  </div>
                </div>
                <div className="w-8 h-8 bg-pink-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1"></div>
              </div>

              {/* Q4 2025 */}
              <div className="flex items-center gap-6">
                <div className="flex-1"></div>
                <div className="w-8 h-8 bg-cyan-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1">
                  <div className="bg-cyan-900/40 rounded-lg p-4 border border-cyan-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-cyan-300 mb-2">Q4 2025 - Advanced Features</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Multi-chain support</li>
                      <li>• Governance & staking</li>
                      <li>• Custom agent builder</li>
                      <li>• Enterprise solutions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 11: Team & Vision (Final)
    {
      title: "Join the Future",
      subtitle: "Be Part of the AI Revolution",
      content: (
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Rocket className="w-24 h-24 text-cyan-400 mx-auto" />
            <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent">
              Democratizing AI Access Through Blockchain
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're building the world's first decentralized AI agent marketplace where
              innovation meets accessibility, powered by cutting-edge blockchain technology.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-semibold text-lg mb-2">Our Mission</h4>
              <p className="text-sm text-gray-300">Make specialized AI accessible to everyone through flexible, transparent pricing</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
              <div className="text-3xl mb-3">💡</div>
              <h4 className="font-semibold text-lg mb-2">Our Vision</h4>
              <p className="text-sm text-gray-300">Create a thriving ecosystem where AI agents are tradeable digital assets</p>
            </div>
            <div className="bg-gradient-to-br from-pink-900/40 to-pink-800/20 rounded-lg p-6 border border-pink-500/30">
              <div className="text-3xl mb-3">🚀</div>
              <h4 className="font-semibold text-lg mb-2">Our Impact</h4>
              <p className="text-sm text-gray-300">Empower millions to leverage AI for productivity, creativity, and growth</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-lg mb-6">Join our waitlist and be among the first to experience the future of AI</p>
            <div className="flex gap-4 justify-center">
              <Button variant="secondary" size="lg">Join Waitlist</Button>
              <Button variant="outline" size="lg">Contact Us</Button>
            </div>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20">
      {/* Slide Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Slide Header */}
          <div className="text-center mb-8">
            <div className="text-sm text-gray-400 mb-2">
              Slide {currentSlide + 1} of {slides.length}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl text-gray-400">{slides[currentSlide].subtitle}</p>
          </div>

          {/* Slide Body */}
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 md:p-12 min-h-[500px] flex items-center">
            <div className="w-full">
              {slides[currentSlide].content}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5 mr-2" />
              Previous
            </Button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-blue-500 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Keyboard Hint */}
          <div className="text-center mt-6 text-sm text-gray-500">
            Use arrow keys ← → to navigate
          </div>
        </div>
      </div>
    </div>
  );
};

export default PitchDeckPage;
