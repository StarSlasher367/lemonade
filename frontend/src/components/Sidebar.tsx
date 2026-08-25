import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { theme } from '../theme';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Alerts', path: '/alerts' },
    { name: 'Chat-box', path: '/chat' },
    { name: 'Checklist', path: '/checklist' },
    { name: 'Profile', path: '/profile' },
    { name: 'Logout', path: '/logout' },
  ];

  return (
    <div style={{
      width: '250px',
      backgroundColor: theme.colors.sidebar,
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      paddingTop: '60px',
    }}>
      {navItems.map((item) => (
        <Link 
          key={item.name} 
          to={item.path}
          className="nav-item"
          style={{
            color: theme.colors.textPrimary,
          }}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
};

export default Sidebar;
