import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyOTP from './pages/VerifyOTP';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Attendance from './pages/Attendance';
import Marks from './pages/Marks';
import Chat from './pages/Chat';
import StudentProfile from './pages/StudentProfile';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { useEffect, useState } from 'react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('access_token'));
  const [userRole, setUserRole] = useState(localStorage.getItem('user_role') || '');

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!localStorage.getItem('access_token'));
      setUserRole(localStorage.getItem('user_role') || '');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const ProtectedRoute = ({ children, allowedRoles }) => {
    const isAuth = !!localStorage.getItem('access_token');
    const role = localStorage.getItem('user_role');
    
    if (!isAuth) {
      return <Navigate to="/" />;
    }
    
    if (allowedRoles && !allowedRoles.includes(role)) {
      return <Navigate to="/dashboard" />;
    }
    
    return (
      <>
        <Navbar />
        <div className="container-fluid">
          <div className="row">
            <Sidebar role={role} />
            <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 mt-4">
              {children}
            </main>
          </div>
        </div>
      </>
    );
  };

  return (
    <Router>
      <ToastContainer position="top-right" />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/students" element={
          <ProtectedRoute allowedRoles={['admin', 'teacher']}>
            <Students />
          </ProtectedRoute>
        } />
        
        <Route path="/teachers" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Teachers />
          </ProtectedRoute>
        } />
        
        <Route path="/attendance" element={
          <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
            <Attendance />
          </ProtectedRoute>
        } />

        <Route path="/marks" element={
          <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
            <Marks />
          </ProtectedRoute>
        } />

        <Route path="/chat" element={
          <ProtectedRoute allowedRoles={['admin', 'teacher', 'student']}>
            <Chat />
          </ProtectedRoute>
        } />

        <Route path="/student-profile" element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentProfile />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
