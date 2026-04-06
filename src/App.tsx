import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import Tutors from './pages/Tutors';
import Subjects from './pages/Subjects';
import PricingPage from './pages/PricingPage';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Public Routes with Navbar/Footer */}
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <main className="flex-grow">
                  <AnimatePresence mode="wait">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/how-it-works" element={<HowItWorks />} />
                      <Route path="/tutors" element={<Tutors />} />
                      <Route path="/subjects" element={<Subjects />} />
                      <Route path="/pricing" element={<PricingPage />} />
                      <Route path="/login" element={<Auth type="login" />} />
                      <Route path="/signup" element={<Auth type="signup" />} />
                    </Routes>
                  </AnimatePresence>
                </main>
                <Footer />
              </>
            }
          />

          {/* Dashboard Routes (No Navbar/Footer) */}
          <Route path="/dashboard/*" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
