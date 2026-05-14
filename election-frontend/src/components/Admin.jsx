import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Users, CheckCircle, TrendingUp, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const API_URL = 'http://localhost:8080/api';

export default function Admin() {
  const [elections, setElections] = useState([]);
  const [stats, setStats] = useState({ totalElections: 0, totalVoters: 0, totalVotes: 0 });

  useEffect(() => {
    loadElections();
    loadStats();
  }, []);

  const loadElections = async () => {
    const res = await axios.get(`${API_URL}/elections`);
    setElections(res.data);
  };

  const loadStats = async () => {
    try {
      const res = await axios.get(`${API_URL}/stats`);
      setStats(res.data);
    } catch (e) {
      console.log('Error loading stats', e);
    }
  };

  const getStatus = (election) => {
    const today = new Date();
    const start = new Date(election.startDate);
    const end = new Date(election.endDate);
    if (today < start) return { text: 'Upcoming', class: 'upcoming' };
    if (today > end) return { text: 'Completed', class: 'completed' };
    return { text: 'Active', class: 'active' };
  };

  // Mock data for the chart since backend doesn't store vote timestamps yet
  const chartData = [
    { name: 'Mon', votes: 100 },
    { name: 'Tue', votes: 170 },
    { name: 'Wed', votes: 200 },
    { name: 'Thu', votes: 380 },
    { name: 'Fri', votes: 300 },
    { name: 'Sat', votes: 230 },
    { name: 'Sun', votes: 50 },
  ];

  return (
    <div>
      <div style={{marginBottom: '1rem'}}>
        <h2>Welcome, Admin</h2>
        <p style={{color: 'var(--text-muted)'}}>Manage elections and monitor voting activities.</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><Calendar size={24} /></div>
          <div className="stat-info">
            <h3>{stats.totalElections || elections.length}</h3>
            <p>Total Elections</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><Users size={24} /></div>
          <div className="stat-info">
            <h3>{stats.totalVoters}</h3>
            <p>Total Voters</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><CheckCircle size={24} /></div>
          <div className="stat-info">
            <h3>{stats.totalVotes}</h3>
            <p>Total Votes Cast</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><TrendingUp size={24} /></div>
          <div className="stat-info">
            <h3>{stats.totalVoters > 0 ? ((stats.totalVotes / stats.totalVoters) * 100).toFixed(2) : '0.00'}%</h3>
            <p>Voter Turnout</p>
          </div>
        </div>
      </div>

      <div className="content-grid">
        <div className="card">
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
            <h3 style={{fontWeight: 600}}>Recent Elections</h3>
            <span style={{color: 'var(--primary)', fontSize: '0.875rem', cursor: 'pointer', fontWeight: 500}}>View all</span>
          </div>
          <div>
            {elections.slice(0, 5).map(e => {
              const status = getStatus(e);
              return (
                <div key={e.id} className="list-item">
                  <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                    <div style={{padding: '10px', background: 'var(--bg-color)', borderRadius: '8px', color: 'var(--text-muted)'}}>
                      <Calendar size={20} />
                    </div>
                    <div>
                      <h4 style={{fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem'}}>{e.title}</h4>
                      <p style={{color: 'var(--text-muted)', fontSize: '0.8rem'}}>{e.startDate} - {e.endDate}</p>
                    </div>
                  </div>
                  <span className={`badge ${status.class}`}>{status.text}</span>
                </div>
              );
            })}
            {elections.length === 0 && <p style={{color: 'var(--text-muted)'}}>No elections found.</p>}
          </div>
        </div>

        <div className="card">
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
            <h3 style={{fontWeight: 600}}>Vote Statistics</h3>
            <span style={{color: 'var(--text-muted)', fontSize: '0.875rem'}}>This Week</span>
          </div>
          <div style={{width: '100%', height: '250px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                <Tooltip />
                <Line type="monotone" dataKey="votes" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

    </div>
  );
}
