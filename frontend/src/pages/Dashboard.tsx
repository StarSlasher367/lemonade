import React from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';

const Dashboard: React.FC = () => {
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
          DASHBOARD
        </h1>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '40px',
          width: '80%',
          maxWidth: '800px'
        }}>
          {/* Card 1 */}
          <div style={{
            backgroundColor: theme.colors.card,
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'normal' }}>Total Cases</h2>
            <p style={{ fontSize: '4rem', margin: 0 }}>1,564</p>
          </div>
          
          {/* Card 2 */}
          <div style={{
            backgroundColor: theme.colors.card,
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'normal' }}>High-Risk Cases</h2>
            <p style={{ fontSize: '4rem', margin: 0 }}>154</p>
          </div>
          
          {/* Card 3 */}
          <div style={{
            backgroundColor: theme.colors.card,
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'normal' }}>Today's Check-Ins</h2>
            <p style={{ fontSize: '4rem', margin: 0 }}>65</p>
          </div>
          
          {/* Card 4 */}
          <div style={{
            backgroundColor: theme.colors.card,
            padding: '30px',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '15px', fontWeight: 'normal' }}>Resolved Cases</h2>
            <p style={{ fontSize: '4rem', margin: 0 }}>489</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
