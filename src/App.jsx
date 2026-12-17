import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Mission from './pages/Mission/Mission';
import Bills from './pages/Bills/Bills';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
