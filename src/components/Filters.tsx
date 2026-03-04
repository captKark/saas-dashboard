// src/components/Filters.tsx

interface FiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  priorityFilter: string;
  setPriorityFilter: (priority: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
}

export const Filters = ({ 
  searchQuery, setSearchQuery, 
  priorityFilter, setPriorityFilter, 
  statusFilter, setStatusFilter 
}: FiltersProps) => {
  return (
    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', backgroundColor: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <input
        type="text"
        placeholder="Search tasks by title..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ flex: 2, padding: '10px', borderRadius: '4px', border: '1px solid #ced4da', fontSize: '15px' }}
      />
      
      <select 
        value={priorityFilter} 
        onChange={(e) => setPriorityFilter(e.target.value)}
        style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ced4da', fontSize: '15px', backgroundColor: 'white' }}
      >
        <option value="All">All Priorities</option>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <select 
        value={statusFilter} 
        onChange={(e) => setStatusFilter(e.target.value)}
        style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ced4da', fontSize: '15px', backgroundColor: 'white' }}
      >
        <option value="All">All Statuses</option>
        <option value="Todo">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
    </div>
  );
};