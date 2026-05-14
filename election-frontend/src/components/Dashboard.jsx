import { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle2, Vote as VoteIcon, ArrowLeft, Search } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

export default function Dashboard({ user }) {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadElections();
  }, []);

  const loadElections = async () => {
    const res = await axios.get(`${API_URL}/elections`);
    setElections(res.data);
  };

  const getStatus = (election) => {
    const today = new Date();
    const start = new Date(election.startDate);
    const end = new Date(election.endDate);
    if (today < start) return 'Upcoming';
    if (today > end) return 'Completed';
    return 'Active';
  };

  const activeElections = elections.filter(e => getStatus(e) === 'Active' && (e.title || '').toLowerCase().includes((searchTerm || '').toLowerCase()));
  const completedElections = elections.filter(e => getStatus(e) === 'Completed');

  const viewElection = async (election) => {
    setSelectedElection(election);
    const res = await axios.get(`${API_URL}/elections/${election.id}/candidates`);
    setCandidates(res.data);
    setSelectedCandidate(null);
  };

  const castVote = async () => {
    if (!selectedCandidate) return alert('Please select a candidate first.');
    try {
      await axios.post(`${API_URL}/votes`, {
        userId: user.id,
        electionId: selectedElection.id,
        candidateId: selectedCandidate
      });
      alert('Vote cast successfully!');
      setSelectedElection(null);
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || 'You may have already voted in this election.'));
      setSelectedElection(null);
    }
  };

  if (selectedElection) {
    return (
      <div className="card" style={{maxWidth: '600px', margin: '0 auto'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', color: 'var(--text-muted)', marginBottom: '1.5rem'}} onClick={() => setSelectedElection(null)}>
          <ArrowLeft size={20} />
          <span style={{fontWeight: 500}}>Back to Dashboard</span>
        </div>
        
        <div style={{marginBottom: '2rem'}}>
          <h2 style={{fontWeight: 700, fontSize: '1.5rem', marginBottom: '0.5rem'}}>{selectedElection.title}</h2>
          <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>{selectedElection.startDate} - {selectedElection.endDate}</p>
        </div>

        <h3 style={{fontWeight: 600, marginBottom: '1rem', fontSize: '1.1rem'}}>Select Candidate</h3>
        <p style={{color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem'}}>Choose the candidate you want to vote for.</p>

        <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem'}}>
          {candidates.map(c => (
            <label key={c.id} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', border: `1px solid ${selectedCandidate === c.id ? 'var(--primary)' : 'var(--border-color)'}`, borderRadius: '8px', cursor: 'pointer', background: selectedCandidate === c.id ? 'var(--info-bg)' : 'transparent', transition: 'all 0.2s'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                <input 
                  type="radio" 
                  name="candidate" 
                  value={c.id} 
                  checked={selectedCandidate === c.id} 
                  onChange={() => setSelectedCandidate(c.id)} 
                  style={{width: '18px', height: '18px', accentColor: 'var(--primary)'}}
                />
                <div>
                  <h4 style={{fontWeight: 600, fontSize: '1rem'}}>{c.name}</h4>
                  <p style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>{c.party}</p>
                </div>
              </div>
            </label>
          ))}
          {candidates.length === 0 && <p style={{color: 'var(--text-muted)'}}>No candidates available for this election yet.</p>}
        </div>

        <button 
          className="btn btn-success" 
          style={{width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 600}} 
          onClick={castVote}
          disabled={!selectedCandidate}
        >
          Cast Vote
        </button>
      </div>
    );
  }

  return (
    <div>
      <div style={{marginBottom: '1.5rem'}}>
        <h2>Welcome, {user.name}</h2>
      </div>

      <div style={{background: 'var(--success-bg)', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '2rem'}}>
        <CheckCircle2 size={24} color="var(--success)" style={{marginTop: '2px'}} />
        <div>
          <h4 style={{color: '#166534', fontWeight: 600, marginBottom: '0.25rem'}}>You are eligible to vote.</h4>
          <p style={{color: '#15803d', fontSize: '0.9rem'}}>Make your vote count! Select an active election below to participate.</p>
        </div>
      </div>

      <div className="content-grid">
        <div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
            <h3 style={{fontWeight: 600}}>Active Elections</h3>
            <div style={{position: 'relative', width: '200px'}}>
              <Search size={16} color="var(--text-muted)" style={{position: 'absolute', top: '10px', left: '10px'}} />
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search..." 
                style={{paddingLeft: '2.2rem', padding: '0.5rem 1rem 0.5rem 2.2rem', fontSize: '0.85rem'}}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          {activeElections.map(e => (
            <div key={e.id} className="card" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
              <div>
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem'}}>
                  <h4 style={{fontWeight: 600, fontSize: '1.1rem'}}>{e.title}</h4>
                  <span className="badge active">Active</span>
                </div>
                <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem'}}>{e.startDate} - {e.endDate}</p>
                <button className="btn btn-success" onClick={() => viewElection(e)}>Vote Now</button>
              </div>
              <div style={{opacity: 0.1}}>
                <VoteIcon size={80} />
              </div>
            </div>
          ))}
          {activeElections.length === 0 && (
            <div className="card"><p style={{color: 'var(--text-muted)'}}>No active elections at the moment.</p></div>
          )}
        </div>

        <div>
          <h3 style={{fontWeight: 600, marginBottom: '1rem'}}>Completed Elections</h3>
          {completedElections.map(e => (
            <div key={e.id} className="card" style={{marginBottom: '1rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                <h4 style={{fontWeight: 600}}>{e.title}</h4>
                <span className="badge completed">Completed</span>
              </div>
              <p style={{color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem'}}>{e.startDate} - {e.endDate}</p>
              <button className="btn" style={{background: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-color)', width: '100%', fontSize: '0.9rem'}}>View Results</button>
            </div>
          ))}
          {completedElections.length === 0 && (
            <div className="card"><p style={{color: 'var(--text-muted)'}}>No completed elections.</p></div>
          )}
        </div>
      </div>
    </div>
  );
}
