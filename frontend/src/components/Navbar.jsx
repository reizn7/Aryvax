import { Link, useNavigate } from 'react-router-dom';
import { isLoggedIn, removeToken } from '../utils/auth';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">Wellness</Link>

        <div className="nav-links">
          {isLoggedIn() && <Link to="/my-sessions">My Sessions</Link>}
          {isLoggedIn() && <Link to="/editor">Create Session</Link>}
          {isLoggedIn() ? (
            <button onClick={logout} className="nav-button">Logout</button>
          ) : (
            <Link to="/login" className="nav-button">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
