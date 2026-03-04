// src/hooks/useProjectData.ts

import { useState, useEffect, useMemo } from 'react';
import type { Project, Task, TaskStatus } from '../types';
import projectsData from '../data/projects.json';
import tasksData from '../data/tasks.json';

export const useProjectData = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    setProjects(projectsData as Project[]);
    if (projectsData.length > 0) {
      setActiveProjectId(projectsData[0].id);
    }

    const savedTasks = localStorage.getItem('saas_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(tasksData as Task[]);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('saas_tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  // Updated to include Priority and Status filtering
  const activeTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchesProject = t.projectId === activeProjectId;
      const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
      const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
      
      return matchesProject && matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, activeProjectId, searchQuery, priorityFilter, statusFilter]);

  const stats = useMemo(() => {
    // Note: Stats usually calculate against the selected project, regardless of filters
    const projectTasks = tasks.filter(t => t.projectId === activeProjectId);
    const total = projectTasks.length;
    const completed = projectTasks.filter((t) => t.status === 'Done').length;
    const highPriority = projectTasks.filter((t) => t.priority === 'High').length;
    const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, highPriority, completionPercentage };
  }, [tasks, activeProjectId]);

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  return {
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
    updateTaskStatus,
  };
};