import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Results } from './pages/Results';
import { ChatInterface } from './pages/ChatInterface';
import { VendorDashboard } from './pages/VendorDashboard';
import { VendorHistory } from './pages/VendorHistory';
import { Auth } from './pages/Auth';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background flex flex-col font-body-md selections:bg-primary-fixed">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/results" element={<Results />} />
            <Route path="/chat" element={<ChatInterface />} />
            <Route path="/vendor/auth" element={<Auth />} />
            <Route path="/vendor/dashboard" element={<VendorDashboard />} />
            <Route path="/vendor/history/:type" element={<VendorHistory />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
