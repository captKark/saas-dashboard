// src/components/TaskBoard.tsx

import type { Task, TaskStatus } from '../types';
import { TaskCard } from './TaskCard';

interface TaskBoardProps {
  tasks: Task[];
  onUpdateStatus: (taskId: string, newStatus: TaskStatus) => void;
}

export const TaskBoard = ({ tasks, onUpdateStatus }: TaskBoardProps) => {
  // Derive the columns from the main tasks array
  const todoTasks = tasks.filter(t => t.status === 'Todo');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
  const doneTasks = tasks.filter(t => t.status === 'Done');

  const Column = ({ title, columnTasks }: { title: string, columnTasks: Task[] }) => (
    <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', minHeight: '600px' }}>
      <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#495057', fontSize: '16px', borderBottom: '2px solid #dee2e6', paddingBottom: '10px' }}>
        {title} ({columnTasks.length})
      </h3>
      {columnTasks.map(task => (
        <TaskCard key={task.id} task={task} onUpdateStatus={onUpdateStatus} />
      ))}
    </div>
  );

  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
      <Column title="To Do" columnTasks={todoTasks} />
      <Column title="In Progress" columnTasks={inProgressTasks} />
      <Column title="Done" columnTasks={doneTasks} />
    </div>
  );
};