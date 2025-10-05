import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import BrowseAllPage from './pages/BrowseAllPage';
import AgentPage from './pages/AgentPage';
import ChatPage from './pages/ChatPage';
import PitchDeckPage from './pages/PitchDeckPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowseAllPage />} />
          <Route path="/agent/:id" element={<AgentPage />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/pitch-deck" element={<PitchDeckPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;