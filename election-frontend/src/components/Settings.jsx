import React from 'react';

export default function Settings() {
  return (
    <div className="card" style={{maxWidth: '600px', margin: '0 auto'}}>
      <h2 style={{marginBottom: '1.5rem'}}>Account Settings</h2>
      <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Manage your account preferences and notification settings.</p>
      
      <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)'}}>
          <div>
            <h4 style={{fontWeight: 600}}>Email Notifications</h4>
            <p style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Receive emails about new elections.</p>
          </div>
          <input type="checkbox" style={{width: '20px', height: '20px', accentColor: 'var(--primary)'}} defaultChecked />
        </div>
        
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)'}}>
          <div>
            <h4 style={{fontWeight: 600}}>Two-Factor Authentication</h4>
            <p style={{color: 'var(--text-muted)', fontSize: '0.85rem'}}>Add an extra layer of security.</p>
          </div>
          <button className="btn" style={{background: 'var(--bg-color)', border: '1px solid var(--border-color)'}}>Enable</button>
        </div>
        
        <div>
          <button className="btn btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
