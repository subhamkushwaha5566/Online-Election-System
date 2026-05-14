import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Vote, Users, Calendar, BarChart3, User, Settings, LogOut, Bell } from 'lucide-react';

export default function MainLayout({ user, setUser, children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    setUser(null);
    navigate('/auth');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: user?.role === 'ADMIN' ? '/admin' : '/dashboard' },
    { name: 'Elections', icon: Calendar, path: '/elections' },
    { name: 'Candidates', icon: Users, path: '/candidates' },
    { name: 'Results', icon: BarChart3, path: '/results' },
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <div className="layout-wrapper">
      <aside className="sidebar">
        <div className="sidebar-header">
          <Vote size={28} color="#3b82f6" />
          <span>ONLINE ELECTION SYSTEM</span>
        </div>
        <nav className="sidebar-nav">
          {menuItems.map((item, idx) => (
            <button 
              key={idx} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <item.icon size={20} />
              {item.name}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="nav-item" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      <main className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <h2>{menuItems.find(m => m.path === location.pathname)?.name || 'Dashboard'}</h2>
          </div>
          <div className="topbar-right">
            <Bell size={20} color="#64748b" style={{cursor: 'pointer'}} />
            <div className="user-profile">
              <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
              <div>
                <div style={{fontSize: '0.9rem', fontWeight: 600}}>{user?.name}</div>
                <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{user?.role}</div>
              </div>
            </div>
          </div>
        </header>
        <div className="page-content">
          {children}
        </div>
      </main>
    </div>
  );
}
