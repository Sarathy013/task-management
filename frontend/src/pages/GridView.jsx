import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Edit2, Trash2, Calendar } from 'lucide-react';

const GridView = ({ onEdit, onDelete }) => {
  const { tasks } = useTasks();

  const getStatusColor = (status) => {
    if (status === 'Completed') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (status === 'In Progress') return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
    return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  };

  const getPriorityColor = (priority) => {
    if (priority === 'High') return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    if (priority === 'Medium') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => {
        const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed';
        return (
          <div
            key={task._id}
            className="glass-panel p-5 rounded-2xl border-border bg-card hover:border-border transition flex flex-col justify-between space-y-4"
          >
            {/* Header tags */}
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-primary truncate max-w-[120px]">
                {task.category || 'General'}
              </span>
              <div className="flex items-center space-x-1.5 shrink-0">
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(task.status)}`}>
                  {task.status}
                </span>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                  {task.priority}
                </span>
              </div>
            </div>

            {/* Task Body */}
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold text-foreground leading-tight truncate">{task.title}</h4>
              <p className="text-xs text-muted line-clamp-3 leading-relaxed">
                {task.description || 'No description provided.'}
              </p>
            </div>

            {/* Tags row */}
            {task.tags && task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {task.tags.map((tag, i) => (
                  <span key={i} className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-card-hover border-border text-muted">
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Footer actions */}
            <div className="flex justify-between items-center border-t border-border pt-4 mt-2">
              <div className="flex items-center space-x-1 text-[10px] text-muted">
                <Calendar className="w-3.5 h-3.5 text-subtle" />
                <span className={isOverdue ? 'text-rose-400 font-semibold animate-pulse' : ''}>
                  Due: {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onEdit(task)}
                  className="p-1.5 rounded-lg bg-card-hover hover:bg-card-hover border-border text-muted hover:text-foreground transition cursor-pointer"
                  title="Edit Task"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDelete(task._id)}
                  className="p-1.5 rounded-lg bg-card-hover hover:bg-rose-500/10 border-border text-muted hover:text-rose-400 transition cursor-pointer"
                  title="Delete Task"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {tasks.length === 0 && (
        <div className="col-span-full py-16 text-center text-xs text-subtle italic">
          No tasks match the selected filters.
        </div>
      )}
    </div>
  );
};

export default GridView;
