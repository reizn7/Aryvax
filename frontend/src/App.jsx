import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MySessions from './pages/MySessions';
import Editor from './pages/Editor';
import Navbar from './components/Navbar';
import { isLoggedIn } from './utils/auth';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-sessions" element={isLoggedIn() ? <MySessions /> : <Navigate to="/login" />} />
        <Route path="/editor/:id?" element={isLoggedIn() ? <Editor /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}
