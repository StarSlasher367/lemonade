import React from 'react';
import { theme } from '../theme';
import mandalaSvg from '../assets/mandala.svg';

const Logout: React.FC = () => {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      backgroundImage: `url(${mandalaSvg})`,
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
    }}>
      <div style={{
        backgroundColor: 'rgba(245, 243, 231, 0.85)',
        padding: '40px 80px',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: 'normal',
          color: theme.colors.textPrimary
        }}>
          You have successfully logged out!
        </h2>
      </div>
    </div>
  );
};

export default Logout;
