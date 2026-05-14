import { useState, useEffect } from 'react';
import axios from 'axios';
import { Check } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

export default function Results() {
  const [elections, setElections] = useState([]);
  const [selectedElectionId, setSelectedElectionId] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadElections();
  }, []);

  useEffect(() => {
    if (selectedElectionId) {
      loadResults(selectedElectionId);
    } else {
      setResults(null);
    }
  }, [selectedElectionId]);

  const loadElections = async () => {
    const res = await axios.get(`${API_URL}/elections`);
    setElections(res.data);
    if (res.data.length > 0) {
      setSelectedElectionId(res.data[0].id);
    }
  };

  const loadResults = async (electionId) => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/results/${electionId}`);
      // Convert map { "Candidate A": 10, "Candidate B": 5 } to array of objects
      const totalVotes = Object.values(res.data).reduce((a, b) => a + b, 0);
      const resultsArray = Object.keys(res.data).map(name => ({
        name,
        votes: res.data[name],
        percentage: totalVotes > 0 ? ((res.data[name] / totalVotes) * 100).toFixed(2) : 0
      })).sort((a, b) => b.votes - a.votes); // Sort by highest votes

      setResults({
        candidates: resultsArray,
        totalVotes: totalVotes
      });
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Election Results</h2>
        <select 
          className="form-control" 
          style={{width: '250px'}} 
          value={selectedElectionId} 
          onChange={e => setSelectedElectionId(e.target.value)}
        >
          <option value="">Select Election</option>
          {elections.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}
        </select>
      </div>

      {loading && <p>Loading results...</p>}

      {!loading && results && (
        <div className="card">
          <div style={{background: 'var(--success-bg)', color: 'var(--success)', padding: '1rem', borderRadius: '8px', display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '2rem', fontSize: '0.9rem', fontWeight: 500}}>
            <Check size={18} /> Results fetched successfully.
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '2fr 3fr 1fr', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)'}}>
            <div>Candidate</div>
            <div>Votes</div>
            <div style={{textAlign: 'right'}}>Percentage</div>
          </div>

          <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem'}}>
            {results.candidates.map((c, idx) => (
              <div key={idx} style={{display: 'grid', gridTemplateColumns: '2fr 3fr 1fr', alignItems: 'center'}}>
                <div style={{fontWeight: 500}}>{c.name}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                  <div style={{flex: 1, background: 'var(--bg-color)', height: '10px', borderRadius: '5px', overflow: 'hidden'}}>
                    <div style={{background: colors[idx % colors.length], height: '100%', width: `${c.percentage}%`, borderRadius: '5px'}}></div>
                  </div>
                  <span style={{fontWeight: 600, width: '40px'}}>{c.votes}</span>
                </div>
                <div style={{textAlign: 'right', fontWeight: 600}}>{c.percentage}%</div>
              </div>
            ))}
            {results.candidates.length === 0 && <p style={{color: 'var(--text-muted)'}}>No votes have been cast yet.</p>}
          </div>

          <div className="dashboard-grid" style={{marginBottom: 0}}>
            <div style={{background: '#f1f5f9', padding: '1.5rem', borderRadius: '8px', textAlign: 'center'}}>
              <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 500}}>Total Votes Cast</p>
              <h3 style={{color: '#0f172a', fontSize: '1.5rem', fontWeight: 700}}>{results.totalVotes}</h3>
            </div>
            <div style={{background: 'var(--success-bg)', padding: '1.5rem', borderRadius: '8px', textAlign: 'center'}}>
              <p style={{color: 'var(--success)', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 500}}>Valid Votes</p>
              <h3 style={{color: '#166534', fontSize: '1.5rem', fontWeight: 700}}>{results.totalVotes}</h3>
            </div>
            <div style={{background: 'var(--danger-bg)', padding: '1.5rem', borderRadius: '8px', textAlign: 'center'}}>
              <p style={{color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 500}}>Invalid Votes</p>
              <h3 style={{color: '#991b1b', fontSize: '1.5rem', fontWeight: 700}}>0</h3>
            </div>
            <div style={{background: 'var(--warning-bg)', padding: '1.5rem', borderRadius: '8px', textAlign: 'center'}}>
              <p style={{color: 'var(--warning)', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 500}}>Voter Turnout</p>
              <h3 style={{color: '#9a3412', fontSize: '1.5rem', fontWeight: 700}}>--%</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
