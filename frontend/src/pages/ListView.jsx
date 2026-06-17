import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Edit2, Trash2, AlertCircle } from 'lucide-react';

const ListView = ({ onEdit, onDelete }) => {
  const { tasks } = useTasks();

  const getStatusStyle = (status) => {
    if (status === 'Completed') return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (status === 'In Progress') return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
    return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
  };

  const getPriorityStyle = (priority) => {
    if (priority === 'High') return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    if (priority === 'Medium') return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  };

  return (
    <div className="glass-panel rounded-2xl border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-card-hover text-[10px] uppercase tracking-wider text-muted">
              <th className="py-4 px-6 font-bold">Task Title</th>
              <th className="py-4 px-3 font-bold">Category</th>
              <th className="py-4 px-3 font-bold text-center">Status</th>
              <th className="py-4 px-3 font-bold text-center">Priority</th>
              <th className="py-4 px-3 font-bold">Due Date</th>
              <th className="py-4 px-6 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs">
            {tasks.map((task) => {
              const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed';
              return (
                <tr key={task._id} className="hover:bg-card-hover transition">
                  <td className="py-4.5 px-6 font-semibold text-foreground max-w-xs md:max-w-sm">
                    <div className="flex items-center space-x-2">
                      <span className="truncate">{task.title}</span>
                      {isOverdue && (
                        <AlertCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" title="Overdue task!" />
                      )}
                    </div>
                  </td>
                  <td className="py-4.5 px-3 text-muted font-medium">{task.category || 'General'}</td>
                  <td className="py-4.5 px-3 text-center">
                    <span className={`inline-block text-[9px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusStyle(task.status)}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="py-4.5 px-3 text-center">
                    <span className={`inline-block text-[9px] font-bold px-2.5 py-0.5 rounded-full border ${getPriorityStyle(task.priority)}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td className="py-4.5 px-3 text-muted">
                    <span className={isOverdue ? 'text-rose-400 font-semibold' : ''}>
                      {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                  <td className="py-4.5 px-6 text-right">
                    <div className="flex items-center justify-end space-x-2.5">
                      <button
                        onClick={() => onEdit(task)}
                        className="p-1 rounded bg-card-hover hover:bg-card-hover border-border text-muted hover:text-foreground transition cursor-pointer"
                        title="Edit Task"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(task._id)}
                        className="p-1 rounded bg-card-hover hover:bg-rose-500/10 border-border text-muted hover:text-rose-400 transition cursor-pointer"
                        title="Delete Task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {tasks.length === 0 && (
              <tr>
                <td colSpan="6" className="py-12 text-center text-subtle italic">
                  No tasks logged or found matching criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListView;
