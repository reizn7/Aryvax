import { useEffect, useState } from 'react';
import axios from 'axios';
import { getToken } from '../utils/auth';
import { Link } from 'react-router-dom';

export default function MySessions() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/my-sessions', {
      headers: { Authorization: getToken() }
    })
    .then(res => setSessions(res.data))
    .catch(() => alert('Error fetching sessions'));
  }, []);

  return (
    <div>
      <h2>My Sessions</h2>
      {sessions.map(s => (
        <div key={s._id}>
          <h3>{s.title}</h3>
          <Link to={`/editor/${s._id}`}>Edit</Link>
          <p>Status: {s.status}</p>
        </div>
      ))}
    </div>
  );
}
