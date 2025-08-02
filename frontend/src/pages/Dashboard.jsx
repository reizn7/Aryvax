import { useEffect, useState } from 'react';
import axios from 'axios';
import SessionCard from '../components/SessionCard';
import './Dashboard.css';

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/sessions')
      .then(res => setSessions(res.data))
      .catch(() => setError('Failed to load sessions. Please try again later.'));
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">🧘 Wellness Sessions</h2>
      <hr />
      {error && <p className="error-message">{error}</p>}
      <div className="session-list">
        {sessions.map(session => (
          <SessionCard key={session._id} session={session} />
        ))}
      </div>
    </div>
  );
}
