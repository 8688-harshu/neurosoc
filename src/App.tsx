import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { L1Dashboard } from './pages/L1Dashboard';
import { L2Dashboard } from './pages/L2Dashboard';
import { L3Dashboard } from './pages/L3Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/overview" element={<Dashboard />} />
        <Route path="/l1-agent" element={<L1Dashboard />} />
        <Route path="/l2-agent" element={<L2Dashboard />} />
        <Route path="/l3-agent" element={<L3Dashboard />} />
        {/* Legacy routes redirect */}
        <Route path="/l1-triage" element={<Navigate to="/l1-agent" replace />} />
        <Route path="/l2-investigation" element={<Navigate to="/l2-agent" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
