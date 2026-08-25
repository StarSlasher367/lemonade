import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { theme } from '../theme';
import { CheckCircle2, Circle } from 'lucide-react';
import initialTasks from '../data/checklistData.json';

type Task = {
  id: string;
  label: string;
  completed: boolean;
};

type ChecklistCategory = 'Daily' | 'Monthly' | 'Yearly';


const Checklist: React.FC = () => {
  const [tasks, setTasks] = useState<Record<ChecklistCategory, Task[]>>(initialTasks);
  const [activeTab, setActiveTab] = useState<ChecklistCategory>('Daily');

  const toggleTask = (category: ChecklistCategory, id: string) => {
    setTasks(prev => ({
      ...prev,
      [category]: prev[category].map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  const tabs: ChecklistCategory[] = ['Daily', 'Monthly', 'Yearly'];

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: theme.colors.background, overflow: 'hidden' }}>
      <Sidebar />
      <div style={{ flex: 1, padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
        <h1 style={{ 
          color: theme.colors.brand, 
          fontSize: '2.5rem', 
          fontWeight: 'normal',
          letterSpacing: '2px',
          marginBottom: '40px',
          marginTop: '0'
        }}>
          CHECKLIST
        </h1>
        
        <div style={{ 
          width: '100%', 
          maxWidth: '800px', 
          display: 'flex', 
          flexDirection: 'column',
          backgroundColor: theme.colors.card,
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
          overflow: 'hidden',
          flex: 1
        }}>
          
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: `1px solid ${theme.colors.border || '#e0e0e0'}` }}>
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  flex: 1,
                  padding: '20px',
                  backgroundColor: activeTab === tab ? 'rgba(0,0,0,0.02)' : 'transparent',
                  border: 'none',
                  borderBottom: activeTab === tab ? `3px solid ${theme.colors.brand}` : '3px solid transparent',
                  fontSize: '1.2rem',
                  fontWeight: activeTab === tab ? 'bold' : 'normal',
                  color: activeTab === tab ? theme.colors.brand : theme.colors.textPrimary,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: theme.fonts.primary,
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* List content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '30px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {tasks[activeTab].map(task => (
                <div 
                  key={task.id} 
                  onClick={() => toggleTask(activeTab, task.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px',
                    padding: '20px',
                    backgroundColor: theme.colors.background,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'transform 0.1s',
                    opacity: task.completed ? 0.7 : 1
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <div style={{ color: task.completed ? theme.colors.brand : '#ccc', display: 'flex', alignItems: 'center' }}>
                    {task.completed ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                  </div>
                  <span style={{
                    fontSize: '1.2rem',
                    color: theme.colors.textPrimary,
                    textDecoration: task.completed ? 'line-through' : 'none',
                    transition: 'all 0.2s'
                  }}>
                    {task.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Checklist;
