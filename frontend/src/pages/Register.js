import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'jobseeker' });
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await register(form.name, form.email, form.password, form.role);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>
      <h2>Register</h2>
      {['name', 'email', 'password'].map(f => (
        <input key={f} placeholder={f.charAt(0).toUpperCase() + f.slice(1)} type={f === 'password' ? 'password' : 'text'}
          value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
          style={{ width: '100%', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }} />
      ))}
      <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
        style={{ width: '100%', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '4px', border: '1px solid #ccc' }}>
        <option value="jobseeker">Job Seeker</option>
        <option value="employer">Employer</option>
      </select>
      <button onClick={handleSubmit} style={{ background: '#e94560', color: 'white', border: 'none', padding: '0.6rem', borderRadius: '4px', cursor: 'pointer', width: '100%' }}>Register</button>
    </div>
  );
}

export default Register;
