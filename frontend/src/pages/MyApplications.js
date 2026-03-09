import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const statusColors = { pending: '#f39c12', reviewed: '#3498db', accepted: '#2ecc71', rejected: '#e74c3c' };

export default function MyApplications() {
  const { token } = useAuth();
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios.get('/api/applications/mine', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => setApps(r.data));
  }, [token]);

  return (
    <div>
      <h2>My Applications</h2>
      {apps.length === 0 && <p style={{ color: '#888' }}>No applications yet.</p>}
      <div style={{ display: 'grid', gap: '1rem' }}>
        {apps.map(app => (
          <div key={app._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1rem', background: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ margin: 0 }}>{app.job?.title}</h3>
              <span style={{ background: statusColors[app.status], color: 'white', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{app.status}</span>
            </div>
            <p style={{ color: '#555', margin: '0.3rem 0' }}>{app.job?.company} — {app.job?.location}</p>
            <p style={{ fontSize: '0.8rem', color: '#888' }}>Applied: {new Date(app.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
