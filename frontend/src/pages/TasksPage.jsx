import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { LayoutGrid, List, Columns, Plus, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Views
import BoardView from './BoardView';
import GridView from './GridView';
import ListView from './ListView';

// Modals
import TaskModal from '../components/TaskModal';
import ConfirmModal from '../components/ConfirmModal';

const TasksPage = () => {
  const { tasks, filters, updateFilter, resetFilters, loading } = useTasks();
  const [viewType, setViewType] = useState('kanban'); // 'kanban', 'grid', 'list'
  
  // Modals state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null); // task to edit
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskIdToDelete, setTaskIdToDelete] = useState(null);

  // Toggle modals helpers
  const handleCreateTask = () => {
    setSelectedTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setTaskIdToDelete(id);
    setIsDeleteModalOpen(true);
  };

  // Get unique categories for filter options
  const categoryOptions = useMemo(() => {
    const cats = new Set();
    tasks.forEach((t) => {
      if (t.category) cats.add(t.category);
    });
    return Array.from(cats);
  }, [tasks]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Workspace Tasks</h2>
          <p className="text-muted text-sm mt-1">Manage and sync tasks across status boards.</p>
        </div>
        <button
          onClick={handleCreateTask}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent-hover font-semibold text-sm text-foreground flex items-center space-x-1.5 shadow-md shadow-primary/10 transition cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Create Task</span>
        </button>
      </div>

      {/* Advanced Filter panel */}
      <div className="glass-panel p-4 rounded-2xl border-border space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-2 text-muted font-semibold text-xs uppercase tracking-wider">
            <SlidersHorizontal className="w-4 h-4 text-primary" />
            <span>Filters & Controls</span>
          </div>

          <div className="flex items-center space-x-2 border-border rounded-xl p-1 bg-card-hover">
            {/* Kanban View Toggle */}
            <button
              onClick={() => setViewType('kanban')}
              className={`p-1.5 rounded-lg text-muted hover:text-foreground transition flex items-center space-x-1 ${
                viewType === 'kanban' ? 'bg-primary/20 text-foreground border border-primary/10' : ''
              }`}
              title="Kanban Board View"
            >
              <Columns className="w-4 h-4" />
              <span className="text-xs font-semibold px-0.5 hidden sm:inline">Kanban</span>
            </button>

            {/* Grid View Toggle */}
            <button
              onClick={() => setViewType('grid')}
              className={`p-1.5 rounded-lg text-muted hover:text-foreground transition flex items-center space-x-1 ${
                viewType === 'grid' ? 'bg-primary/20 text-foreground border border-primary/10' : ''
              }`}
              title="Grid Layout View"
            >
              <LayoutGrid className="w-4 h-4" />
              <span className="text-xs font-semibold px-0.5 hidden sm:inline">Grid</span>
            </button>

            {/* List View Toggle */}
            <button
              onClick={() => setViewType('list')}
              className={`p-1.5 rounded-lg text-muted hover:text-foreground transition flex items-center space-x-1 ${
                viewType === 'list' ? 'bg-primary/20 text-foreground border border-primary/10' : ''
              }`}
              title="Compact List View"
            >
              <List className="w-4 h-4" />
              <span className="text-xs font-semibold px-0.5 hidden sm:inline">List</span>
            </button>
          </div>
        </div>

        {/* Input fields for filtering */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 pt-1 border-t border-border">
          {/* Status Filter */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-subtle uppercase">Status</span>
            <select
              value={filters.status}
              onChange={(e) => updateFilter('status', e.target.value)}
              className="w-full glass-input py-1.5 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-subtle uppercase">Priority</span>
            <select
              value={filters.priority}
              onChange={(e) => updateFilter('priority', e.target.value)}
              className="w-full glass-input py-1.5 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
            >
              <option value="">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-subtle uppercase">Category</span>
            <select
              value={filters.category}
              onChange={(e) => updateFilter('category', e.target.value)}
              className="w-full glass-input py-1.5 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
            >
              <option value="">All Categories</option>
              {categoryOptions.map((cat, i) => (
                <option key={i} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Sorting Field */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-subtle uppercase">Sort By</span>
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter('sortBy', e.target.value)}
              className="w-full glass-input py-1.5 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="priorityWise">Priority Wise</option>
              <option value="dueDate">Due Date Wise</option>
            </select>
          </div>

          {/* Sort Order & Reset */}
          <div className="flex items-end space-x-2">
            <select
              value={filters.sortOrder}
              onChange={(e) => updateFilter('sortOrder', e.target.value)}
              className="w-full glass-input py-1.5 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
            >
              <option value="desc">Desc</option>
              <option value="asc">Asc</option>
            </select>
            <button
              onClick={resetFilters}
              className="p-2 border-border hover:bg-card-hover text-muted hover:text-foreground rounded-xl transition cursor-pointer"
              title="Reset Filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Render layout view */}
      <div className="relative min-h-[400px]">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-surface/50 backdrop-blur-xs z-10 rounded-2xl">
            <div className="relative w-12 h-12">
              <div className="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
              <div className="absolute top-0 left-0 w-full h-full border-4 border-t-primary rounded-full animate-spin"></div>
            </div>
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          <motion.div
            key={viewType}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {viewType === 'kanban' && (
              <BoardView onEdit={handleEditTask} onDelete={handleDeleteClick} />
            )}
            {viewType === 'grid' && (
              <GridView onEdit={handleEditTask} onDelete={handleDeleteClick} />
            )}
            {viewType === 'list' && (
              <ListView onEdit={handleEditTask} onDelete={handleDeleteClick} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* MODALS */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        task={selectedTask}
      />

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        taskId={taskIdToDelete}
      />
    </div>
  );
};

export default TasksPage;
