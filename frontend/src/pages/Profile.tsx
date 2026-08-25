import React from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';
import mockProfile from '../data/profileData.json';
import { User } from 'lucide-react';

const Profile: React.FC = () => {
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
          PROFILE
        </h1>
        
        <div style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '60px',
          width: '80%',
          maxWidth: '800px',
        }}>
          
          {/* Details Card */}
          <div style={{
            flex: 1,
            backgroundColor: theme.colors.card,
            padding: '40px 50px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '25px',
            fontSize: '1.4rem'
          }}>
            <div>Name: {mockProfile.name}</div>
            <div>Email: {mockProfile.email}</div>
            <div>Mobile Number: {mockProfile.mobile}</div>
            <div>Role: {mockProfile.role}</div>
          </div>

          {/* Icon & Edit Button */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
            <User size={120} color="#444" />
            <button style={{
              backgroundColor: theme.colors.sidebar, // yellow background
              border: 'none',
              padding: '15px 30px',
              fontSize: '1.1rem',
              cursor: 'pointer',
              fontFamily: theme.fonts.primary,
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
              transition: 'background-color 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e5cc6e'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = theme.colors.sidebar}
            >
              Edit Profile
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
