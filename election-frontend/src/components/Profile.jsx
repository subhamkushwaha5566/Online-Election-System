import React from 'react';
import { User, Mail, Shield, Award, Calendar, CheckCircle, Edit3 } from 'lucide-react';

export default function Profile({ user }) {
  // Mock join date
  const joinDate = "January 2024";

  return (
    <div style={{maxWidth: '800px', margin: '0 auto'}}>
      
      {/* Header Profile Card */}
      <div className="card" style={{padding: 0, overflow: 'hidden', marginBottom: '2rem'}}>
        <div style={{height: '150px', background: 'linear-gradient(135deg, var(--primary) 0%, #60a5fa 100%)', position: 'relative'}}>
          <button style={{position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500}}>
            <Edit3 size={16} /> Edit Profile
          </button>
        </div>
        
        <div style={{padding: '0 2rem 2rem', position: 'relative'}}>
          <div style={{
            width: '120px', height: '120px', borderRadius: '50%', background: 'var(--card-bg)', 
            border: '4px solid var(--card-bg)', marginTop: '-60px', marginBottom: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{
              width: '100%', height: '100%', borderRadius: '50%', background: 'var(--info-bg)', color: 'var(--primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 700
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
          
          <div>
            <h2 style={{fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--text-main)'}}>
              {user.name}
            </h2>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)', marginBottom: '1rem'}}>
              <span style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}><Mail size={16} /> {user.email}</span>
              <span style={{display: 'flex', alignItems: 'center', gap: '0.25rem'}}><Calendar size={16} /> Joined {joinDate}</span>
            </div>
            <div style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', background: user.role === 'ADMIN' ? '#fef08a' : 'var(--success-bg)', color: user.role === 'ADMIN' ? '#854d0e' : 'var(--success)', borderRadius: '20px', fontWeight: 600, fontSize: '0.85rem'}}>
              {user.role === 'ADMIN' ? <Award size={16} /> : <CheckCircle size={16} />} 
              {user.role === 'ADMIN' ? 'System Administrator' : 'Verified Voter'}
            </div>
          </div>
        </div>
      </div>

      <div className="content-grid">
        {/* Account Details */}
        <div className="card">
          <h3 style={{fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem'}}>
            <User size={20} color="var(--primary)" /> Personal Information
          </h3>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            <div>
              <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem'}}>Full Name</p>
              <p style={{fontWeight: 500, color: 'var(--text-main)'}}>{user.name}</p>
            </div>
            <div>
              <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem'}}>Email Address</p>
              <p style={{fontWeight: 500, color: 'var(--text-main)'}}>{user.email}</p>
            </div>
            <div>
              <p style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '0.25rem'}}>Voter ID</p>
              <p style={{fontWeight: 500, color: 'var(--text-main)', fontFamily: 'monospace'}}>VTR-{10000 + user.id}</p>
            </div>
          </div>
        </div>

        {/* Security Overview */}
        <div className="card">
          <h3 style={{fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem'}}>
            <Shield size={20} color="var(--primary)" /> Security
          </h3>
          
          <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px'}}>
              <div>
                <p style={{fontWeight: 500}}>Password</p>
                <p style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Last changed 3 months ago</p>
              </div>
              <button className="btn" style={{border: '1px solid var(--border-color)', background: 'var(--card-bg)'}}>Update</button>
            </div>
            
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--bg-color)', borderRadius: '8px'}}>
              <div>
                <p style={{fontWeight: 500}}>2-Factor Auth</p>
                <p style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>Not enabled</p>
              </div>
              <button className="btn" style={{border: '1px solid var(--border-color)', background: 'var(--card-bg)'}}>Enable</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
