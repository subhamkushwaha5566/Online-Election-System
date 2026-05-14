import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Search, Filter, Plus, UserCircle } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

export default function Candidates({ user }) {
  const [elections, setElections] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterElection, setFilterElection] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newCandidate, setNewCandidate] = useState({ name: '', party: '', electionId: '' });

  useEffect(() => {
    loadElections();
  }, []);

  useEffect(() => {
    if (elections.length > 0) {
      loadAllCandidates();
    }
  }, [elections]);

  const loadElections = async () => {
    const res = await axios.get(`${API_URL}/elections`);
    setElections(res.data);
  };

  const loadAllCandidates = async () => {
    let allCands = [];
    for (const election of elections) {
      const res = await axios.get(`${API_URL}/elections/${election.id}/candidates`);
      const mapped = res.data.map(c => ({ ...c, electionTitle: election.title }));
      allCands = [...allCands, ...mapped];
    }
    setCandidates(allCands);
  };

  const addCandidate = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/elections/${newCandidate.electionId}/candidates`, newCandidate);
    setNewCandidate({ name: '', party: '', electionId: '' });
    setShowCreate(false);
    loadAllCandidates();
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = (c.name || '').toLowerCase().includes((searchTerm || '').toLowerCase()) || (c.party || '').toLowerCase().includes((searchTerm || '').toLowerCase());
    const matchesFilter = filterElection === 'All' || c.election?.id?.toString() === filterElection || c.electionId?.toString() === filterElection;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Candidates Directory</h2>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>
            <Plus size={18} /> {showCreate ? 'Close Form' : 'Add Candidate'}
          </button>
        )}
      </div>

      {showCreate && user?.role === 'ADMIN' && (
        <div className="card" style={{marginBottom: '2rem'}}>
          <h3 style={{fontWeight: 600, marginBottom: '1rem'}}>Add New Candidate</h3>
          <form onSubmit={addCandidate}>
            <div className="form-group">
              <select className="form-control" required value={newCandidate.electionId} onChange={e => setNewCandidate({...newCandidate, electionId: e.target.value})}>
                <option value="">Select Election</option>
                {elections.map(el => <option key={el.id} value={el.id}>{el.title}</option>)}
              </select>
            </div>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Candidate Name" required value={newCandidate.name} onChange={e => setNewCandidate({...newCandidate, name: e.target.value})} />
            </div>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Party Name" required value={newCandidate.party} onChange={e => setNewCandidate({...newCandidate, party: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary">Save Candidate</button>
          </form>
        </div>
      )}

      <div className="card" style={{marginBottom: '1.5rem', display: 'flex', gap: '1rem'}}>
        <div style={{position: 'relative', flex: 1}}>
          <Search size={18} color="var(--text-muted)" style={{position: 'absolute', top: '12px', left: '12px'}} />
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search candidates by name or party..." 
            style={{paddingLeft: '2.5rem'}}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div style={{position: 'relative', width: '300px'}}>
          <Filter size={18} color="var(--text-muted)" style={{position: 'absolute', top: '12px', left: '12px'}} />
          <select 
            className="form-control" 
            style={{paddingLeft: '2.5rem', appearance: 'none'}}
            value={filterElection}
            onChange={(e) => setFilterElection(e.target.value)}
          >
            <option value="All">All Elections</option>
            {elections.map(e => <option key={e.id} value={e.id.toString()}>{e.title}</option>)}
          </select>
        </div>
      </div>

      <div className="content-grid" style={{gridTemplateColumns: 'repeat(3, 1fr)'}}>
        {filteredCandidates.map(c => (
          <div key={c.id} className="card" style={{textAlign: 'center', padding: '2rem 1.5rem'}}>
            <UserCircle size={64} color="var(--primary)" style={{opacity: 0.8, marginBottom: '1rem'}} />
            <h3 style={{fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.25rem'}}>{c.name}</h3>
            <p style={{color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem'}}>{c.party}</p>
            <div style={{background: 'var(--bg-color)', padding: '0.5rem', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--text-muted)'}}>
              {c.electionTitle}
            </div>
          </div>
        ))}
      </div>
      {filteredCandidates.length === 0 && (
        <div style={{textAlign: 'center', padding: '3rem', color: 'var(--text-muted)'}}>
          <Users size={48} style={{opacity: 0.2, marginBottom: '1rem'}} />
          <p>No candidates found matching your search.</p>
        </div>
      )}
    </div>
  );
}
