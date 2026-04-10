import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

// Components & Pages
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Home from './pages/Home';
import QuizView from './pages/QuizView';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import HowItWorks from './pages/HowItWorks';
import Settings from './pages/Settings';
import Support from './pages/Support';
import Footer from './components/Footer';
import About from './components/About';
import Docs from './components/Docs';
import Privacy from './components/Privacy';
import Terms from './components/Terms';
import AuthPage from './pages/AuthPage';

// --- NEW PAGES IMPORT ---
import Leaderboard from './pages/Leaderboard';
import Analytics from './pages/Analytics';
import Roadmap from './pages/Roadmap';

function App() {
  return (
    <Router>
      <div className="min-h-screen relative w-full">
        <Routes>
          {/* PUBLIC PAGES */}
          <Route path="/" element={<><Home /><Footer /></>} />
          <Route path="/about" element={<><About /><Footer /></>} />
          <Route path="/docs" element={<><Docs /><Footer /></>} />
          <Route path="/privacy" element={<><Privacy /><Footer /></>} />
          <Route path="/terms" element={<><Terms /><Footer /></>} />

          {/* AUTH PAGES */}
          <Route path="/sign-in/*" element={<AuthPage mode="signin" />} />
          <Route path="/sign-up/*" element={<AuthPage mode="signup" />} />
          
          {/* PROTECTED PAGES */}
          <Route
            path="/*"
            element={
              <>
                <SignedIn>
                  <div className="flex h-screen bg-[#020617] overflow-hidden relative z-10">
                    <Sidebar />
                    <div className="flex-1 flex flex-col min-w-0">
                      <Navbar />
                      <main className="flex-1 overflow-y-auto bg-[#020617]/50 flex flex-col">
                        <div className="flex-1 p-8">
                          <Routes>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/history" element={<History />} />
                            
                            {/* NEW ROUTES ADDED HERE */}
                            <Route path="/leaderboard" element={<Leaderboard />} />
                            <Route path="/analytics" element={<Analytics />} />
                            <Route path="/roadmap" element={<Roadmap />} />
                            
                            <Route path="/quiz/:id" element={<QuizView />} />
                            <Route path="/quiz-view" element={<QuizView />} /> 
                            
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/support" element={<Support />} />
                            <Route path="/features" element={<Features />} />
                            <Route path="/pricing" element={<Pricing />} />
                            <Route path="/how-it-works" element={<HowItWorks />} />
                            <Route path="*" element={<Navigate to="/dashboard" />} />
                          </Routes>
                        </div>
                        <Footer />
                      </main>
                    </div>
                  </div>
                </SignedIn>
                
                <SignedOut>
                  <RedirectToSignIn />
                </SignedOut>
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;