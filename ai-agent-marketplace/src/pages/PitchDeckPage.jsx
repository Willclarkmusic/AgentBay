import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Coins, Lock, Zap, Users, TrendingUp, Rocket, Shield, DollarSign, Network, FileCheck, BarChart3, AlertCircle, UserCheck, GitBranch, Brain, Workflow } from 'lucide-react';
import Button from '../components/common/Button';

const PitchDeckPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      title: "AI Agent Marketplace",
      subtitle: "Intelligent Automation for VC Operations & Beyond",
      content: (
        <div className="text-center space-y-8">
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            AGI Accelerator Suite
          </div>
          <div className="text-3xl text-gray-300">
            Powered by Polkadot Blockchain
          </div>
          <div className="text-xl text-gray-400 max-w-3xl mx-auto">
            A modular swarm of automated agents revolutionizing VC operations—from deal sourcing to portfolio monitoring—while creating direct, measurable benefits for founders
          </div>
          <div className="flex gap-4 justify-center text-sm text-gray-500">
            <span>🤖 Agent-Based Architecture</span>
            <span>•</span>
            <span>🔗 Blockchain-Powered</span>
            <span>•</span>
            <span>📊 Real-Time Analytics</span>
          </div>
        </div>
      )
    },

    // Slide 2: The Problem - VC Operations
    {
      title: "The Problem",
      subtitle: "Modern VC Operations Face Critical Challenges",
      content: (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-red-400">VC Team Pain Points</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Manual deal sourcing taking weeks</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Slow, fragmented due diligence processes</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Limited portfolio visibility & late risk detection</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Compliance burdens consuming partner time</span>
              </li>
              <li className="flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>Opaque founder communications</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-orange-400">Founder Pain Points</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <span>Weeks to months waiting for VC feedback</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <span>Black-box diligence with no visibility</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <span>Difficulty accessing relevant mentors</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <span>Limited post-investment support</span>
              </li>
              <li className="flex items-start">
                <span className="text-orange-500 mr-2">•</span>
                <span>No access to specialized AI tools</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },

    // Slide 3: The Solution - AGI Accelerator
    {
      title: "The Solution",
      subtitle: "AGI Accelerator Suite - Mutual Acceleration",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-6 border border-blue-500/30 mb-6">
            <h3 className="text-2xl font-semibold mb-3 text-blue-300">Intelligent Automation Meets Blockchain</h3>
            <p className="text-lg text-gray-300">
              A modular swarm of automated agents that empower VC teams with efficiency and insight,
              while providing founders with transparency, support, and access to specialized AI tools—all powered by Polkadot.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
              <Brain className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Agent-Based Architecture</h3>
              <p className="text-gray-300">6 specialized microservice agents handling deal flow, diligence, analytics, compliance, and founder engagement</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
              <Coins className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Tokenized Marketplace</h3>
              <p className="text-gray-300">45+ AI agents accessible via Polkadot tokens—creators earn revenue, users gain ownership</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/20 rounded-lg p-6 border border-cyan-500/30">
              <Workflow className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">End-to-End Automation</h3>
              <p className="text-gray-300">From sourcing to exit—automated workflows with real-time dashboards and transparent reporting</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: Agent Architecture
    {
      title: "Agent Architecture",
      subtitle: "Foundation of Modern VC Operations",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-900/30 to-slate-900/30 rounded-lg p-5 border border-blue-500/30">
              <div className="flex items-start gap-3 mb-3">
                <Network className="w-8 h-8 text-blue-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-blue-300">Deal Intake Agent</h4>
                  <p className="text-sm text-gray-400">Automates deal capture, qualification, and routing into customizable pipelines</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-slate-900/30 rounded-lg p-5 border border-purple-500/30">
              <div className="flex items-start gap-3 mb-3">
                <FileCheck className="w-8 h-8 text-purple-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-purple-300">Due Diligence Agent</h4>
                  <p className="text-sm text-gray-400">Orchestrates document requests, scoring, and risk assessment workflows</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-900/30 to-slate-900/30 rounded-lg p-5 border border-cyan-500/30">
              <div className="flex items-start gap-3 mb-3">
                <BarChart3 className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-cyan-300">Analytics Agent</h4>
                  <p className="text-sm text-gray-400">Builds live dashboards with KPIs, performance metrics, and trend signals</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-900/30 to-slate-900/30 rounded-lg p-5 border border-green-500/30">
              <div className="flex items-start gap-3 mb-3">
                <AlertCircle className="w-8 h-8 text-green-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-green-300">Portfolio Monitoring Agent</h4>
                  <p className="text-sm text-gray-400">Tracks startup health in real time, issuing alerts for risk signals</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-900/30 to-slate-900/30 rounded-lg p-5 border border-orange-500/30">
              <div className="flex items-start gap-3 mb-3">
                <Shield className="w-8 h-8 text-orange-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-orange-300">Compliance Agent</h4>
                  <p className="text-sm text-gray-400">Enforces governance, privacy rules, and maintains full audit trails</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-900/30 to-slate-900/30 rounded-lg p-5 border border-pink-500/30">
              <div className="flex items-start gap-3 mb-3">
                <UserCheck className="w-8 h-8 text-pink-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-lg text-pink-300">Founder Interface Agent</h4>
                  <p className="text-sm text-gray-400">Provides transparent access, feedback tracking, and network connections for founders</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
            <h4 className="font-semibold text-lg mb-3 text-center">Key Architectural Features</h4>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <GitBranch className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                <div className="font-semibold">Event-Driven Design</div>
                <div className="text-gray-400">Parallel & sequential workflows</div>
              </div>
              <div className="text-center">
                <Lock className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                <div className="font-semibold">Full Auditability</div>
                <div className="text-gray-400">Every action logged & traceable</div>
              </div>
              <div className="text-center">
                <Network className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                <div className="font-semibold">Secure APIs</div>
                <div className="text-gray-400">Jira, Confluence, Slack integration</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 5: VC Workflows - Deal Sourcing
    {
      title: "VC Workflows",
      subtitle: "Deal Sourcing & Qualification",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-blue-400">Automated Deal Flow</h3>
              <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
                <h4 className="font-semibold mb-3 text-cyan-300">Workflow Steps</h4>
                <ol className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">1.</span>
                    <span>Aggregator Agent scans web databases, CRM, email for deals</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">2.</span>
                    <span>NLP extracts founder-market-fit signals</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">3.</span>
                    <span>Auto-scoring ranks opportunities by sector relevance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">4.</span>
                    <span>Daily digest delivered to partners with top matches</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">5.</span>
                    <span>Deals imported to Jira pipeline automatically</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-purple-400">Mutual Benefits</h3>
              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 rounded-lg p-5 border border-green-500/30">
                <h4 className="font-semibold mb-3 text-green-300">For VC Teams</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Deal response time: weeks → hours</li>
                  <li>✓ 10x increase in deal flow visibility</li>
                  <li>✓ Automated qualification saves 20+ hrs/week</li>
                  <li>✓ Data-driven scoring reduces bias</li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-blue-900/30 to-sky-900/20 rounded-lg p-5 border border-blue-500/30">
                <h4 className="font-semibold mb-3 text-blue-300">For Founders</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Faster visibility into VC pipelines</li>
                  <li>✓ Transparent scoring criteria</li>
                  <li>✓ Constructive feedback on applications</li>
                  <li>✓ Average response time: 24-48 hours</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: VC Workflows - Due Diligence
    {
      title: "VC Workflows",
      subtitle: "Automated Due Diligence",
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-6 border border-purple-500/30">
            <h3 className="text-2xl font-semibold mb-4 text-purple-300">AI-Driven Risk Assessment</h3>
            <p className="text-gray-300 mb-4">
              Diligence Agent issues auto-generated requests, runs AI scoring models for risk factors, and escalates issues requiring deeper scrutiny—all while keeping founders informed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <h4 className="font-semibold mb-3 text-cyan-300">Document Automation</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Auto-generated checklists</li>
                <li>• Document request workflows</li>
                <li>• Financial analysis</li>
                <li>• Team reference checks</li>
                <li>• Completion tracking</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <h4 className="font-semibold mb-3 text-purple-300">Risk Scoring</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• AI-powered risk models</li>
                <li>• Red flag detection</li>
                <li>• Compliance validation</li>
                <li>• Background checks</li>
                <li>• Regulatory adherence</li>
              </ul>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
              <h4 className="font-semibold mb-3 text-pink-300">Transparency</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• Real-time progress tracking</li>
                <li>• Founder dashboard access</li>
                <li>• Proactive request alerts</li>
                <li>• Completion milestones</li>
                <li>• Feedback loops</li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 rounded-lg p-5 border border-green-500/30">
              <h4 className="font-semibold mb-3 text-green-300">Impact: VC Partners</h4>
              <p className="text-sm text-gray-300">Diligence time reduced from 4-6 weeks to 10-14 days. Partners focus only on high-risk items flagged by AI.</p>
            </div>
            <div className="bg-gradient-to-br from-blue-900/30 to-sky-900/20 rounded-lg p-5 border border-blue-500/30">
              <h4 className="font-semibold mb-3 text-blue-300">Impact: Founders</h4>
              <p className="text-sm text-gray-300">Live visibility into diligence status. Anticipate blockers before they delay deal closure.</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 7: Portfolio Analytics
    {
      title: "Portfolio Analytics",
      subtitle: "Real-Time Monitoring & Data-Driven Insights",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-cyan-400">Performance Tracking</h3>
              <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <BarChart3 className="w-5 h-5 text-cyan-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Real-time ingestion of financial & operational data</span>
                  </li>
                  <li className="flex items-start">
                    <AlertCircle className="w-5 h-5 text-orange-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Smart alerts for burn rate spikes, revenue drops</span>
                  </li>
                  <li className="flex items-start">
                    <TrendingUp className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Automated benchmarking vs. cohort peers</span>
                  </li>
                  <li className="flex items-start">
                    <Users className="w-5 h-5 text-blue-400 mr-2 flex-shrink-0 mt-1" />
                    <span>User engagement & growth metrics</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/20 rounded-lg p-5 border border-green-500/30">
                <h4 className="font-semibold mb-2 text-green-300">For VCs</h4>
                <p className="text-sm text-gray-300">Identify outperformers and underperformers instantly. Reallocate resources proactively.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-purple-400">Automated Reporting</h3>
              <div className="bg-slate-800/50 rounded-lg p-5 border border-slate-700">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <FileCheck className="w-5 h-5 text-purple-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Auto-generated quarterly/annual reports</span>
                  </li>
                  <li className="flex items-start">
                    <DollarSign className="w-5 h-5 text-green-400 mr-2 flex-shrink-0 mt-1" />
                    <span>LP communication dashboards</span>
                  </li>
                  <li className="flex items-start">
                    <Shield className="w-5 h-5 text-orange-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Exportable to PDF/Markdown</span>
                  </li>
                  <li className="flex items-start">
                    <GitBranch className="w-5 h-5 text-cyan-400 mr-2 flex-shrink-0 mt-1" />
                    <span>Customizable for partners & LPs</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-900/30 to-sky-900/20 rounded-lg p-5 border border-blue-500/30">
                <h4 className="font-semibold mb-2 text-blue-300">For Founders</h4>
                <p className="text-sm text-gray-300">Access comparative analytics vs. peers. Receive targeted advice based on performance data.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 rounded-lg p-5 border border-cyan-500/30">
            <h4 className="font-semibold mb-3 text-center text-cyan-300">Impact Metrics</h4>
            <div className="grid md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-3xl font-bold text-green-400">87%</div>
                <div className="text-sm text-gray-400">Faster risk detection</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400">30hrs</div>
                <div className="text-sm text-gray-400">Saved per month on reporting</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">100%</div>
                <div className="text-sm text-gray-400">Portfolio visibility</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">Real-time</div>
                <div className="text-sm text-gray-400">Dashboard updates</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 8: Founder Engagement
    {
      title: "Founder Engagement",
      subtitle: "Transparent, Actionable Interactions",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-pink-900/40 to-purple-900/20 rounded-lg p-6 border border-pink-500/30">
              <UserCheck className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Mentor Matching</h3>
              <p className="text-sm text-gray-300 mb-3">AI scans profiles and suggests optimal pairings based on needs and availability</p>
              <div className="text-xs text-gray-400">
                <div>✓ Auto-suggested matches</div>
                <div>✓ Scheduled intro calls</div>
                <div>✓ Post-meeting feedback</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-900/40 to-cyan-900/20 rounded-lg p-6 border border-blue-500/30">
              <Rocket className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Demo Day Prep</h3>
              <p className="text-sm text-gray-300 mb-3">Cohort Manager sends reminders, tracks milestones, syncs via Slack/Confluence</p>
              <div className="text-xs text-gray-400">
                <div>✓ Automated deadline tracking</div>
                <div>✓ Just-in-time resources</div>
                <div>✓ Milestone accountability</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/20 rounded-lg p-6 border border-green-500/30">
              <TrendingUp className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Continuous Support</h3>
              <p className="text-sm text-gray-300 mb-3">Portfolio Analyst automates resource recommendations and progress check-ins</p>
              <div className="text-xs text-gray-400">
                <div>✓ Capital introductions</div>
                <div>✓ Hiring resources</div>
                <div>✓ Technical support</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-6 border border-purple-500/30">
            <h3 className="text-xl font-semibold mb-4 text-center text-purple-300">Impact: Founder Success Rates</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-400 mb-2">2.3x</div>
                <div className="text-gray-300">Increase in mentor engagement</div>
                <div className="text-sm text-gray-500 mt-2">vs. manual matching</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-2">94%</div>
                <div className="text-gray-300">On-time demo day completion</div>
                <div className="text-sm text-gray-500 mt-2">with automated reminders</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: AI Agent Marketplace
    {
      title: "AI Agent Marketplace",
      subtitle: "45+ Specialized Agents Across 5 Categories",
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
            <h3 className="text-2xl font-semibold text-purple-400">Marketplace Features</h3>
            <ul className="space-y-3 text-lg">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Netflix-style browsing & discovery</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Real-time chat with any agent</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Tokenized agent ownership on Polkadot</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Flexible credit system (crypto + fiat)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Creator revenue sharing (30% commission)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Agent ratings & community reviews</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },

    // Slide 10: Tokenization & Credit System
    {
      title: "Blockchain Integration",
      subtitle: "Polkadot-Powered Tokenization & Credits",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-pink-900/30 to-purple-900/30 rounded-lg p-6 border border-pink-500/30">
              <Coins className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-3 text-pink-300">Tokenized Agents</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Each agent = unique Polkadot token hash</li>
                <li>• Transferable ownership & trading</li>
                <li>• Creators earn 70% revenue split</li>
                <li>• Governance rights for token holders</li>
                <li>• Staking rewards (coming Q4 2025)</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg p-6 border border-blue-500/30">
              <DollarSign className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-2xl font-semibold mb-3 text-cyan-300">Credit System</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• 1 credit = 1 AI message interaction</li>
                <li>• Simple agents: 1-2 credits</li>
                <li>• Advanced agents: 3-5 credits</li>
                <li>• Premium agents: 5-10 credits</li>
                <li>• Credits never expire</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg p-6 border border-purple-500/30">
            <h3 className="text-xl font-semibold mb-4 text-center">Payment Options</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-purple-300">💎 Crypto (Polkadot DOT)</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ 10% bonus credits</li>
                  <li>✓ Instant transactions</li>
                  <li>✓ Lower fees</li>
                  <li>✓ Future: multi-chain support</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-blue-300">💳 Fiat (Stripe)</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Cards, Apple Pay, Google Pay</li>
                  <li>✓ Auto-renewals for subscriptions</li>
                  <li>✓ Enterprise invoicing</li>
                  <li>✓ PCI-compliant security</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 11: Subscription Tiers
    {
      title: "Subscription Tiers",
      subtitle: "Monthly Plans for Every User Type",
      content: (
        <div className="grid md:grid-cols-3 gap-6">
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
                <span>Basic agents only</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Community support</span>
              </li>
            </ul>
          </div>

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
                <span><strong>500 credits/month</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>All basic & intermediate agents</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Priority support + API access</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/30 rounded-lg p-6 border border-purple-500">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-purple-300">Enterprise</h3>
              <div className="text-4xl font-bold text-purple-400 my-3">$199</div>
              <div className="text-gray-400">per month</div>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span><strong>5000 credits/month</strong></span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>All agents + custom development</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>24/7 support + white-label</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },

    // Slide 12: Integrations
    {
      title: "Enterprise Integrations",
      subtitle: "Unified Dashboards & Seamless Workflows",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
              <Network className="w-12 h-12 text-blue-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Jira Integration</h3>
              <p className="text-sm text-gray-300">Workflow automation, pipeline tracking, deal stages</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
              <FileCheck className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Confluence</h3>
              <p className="text-sm text-gray-300">Document generation, knowledge base, reporting</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/20 rounded-lg p-6 border border-cyan-500/30">
              <Zap className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Slack/Email</h3>
              <p className="text-sm text-gray-300">Real-time alerts, team communications, notifications</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/30 rounded-lg p-6 border border-slate-600">
            <h3 className="text-xl font-semibold mb-4 text-center">Dashboard Features</h3>
            <div className="grid md:grid-cols-4 gap-4 text-center text-sm">
              <div>
                <BarChart3 className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <div className="font-semibold">Real-Time Updates</div>
                <div className="text-gray-400">Live KPI tracking</div>
              </div>
              <div>
                <FileCheck className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <div className="font-semibold">Export Ready</div>
                <div className="text-gray-400">PDF/Markdown</div>
              </div>
              <div>
                <Lock className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <div className="font-semibold">Role-Based Access</div>
                <div className="text-gray-400">Secure permissions</div>
              </div>
              <div>
                <Users className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
                <div className="font-semibold">Multi-User</div>
                <div className="text-gray-400">Team collaboration</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 13: Market Opportunity
    {
      title: "Market Opportunity",
      subtitle: "Massive Growth in VC Tech & AI Tools",
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/20 rounded-lg p-6 border border-green-500/30">
              <TrendingUp className="w-12 h-12 text-green-400 mb-4" />
              <div className="text-4xl font-bold text-green-400 mb-2">$60B+</div>
              <div className="text-gray-300">AI Market Size (2024)</div>
              <div className="text-sm text-gray-400 mt-2">→ $300B by 2030</div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/40 to-sky-900/20 rounded-lg p-6 border border-blue-500/30">
              <Users className="w-12 h-12 text-blue-400 mb-4" />
              <div className="text-4xl font-bold text-blue-400 mb-2">$7B+</div>
              <div className="text-gray-300">VC Tech Market</div>
              <div className="text-sm text-gray-400 mt-2">30% CAGR 2024-2029</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-violet-900/20 rounded-lg p-6 border border-purple-500/30">
              <Coins className="w-12 h-12 text-purple-400 mb-4" />
              <div className="text-4xl font-bold text-purple-400 mb-2">15K+</div>
              <div className="text-gray-300">VC Firms Worldwide</div>
              <div className="text-sm text-gray-400 mt-2">Target market</div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700">
            <h3 className="text-2xl font-semibold mb-4 text-center">Target Segments</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-semibold mb-3 text-blue-300">Primary: VC Operations</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Venture capital firms (15,000+)</li>
                  <li>• Accelerators & incubators (2,500+)</li>
                  <li>• Corporate venture arms (1,000+)</li>
                  <li>• Angel networks (500+)</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3 text-purple-300">Secondary: Founders & Teams</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Startup founders (500M+ globally)</li>
                  <li>• Developers & tech professionals</li>
                  <li>• Content creators & designers</li>
                  <li>• Enterprise organizations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 14: Roadmap
    {
      title: "Roadmap",
      subtitle: "From MVP to Market Leader",
      content: (
        <div className="space-y-6">
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="flex-1 text-right">
                  <div className="bg-blue-900/40 rounded-lg p-4 border border-blue-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-blue-300 mb-2">Q1 2025 - Foundation</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>✓ MVP launch: 45+ agents</li>
                      <li>✓ Credit system + Stripe</li>
                      <li>✓ Basic VC agent suite (3 agents)</li>
                    </ul>
                  </div>
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1"></div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex-1"></div>
                <div className="w-8 h-8 bg-purple-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1">
                  <div className="bg-purple-900/40 rounded-lg p-4 border border-purple-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-purple-300 mb-2">Q2 2025 - Blockchain</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Polkadot tokenization</li>
                      <li>• DOT payment integration</li>
                      <li>• Full VC agent suite (6 agents)</li>
                      <li>• Jira/Confluence integrations</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex-1 text-right">
                  <div className="bg-pink-900/40 rounded-lg p-4 border border-pink-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-pink-300 mb-2">Q3 2025 - Scale</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• 100+ marketplace agents</li>
                      <li>• Agent creator program</li>
                      <li>• Mobile app launch</li>
                      <li>• VC dashboard v2.0</li>
                    </ul>
                  </div>
                </div>
                <div className="w-8 h-8 bg-pink-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1"></div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex-1"></div>
                <div className="w-8 h-8 bg-cyan-500 rounded-full border-4 border-slate-900 z-10"></div>
                <div className="flex-1">
                  <div className="bg-cyan-900/40 rounded-lg p-4 border border-cyan-500/30 inline-block">
                    <h4 className="font-semibold text-lg text-cyan-300 mb-2">Q4 2025 - Enterprise</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      <li>• Multi-chain support</li>
                      <li>• Governance & staking</li>
                      <li>• Custom agent builder</li>
                      <li>• White-label solutions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 15: Vision & CTA
    {
      title: "The Future of VC Operations",
      subtitle: "Mutual Acceleration Through Intelligent Automation",
      content: (
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Rocket className="w-24 h-24 text-cyan-400 mx-auto" />
            <h3 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent">
              Building the Bridge Between VCs and Founders
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Agent-based automation creates efficiency for VC teams while providing transparency and support
              for founders—powered by blockchain for security, ownership, and global accessibility.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 rounded-lg p-6 border border-blue-500/30">
              <div className="text-3xl mb-3">⚡</div>
              <h4 className="font-semibold text-lg mb-2">10x Faster</h4>
              <p className="text-sm text-gray-300">Deal flow & diligence processes</p>
            </div>
            <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 rounded-lg p-6 border border-purple-500/30">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-semibold text-lg mb-2">100% Visibility</h4>
              <p className="text-sm text-gray-300">Real-time portfolio monitoring</p>
            </div>
            <div className="bg-gradient-to-br from-pink-900/40 to-pink-800/20 rounded-lg p-6 border border-pink-500/30">
              <div className="text-3xl mb-3">🤝</div>
              <h4 className="font-semibold text-lg mb-2">Transparent</h4>
              <p className="text-sm text-gray-300">Founder-VC collaboration</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Join the AGI Accelerator</h3>
            <p className="text-lg mb-6">Be among the first VCs and founders to experience intelligent automation</p>
            <div className="flex gap-4 justify-center">
              <Button variant="secondary" size="lg">Schedule Demo</Button>
              <Button variant="outline" size="lg">Join Waitlist</Button>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-6 max-w-3xl mx-auto border border-slate-700">
            <h4 className="font-semibold mb-3">Key Takeaways</h4>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-left text-gray-300">
              <div>
                <div className="font-semibold text-blue-400 mb-2">For VC Teams:</div>
                <ul className="space-y-1">
                  <li>✓ Automated sourcing & diligence</li>
                  <li>✓ Real-time portfolio analytics</li>
                  <li>✓ Compliance & audit automation</li>
                </ul>
              </div>
              <div>
                <div className="font-semibold text-purple-400 mb-2">For Founders:</div>
                <ul className="space-y-1">
                  <li>✓ Faster feedback & transparency</li>
                  <li>✓ AI mentor matching & support</li>
                  <li>✓ Access to 45+ specialized agents</li>
                </ul>
              </div>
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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20">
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
