import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function JobDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    axios.get(`/api/jobs/${id}`).then(r => setJob(r.data));
  }, [id]);

  const apply = async () => {
    try {
      await axios.post('/api/applications', { job: id, coverLetter }, { headers: { Authorization: `Bearer ${token}` } });
      setMsg('Application submitted successfully!');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error applying');
    }
  };

  if (!job) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: '750px' }}>
      <h2>{job.title}</h2>
      <p style={{ color: '#555' }}>{job.company} — {job.location} — <strong>{job.type}</strong></p>
      {job.salary && <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>{job.salary}</p>}
      <p>{job.description}</p>
      {job.skills?.length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {job.skills.map(s => <span key={s} style={{ background: '#f0f0f0', padding: '0.2rem 0.7rem', borderRadius: '20px', fontSize: '0.85rem' }}>{s}</span>)}
        </div>
      )}
      {user?.role === 'jobseeker' && (
        <div>
          <textarea placeholder="Cover letter (optional)" value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
            style={{ width: '100%', height: '120px', padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '0.5rem' }} />
          <button onClick={apply} style={{ background: '#e94560', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}>Apply Now</button>
          {msg && <p style={{ color: msg.includes('success') ? 'green' : 'red', marginTop: '0.5rem' }}>{msg}</p>}
        </div>
      )}
    </div>
  );
}
