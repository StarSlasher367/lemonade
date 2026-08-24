import React from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';
import { mockMessages } from '../data/mockData';
import { Bot, User } from 'lucide-react';

const ChatBox: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: theme.colors.background }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 style={{ 
          color: theme.colors.brand, 
          fontSize: '2.5rem', 
          fontWeight: 'normal',
          letterSpacing: '2px',
          marginBottom: '40px',
          marginTop: '20px'
        }}>
          CHAT-BOX
        </h1>
        
        <div style={{ 
          width: '80%', 
          maxWidth: '800px', 
          display: 'flex', 
          flexDirection: 'column', 
          flex: 1,
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', overflowY: 'auto', paddingBottom: '20px' }}>
            {mockMessages.map((msg) => {
              const isOwn = msg.isOwn;
              const isBot = msg.sender === 'system';

              return (
                <div key={msg.id} style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: isOwn ? 'flex-end' : 'flex-start',
                  gap: '15px'
                }}>
                  {/* Left Icon (if not own) */}
                  {!isOwn && (
                    <div style={{ paddingBottom: '5px' }}>
                      {isBot ? <Bot size={40} color="#444" /> : <User size={40} color="#444" />}
                    </div>
                  )}

                  {/* Message Bubble */}
                  <div style={{
                    backgroundColor: theme.colors.card,
                    padding: '20px 25px',
                    borderRadius: isOwn ? '20px 20px 0 20px' : '20px 20px 20px 0',
                    maxWidth: '70%',
                    fontSize: '1.2rem',
                    lineHeight: '1.5',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}>
                    {msg.text}
                  </div>

                  {/* Right Icon (if own) */}
                  {isOwn && (
                    <div style={{ paddingBottom: '5px' }}>
                      <User size={40} color="#444" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Input Box */}
          <div style={{ marginTop: '20px' }}>
            <input 
              type="text" 
              placeholder="Type your message..."
              style={{
                width: '100%',
                backgroundColor: theme.colors.card,
                border: 'none',
                padding: '20px 25px',
                fontSize: '1.2rem',
                outline: 'none',
                fontFamily: theme.fonts.primary,
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)' // using a slight shadow instead of border radius to match screenshot which shows a flat rectangle
              }}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChatBox;
