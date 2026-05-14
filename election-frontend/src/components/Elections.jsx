import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Search, Filter, Plus } from 'lucide-react';

const API_URL = 'http://localhost:8080/api';

export default function Elections({ user }) {
  const [elections, setElections] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [showCreate, setShowCreate] = useState(false);
  const [newElection, setNewElection] = useState({ title: '', description: '', startDate: '', endDate: '' });

  useEffect(() => {
    loadElections();
  }, []);

  const loadElections = async () => {
    const res = await axios.get(`${API_URL}/elections`);
    setElections(res.data);
  };

  const createElection = async (e) => {
    e.preventDefault();
    await axios.post(`${API_URL}/elections`, newElection);
    setNewElection({ title: '', description: '', startDate: '', endDate: '' });
    setShowCreate(false);
    loadElections();
  };

  const getStatus = (election) => {
    const today = new Date();
    const start = new Date(election.startDate);
    const end = new Date(election.endDate);
    if (today < start) return { text: 'Upcoming', class: 'upcoming' };
    if (today > end) return { text: 'Completed', class: 'completed' };
    return { text: 'Active', class: 'active' };
  };

  const filteredElections = elections.filter(e => {
    const matchesSearch = (e.title || '').toLowerCase().includes((searchTerm || '').toLowerCase());
    const status = getStatus(e).text;
    const matchesFilter = filter === 'All' || status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h2>Elections Management</h2>
        {user?.role === 'ADMIN' && (
          <button className="btn btn-primary" onClick={() => setShowCreate(!showCreate)}>
            <Plus size={18} /> {showCreate ? 'Close Form' : 'Create Election'}
          </button>
        )}
      </div>

      {showCreate && user?.role === 'ADMIN' && (
        <div className="card" style={{marginBottom: '2rem'}}>
          <h3 style={{fontWeight: 600, marginBottom: '1rem'}}>Create New Election</h3>
          <form onSubmit={createElection}>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Election Title" required value={newElection.title} onChange={e => setNewElection({...newElection, title: e.target.value})} />
            </div>
            <div className="form-group">
              <input type="text" className="form-control" placeholder="Description" required value={newElection.description} onChange={e => setNewElection({...newElection, description: e.target.value})} />
            </div>
            <div style={{display: 'flex', gap: '1rem'}}>
              <div className="form-group" style={{flex: 1}}>
                <label style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>Start Date</label>
                <input type="date" className="form-control" required value={newElection.startDate} onChange={e => setNewElection({...newElection, startDate: e.target.value})} />
              </div>
              <div className="form-group" style={{flex: 1}}>
                <label style={{fontSize: '0.85rem', color: 'var(--text-muted)'}}>End Date</label>
                <input type="date" className="form-control" required value={newElection.endDate} onChange={e => setNewElection({...newElection, endDate: e.target.value})} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Save Election</button>
          </form>
        </div>
      )}

      <div className="card" style={{marginBottom: '1.5rem', display: 'flex', gap: '1rem'}}>
        <div style={{position: 'relative', flex: 1}}>
          <Search size={18} color="var(--text-muted)" style={{position: 'absolute', top: '12px', left: '12px'}} />
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search elections..." 
            style={{paddingLeft: '2.5rem'}}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div style={{position: 'relative', width: '200px'}}>
          <Filter size={18} color="var(--text-muted)" style={{position: 'absolute', top: '12px', left: '12px'}} />
          <select 
            className="form-control" 
            style={{paddingLeft: '2.5rem', appearance: 'none'}}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="content-grid">
        {filteredElections.map(e => {
          const status = getStatus(e);
          return (
            <div key={e.id} className="card">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem'}}>
                <div style={{display: 'flex', gap: '0.75rem'}}>
                  <div style={{padding: '10px', background: 'var(--info-bg)', borderRadius: '8px', color: 'var(--info)'}}>
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 style={{fontWeight: 600, fontSize: '1.1rem'}}>{e.title}</h3>
                    <p style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>{e.startDate} - {e.endDate}</p>
                  </div>
                </div>
                <span className={`badge ${status.class}`}>{status.text}</span>
              </div>
              <p style={{color: 'var(--text-main)', fontSize: '0.95rem', marginBottom: '1.5rem'}}>{e.description}</p>
            </div>
          );
        })}
      </div>
      {filteredElections.length === 0 && (
        <div style={{textAlign: 'center', padding: '3rem', color: 'var(--text-muted)'}}>
          <Calendar size={48} style={{opacity: 0.2, marginBottom: '1rem'}} />
          <p>No elections found matching your search.</p>
        </div>
      )}
    </div>
  );
}
