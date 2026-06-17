import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTasks } from '../context/TaskContext';
import { X, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TaskModal = ({ isOpen, onClose, task }) => {
  const { createTask, updateTask } = useTasks();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Populate values when editing
  useEffect(() => {
    if (task) {
      // Format due date to YYYY-MM-DD
      const formattedDate = task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '';
      
      reset({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        dueDate: formattedDate,
        category: task.category || 'General',
        tagsString: task.tags ? task.tags.join(', ') : '',
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'Pending',
        dueDate: '',
        category: 'General',
        tagsString: '',
      });
    }
  }, [task, isOpen, reset]);

  const onSubmit = async (data) => {
    // Process tags string into an array
    const tags = data.tagsString
      ? data.tagsString
          .split(',')
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0)
      : [];

    const taskPayload = {
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      dueDate: new Date(data.dueDate).toISOString(),
      category: data.category,
      tags,
    };

    let result;
    if (task) {
      result = await updateTask(task._id, taskPayload);
    } else {
      result = await createTask(taskPayload);
    }

    if (result) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        ></motion.div>

        {/* Modal panel container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', duration: 0.3 }}
          className="relative w-full max-w-lg glass-panel rounded-2xl border-border p-6 shadow-2xl z-10 flex flex-col bg-card/95 overflow-hidden"
        >
          {/* Header */}
          <div className="flex justify-between items-center pb-4.5 border-b border-border">
            <h3 className="text-base font-bold text-foreground">
              {task ? 'Edit Workspace Task' : 'Create Workspace Task'}
            </h3>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-card-hover border border-transparent text-muted hover:text-foreground transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4 overflow-y-auto max-h-[500px] pr-1">
            {/* Title */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted">Task Title *</label>
              <input
                type="text"
                placeholder="Write a clear task title..."
                {...register('title', { required: 'Task title is required' })}
                className={`w-full glass-input py-2 px-3 text-xs bg-card border ${
                  errors.title ? 'border-rose-500' : 'border-border'
                }`}
              />
              {errors.title && (
                <span className="text-[9px] text-rose-400 font-semibold">{errors.title.message}</span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted">Description</label>
              <textarea
                placeholder="Provide details or description logs..."
                rows={3}
                {...register('description')}
                className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
              />
            </div>

            {/* Row 1: Priority & Status */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">Priority</label>
                <select
                  {...register('priority')}
                  className="w-full glass-input py-2 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">Status</label>
                <select
                  {...register('status')}
                  className="w-full glass-input py-2 px-3 text-xs bg-card border-border rounded-xl cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Row 2: Category & Due Date */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">Category</label>
                <input
                  type="text"
                  placeholder="General"
                  {...register('category')}
                  className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-muted">Due Date *</label>
                <input
                  type="date"
                  {...register('dueDate', { required: 'Due date is required' })}
                  className={`w-full glass-input py-2 px-3 text-xs bg-card border ${
                    errors.dueDate ? 'border-rose-500' : 'border-border'
                  }`}
                />
                {errors.dueDate && (
                  <span className="text-[9px] text-rose-400 font-semibold">{errors.dueDate.message}</span>
                )}
              </div>
            </div>

            {/* Tags (comma separated) */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-muted">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="e.g. backend, dev, bug, critical"
                {...register('tagsString')}
                className="w-full glass-input py-2 px-3 text-xs bg-card border-border"
              />
            </div>

            {/* Action buttons */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-border">
              <button
                type="button"
                onClick={onClose}
                className="px-4.5 py-2 text-xs font-semibold text-muted hover:text-foreground hover:bg-card-hover border-border rounded-xl transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-xs text-white hover:from-primary-hover hover:to-accent-hover shadow-md shadow-primary/10 flex items-center space-x-1.5 transition cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Task</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default TaskModal;
