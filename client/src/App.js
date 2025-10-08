import React from 'react';
import Chatbot from './components/Chatbot';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Contact from './pages/Contact';
import Schedule from './pages/Schedule';
import Tests from './pages/Tests';

function App() {
  // Use location to conditionally render Navbar
  const location = useLocation();
  const hideNavbar = location.pathname === '/schedule';
  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
  {/* <Route path="/" element={<LandingPage />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="/contact" element={<Contact />} />
  <Route path="/schedule" element={<Schedule />} />
  <Route path="/tests" element={<Tests />} />
      </Routes>
  {location.pathname === '/dashboard' && <Chatbot />}
    </>
  );
}

export default App;
