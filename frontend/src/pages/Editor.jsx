import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { getToken } from '../utils/auth';

export default function Editor() {
  const { id } = useParams();
  const [session, setSession] = useState({ title: '', tags: '', json_file_url: '' });
  const [timeoutId, setTimeoutId] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/api/my-sessions/${id}`, {
        headers: { Authorization: getToken() }
      }).then(res => {
        const { title, tags, json_file_url } = res.data;
        setSession({ title, tags: tags.join(','), json_file_url });
      });
    }
  }, [id]);

  const autoSave = () => {
    clearTimeout(timeoutId);
    const newTimeout = setTimeout(() => {
      axios.post('http://localhost:5000/api/my-sessions/save-draft', {
        id,
        ...session,
        tags: session.tags.split(',').map(t => t.trim())
      }, {
        headers: { Authorization: getToken() }
      }).then(() => {
        console.log('Auto-saved');
      });
    }, 5000);
    setTimeoutId(newTimeout);
  };

  const handleChange = (field, value) => {
    setSession(prev => ({ ...prev, [field]: value }));
    autoSave();
  };

  const publish = () => {
    axios.post('http://localhost:5000/api/my-sessions/publish', { id }, {
      headers: { Authorization: getToken() }
    }).then(() => alert('Published'));
  };

  return (
    <div>
      <h2>{id ? 'Edit Session' : 'New Session'}</h2>
      <input placeholder="Title" value={session.title} onChange={e => handleChange('title', e.target.value)} />
      <input placeholder="Tags (comma-separated)" value={session.tags} onChange={e => handleChange('tags', e.target.value)} />
      <input placeholder="JSON File URL" value={session.json_file_url} onChange={e => handleChange('json_file_url', e.target.value)} />
      <button onClick={publish}>Publish</button>
    </div>
  );
}
