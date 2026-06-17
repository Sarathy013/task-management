import React from 'react';
import { useTasks } from '../context/TaskContext';
import { DndContext, useDroppable, useDraggable } from '@dnd-kit/core';
import { Edit2, Trash2, Calendar, CircleDot } from 'lucide-react';

function KanbanCard({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task._id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined;

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`glass-panel p-4.5 rounded-xl border-border bg-card/80 flex flex-col justify-between space-y-4 hover:border-border transition duration-200 relative group cursor-grab active:cursor-grabbing ${
        isDragging ? 'opacity-40 border-primary scale-95 border-dashed' : ''
      }`}
    >
      <div {...listeners} {...attributes} className="absolute inset-0 max-h-12 cursor-grab"></div>

      <div className="space-y-2 relative pointer-events-none">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold text-primary truncate max-w-[120px]">
            {task.category || 'General'}
          </span>
          <span
            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
              task.priority === 'High'
                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/10'
                : task.priority === 'Medium'
                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
                : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
            }`}
          >
            {task.priority}
          </span>
        </div>
        <h4 className="text-xs font-bold text-foreground line-clamp-1 select-none pr-1">
          {task.title}
        </h4>
        <p className="text-[11px] text-muted line-clamp-2 select-none">
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div className="flex justify-between items-center border-t border-border pt-3.5 mt-2 relative z-10">
        <div className="flex items-center space-x-1 text-[9px] text-muted select-none">
          <Calendar className="w-3.5 h-3.5 text-subtle" />
          <span className={isOverdue ? 'text-rose-400 font-semibold' : ''}>
            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="p-1 rounded bg-card-hover hover:bg-card-hover border-border text-muted hover:text-foreground transition cursor-pointer"
            title="Edit Task"
          >
            <Edit2 className="w-3 h-3" />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1 rounded bg-card-hover hover:bg-rose-500/10 border-border text-muted hover:text-rose-400 transition cursor-pointer"
            title="Delete Task"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({ id, title, tasks, onEdit, onDelete, color }) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col rounded-2xl p-4 bg-card border ${
        isOver ? 'border-primary/50 bg-card/95 shadow-lg shadow-primary/5' : 'border-border'
      } transition duration-200 min-h-[500px]`}
    >
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-border">
        <div className="flex items-center space-x-2">
          <CircleDot className={`w-4 h-4 ${color}`} />
          <h3 className="text-xs font-bold text-foreground tracking-wide uppercase">{title}</h3>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-card-hover border-border text-muted">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto max-h-[550px] pr-1">
        {tasks.map((task) => (
          <KanbanCard key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
        ))}
        {tasks.length === 0 && (
          <div className="h-28 border border-dashed border-border rounded-xl flex items-center justify-center text-[10px] text-subtle italic select-none">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}

const BoardView = ({ onEdit, onDelete }) => {
  const { tasks, updateTask } = useTasks();

  const lanes = [
    { id: 'Pending', title: 'Pending', color: 'text-amber-400' },
    { id: 'In Progress', title: 'In Progress', color: 'text-sky-400' },
    { id: 'Completed', title: 'Completed', color: 'text-emerald-400' },
  ];

  const groupedTasks = lanes.reduce((acc, lane) => {
    acc[lane.id] = tasks.filter((t) => t.status === lane.id);
    return acc;
  }, {});

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const targetLane = over.id;

    const movedTask = tasks.find((t) => t._id === taskId);
    if (movedTask && movedTask.status !== targetLane) {
      await updateTask(taskId, { status: targetLane });
    }
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {lanes.map((lane) => (
          <KanbanColumn
            key={lane.id}
            id={lane.id}
            title={lane.title}
            color={lane.color}
            tasks={groupedTasks[lane.id] || []}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DndContext>
  );
};

export default BoardView;
