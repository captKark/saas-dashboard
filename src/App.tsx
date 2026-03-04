// src/App.tsx

import { useProjectData } from './hooks/useProjectData';
import { Sidebar } from './components/Sidebar';
import { StatsPanel } from './components/StatsPanel';
import { Filters } from './components/Filters';
import { TaskBoard } from './components/TaskBoard';

function App() {
  const {
    projects,
    activeProjectId,
    setActiveProjectId,
    activeTasks,
    searchQuery,
    setSearchQuery,
    priorityFilter,
    setPriorityFilter,
    statusFilter,
    setStatusFilter,
    stats,
    updateTaskStatus
  } = useProjectData();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#e9ecef', margin: 0 }}>
      
      <Sidebar 
        projects={projects} 
        activeProjectId={activeProjectId} 
        onSelectProject={setActiveProjectId} 
      />

      <div style={{ flex: 1, padding: '30px', overflowY: 'auto' }}>
        <h1 style={{ marginTop: 0, marginBottom: '25px', color: '#212529' }}>Project Management Dashboard</h1>
        
        <StatsPanel stats={stats} />
        
        <Filters 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
        
        <TaskBoard 
          tasks={activeTasks} 
          onUpdateStatus={updateTaskStatus} 
        />
      </div>

    </div>
  );
}

export default App;