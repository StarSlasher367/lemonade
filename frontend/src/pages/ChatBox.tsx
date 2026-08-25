import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';
import mockMessages from '../data/messagesData.json';
import { Bot, User } from 'lucide-react';

const ChatBox: React.FC = () => {
  type Message = { id: string | number; sender: string; text: string; isOwn: boolean; timestamp?: string };
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date().toISOString(),
      isOwn: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const apiMessages = messages.concat(userMessage).map((msg) => ({
        role: msg.sender === 'system' || msg.sender === 'bot' ? 'assistant' : 'user',
        content: msg.text,
      }));

      const response = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      const botMessage = {
        id: Date.now().toString() + '-bot',
        sender: 'system',
        text: data.response,
        timestamp: new Date().toISOString(),
        isOwn: false,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: theme.colors.background, overflow: 'hidden' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
        <h1 style={{ 
          color: theme.colors.brand, 
          fontSize: '2.5rem', 
          fontWeight: 'normal',
          letterSpacing: '2px',
          marginBottom: '20px',
          marginTop: '0'
        }}>
          CHAT-BOX
        </h1>
        
        <div style={{ 
          width: '100%', 
          maxWidth: '800px', 
          display: 'flex', 
          flexDirection: 'column', 
          flex: 1,
          justifyContent: 'flex-end',
          minHeight: 0
        }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', overflowY: 'auto', padding: '20px' }}>
            {messages.map((msg) => {
              const isOwn = msg.isOwn;
              const isBot = msg.sender === 'system' || msg.sender === 'bot';

              return (
                <div key={msg.id} style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: isOwn ? 'flex-end' : 'flex-start',
                  gap: '15px'
                }}>
                  {!isOwn && (
                    <div style={{ paddingBottom: '5px' }}>
                      {isBot ? <Bot size={40} color="#444" /> : <User size={40} color="#444" />}
                    </div>
                  )}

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

                  {isOwn && (
                    <div style={{ paddingBottom: '5px' }}>
                      <User size={40} color="#444" />
                    </div>
                  )}
                </div>
              );
            })}
            {isLoading && (
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                 <div style={{ paddingBottom: '5px' }}><Bot size={40} color="#444" /></div>
                 <div style={{ backgroundColor: theme.colors.card, padding: '20px 25px', borderRadius: '20px 20px 20px 0', fontSize: '1.2rem', color: '#888' }}>
                   Typing...
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1,
                backgroundColor: theme.colors.card,
                border: 'none',
                padding: '20px 25px',
                fontSize: '1.2rem',
                outline: 'none',
                fontFamily: theme.fonts.primary,
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                borderRadius: '8px'
              }}
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ChatBox;
