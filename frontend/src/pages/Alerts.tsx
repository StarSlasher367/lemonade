import React from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';
import mockAlerts from '../data/alertsData.json';

const Alerts: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: theme.colors.background }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 style={{ 
          color: theme.colors.brand, 
          fontSize: '2.5rem', 
          fontWeight: 'normal',
          letterSpacing: '2px',
          marginBottom: '60px',
          marginTop: '20px'
        }}>
          ALERTS
        </h1>
        
        <div style={{ width: '80%', maxWidth: '800px' }}>
          {mockAlerts.map((alert, index) => (
            <div key={index} style={{
              backgroundColor: theme.colors.card,
              padding: '25px 40px',
              borderRadius: '24px',
              marginBottom: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '1.4rem' }}>Case #{alert.id}</span>
              <span style={{ fontSize: '1.2rem', color: theme.colors.textSecondary }}>{alert.timeAgo}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Alerts;
