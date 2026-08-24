import React from 'react';
import { useNavigate } from 'react-router-dom';
import { theme } from '../theme';
import mandalaSvg from '../assets/mandala.svg';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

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
      position: 'relative'
    }}>
      <div style={{
        backgroundColor: 'rgba(245, 243, 231, 0.85)', // Semi-transparent overlay to match screenshot
        padding: '60px',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '500px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
      }}>
        <h1 style={{
          color: theme.colors.brand,
          fontSize: '2.5rem',
          marginBottom: '40px',
          fontWeight: 'normal',
          letterSpacing: '2px'
        }}>
          MANNRAKSHAK
        </h1>
        
        <form onSubmit={handleLogin} style={{ width: '100%' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '1.2rem' }}>username</label>
            <input 
              type="text" 
              style={{
                width: '100%',
                padding: '15px',
                backgroundColor: theme.colors.card,
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '40px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '1.2rem' }}>password</label>
            <input 
              type="password" 
              style={{
                width: '100%',
                padding: '15px',
                backgroundColor: theme.colors.card,
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
          </div>
          
          {/* Invisible button to allow enter to submit */}
          <button type="submit" style={{ display: 'none' }}>Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
