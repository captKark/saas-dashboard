// src/components/Sidebar.tsx

import type { Project } from '../types';

interface SidebarProps {
  projects: Project[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
}

export const Sidebar = ({ projects, activeProjectId, onSelectProject }: SidebarProps) => {
  return (
    <div style={{ width: '250px', backgroundColor: '#212529', color: 'white', height: '100vh', padding: '20px', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '18px', marginBottom: '20px', color: '#adb5bd' }}>PROJECTS</h2>
      <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
        {projects.map((project) => (
          <li 
            key={project.id}
            onClick={() => onSelectProject(project.id)}
            style={{
              padding: '12px 15px',
              marginBottom: '8px',
              backgroundColor: activeProjectId === project.id ? '#495057' : 'transparent',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: activeProjectId === project.id ? 'bold' : 'normal',
              transition: 'background-color 0.2s'
            }}
          >
            {project.name}
          </li>
        ))}
      </ul>
    </div>
  );
};