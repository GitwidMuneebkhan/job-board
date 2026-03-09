import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    axios.get(`/api/jobs?search=${search}&type=${type}`)
      .then(r => setJobs(r.data))
      .catch(console.error);
  }, [search, type]);

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>Find Your Next Job</h2>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <input placeholder="Search jobs..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }} />
        <select value={type} onChange={e => setType(e.target.value)}
          style={{ padding: '0.6rem', borderRadius: '4px', border: '1px solid #ccc' }}>
          <option value="">All Types</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="remote">Remote</option>
          <option value="internship">Internship</option>
        </select>
      </div>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {jobs.map(job => (
          <Link key={job._id} to={`/jobs/${job._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '1.2rem', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{job.title}</h3>
                <span style={{ background: '#e8f4fd', color: '#1a73e8', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem' }}>{job.type}</span>
              </div>
              <p style={{ color: '#555', margin: '0.4rem 0' }}>{job.company} — {job.location}</p>
              {job.salary && <p style={{ color: '#2ecc71', fontWeight: 'bold', margin: 0 }}>{job.salary}</p>}
            </div>
          </Link>
        ))}
        {jobs.length === 0 && <p style={{ color: '#888' }}>No jobs found.</p>}
      </div>
    </div>
  );
}
