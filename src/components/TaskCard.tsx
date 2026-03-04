// src/components/TaskCard.tsx

import type { Task, TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (taskId: string, newStatus: TaskStatus) => void;
}

export const TaskCard = ({ task, onUpdateStatus }: TaskCardProps) => {
  // Simple helper to color-code priorities
  const priorityColor = task.priority === 'High' ? '#dc3545' : task.priority === 'Medium' ? '#ffc107' : '#28a745';

  return (
    <div style={{ backgroundColor: 'white', padding: '15px', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '10px', borderLeft: `4px solid ${priorityColor}` }}>
      <h4 style={{ margin: '0 0 10px 0', fontSize: '15px' }}>{task.title}</h4>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <span style={{ fontSize: '12px', color: '#6c757d', backgroundColor: '#f8f9fa', padding: '2px 6px', borderRadius: '4px' }}>
          {task.priority} Priority
        </span>
        <span style={{ fontSize: '11px', color: '#adb5bd' }}>
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      
      {/* Controls to move the task */}
      <div style={{ display: 'flex', gap: '5px' }}>
        {task.status !== 'Todo' && (
          <button onClick={() => onUpdateStatus(task.id, 'Todo')} style={buttonStyle}>To Do</button>
        )}
        {task.status !== 'In Progress' && (
          <button onClick={() => onUpdateStatus(task.id, 'In Progress')} style={buttonStyle}>In Progress</button>
        )}
        {task.status !== 'Done' && (
          <button onClick={() => onUpdateStatus(task.id, 'Done')} style={buttonStyle}>Done</button>
        )}
      </div>
    </div>
  );
};

const buttonStyle = {
  fontSize: '11px',
  padding: '4px 8px',
  backgroundColor: '#e9ecef',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  color: '#495057'
};