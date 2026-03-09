import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function PostJob() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', company: '', location: '', type: 'full-time', description: '', salary: '', skills: '' });

  const handleSubmit = async () => {
    const payload = { ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) };
    await axios.post('/api/jobs', payload, { headers: { Authorization: `Bearer ${token}` } });
    navigate('/');
  };

  const fields = [
    { key: 'title', placeholder: 'Job Title' },
    { key: 'company', placeholder: 'Company Name' },
    { key: 'location', placeholder: 'Location' },
    { key: 'salary', placeholder: 'Salary (e.g. PKR 80,000/month)' },
    { key: 'skills', placeholder: 'Required skills (comma separated)' },
  ];

  return (
    <div style={{ maxWidth: '600px' }}>
      <h2>Post a Job</h2>
      {fields.map(f => (
        <input key={f.key} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
          style={{ width: '100%', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
      ))}
      <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
        style={{ width: '100%', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }}>
        {['full-time', 'part-time', 'remote', 'internship'].map(t => <option key={t} value={t}>{t}</option>)}
      </select>
      <textarea placeholder="Job Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
        style={{ width: '100%', height: '120px', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
      <button onClick={handleSubmit} style={{ background: '#e94560', color: 'white', border: 'none', padding: '0.6rem 1.5rem', borderRadius: '4px', cursor: 'pointer', width: '100%' }}>Post Job</button>
    </div>
  );
}
