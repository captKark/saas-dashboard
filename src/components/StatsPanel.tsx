// src/components/StatsPanel.tsx

interface StatsProps {
  stats: {
    total: number;
    completed: number;
    highPriority: number;
    completionPercentage: number;
  };
}

export const StatsPanel = ({ stats }: StatsProps) => {
  return (
    <div style={{ display: 'flex', gap: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px', marginBottom: '20px' }}>
      <div style={{ flex: 1, padding: '10px', backgroundColor: 'white', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: 0, color: '#6c757d', fontSize: '14px' }}>Total Tasks</p>
        <h2 style={{ margin: '5px 0 0 0' }}>{stats.total}</h2>
      </div>
      <div style={{ flex: 1, padding: '10px', backgroundColor: 'white', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: 0, color: '#6c757d', fontSize: '14px' }}>Completed</p>
        <h2 style={{ margin: '5px 0 0 0', color: '#28a745' }}>{stats.completed}</h2>
      </div>
      <div style={{ flex: 1, padding: '10px', backgroundColor: 'white', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: 0, color: '#6c757d', fontSize: '14px' }}>High Priority</p>
        <h2 style={{ margin: '5px 0 0 0', color: '#dc3545' }}>{stats.highPriority}</h2>
      </div>
      <div style={{ flex: 1, padding: '10px', backgroundColor: 'white', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: 0, color: '#6c757d', fontSize: '14px' }}>Progress</p>
        <h2 style={{ margin: '5px 0 0 0', color: '#007bff' }}>{stats.completionPercentage}%</h2>
      </div>
    </div>
  );
};