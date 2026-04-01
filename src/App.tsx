import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { L1Dashboard } from './pages/L1Dashboard';
import { L2Dashboard } from './pages/L2Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/overview" element={<Dashboard />} />
        <Route path="/l1-triage" element={<L1Dashboard />} />
        <Route path="/l2-investigation" element={<L2Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
