import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Skateboard3D from './pages/Skateboard3D';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skateboard-3d" element={<Skateboard3D />} />
      </Routes>
    </Router>
  );
}