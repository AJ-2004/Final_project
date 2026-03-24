import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import HandwritingUpload from './pages/HandwritingUpload';
import ReadingTest from './pages/ReadingTest';
import AnalysisProgress from './pages/AnalysisProgress';
import Results from './pages/Results';
import VisualMemoryGame from './pages/games/VisualMemoryGame';
import SpellingGame from './pages/games/SpellingGame';
import PhonologyGame from './pages/games/PhonologyGame';
import DiagnosisSummary from './pages/games/DiagnosisSummary';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<About />} />

              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
              <Route path="/upload-handwriting" element={
                <ProtectedRoute>
                  <HandwritingUpload />
                </ProtectedRoute>
              } />
              <Route path="/reading-test" element={
                <ProtectedRoute>
                  <ReadingTest />
                </ProtectedRoute>
              } />
              <Route path="/analysis" element={
                <ProtectedRoute>
                  <AnalysisProgress />
                </ProtectedRoute>
              } />
              <Route path="/results" element={
                <ProtectedRoute>
                  <Results />
                </ProtectedRoute>
              } />

              {/* Games Routes */}
              <Route path="/games/memory" element={
                <ProtectedRoute>
                  <VisualMemoryGame />
                </ProtectedRoute>
              } />
              <Route path="/games/spelling" element={
                <ProtectedRoute>
                  <SpellingGame />
                </ProtectedRoute>
              } />
              <Route path="/games/phonology" element={
                <ProtectedRoute>
                  <PhonologyGame />
                </ProtectedRoute>
              } />
              <Route path="/games/diagnosis" element={
                <ProtectedRoute>
                  <DiagnosisSummary />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer style={{ textAlign: 'center', padding: '20px', backgroundColor: '#e0e0e0', marginTop: 'auto' }}>
            <p>© 2026 DysDiTect. All rights reserved.</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
