import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Events from './pages/Events';
import Login from './pages/Login';
import Signup from './pages/Signup';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import Dashboard from './pages/Dashboard';
import ManageAttendees from './pages/ManageAttendees';
import CheckIn from './pages/CheckIn';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/explore" element={<Events />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/event/:slug" element={<EventDetails />} />
              <Route path="/create-event" element={<CreateEvent />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/manage-attendees/:eventId" element={<ManageAttendees />} />
              <Route path="/check-in" element={<CheckIn />} />
              <Route path="/profile" element={<Profile />} />
              
              {/* Optional profile / catch-all routes? */}
              <Route path="*" element={<div style={{ textAlign: 'center', color: 'white', padding: '100px' }}>404 - Page Not Found</div>} />
            </Routes>
          </main>
          
          <footer style={{ padding: '60px 0', borderTop: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-secondary)' }}>
             <p>© 2026 Evently Platform. All rights reserved.</p>
             <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '16px' }}>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Help Center</a>
             </div>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
