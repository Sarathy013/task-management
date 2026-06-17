import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ConfirmModal = ({ isOpen, onClose, taskId }) => {
  const { deleteTask } = useTasks();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!taskId) return;
    setIsDeleting(true);
    const success = await deleteTask(taskId);
    setIsDeleting(false);
    if (success) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        ></motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-sm glass-panel rounded-2xl border-border p-6 shadow-2xl z-10 bg-card/95 overflow-hidden text-center flex flex-col items-center space-y-4"
        >
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm font-bold text-foreground">Delete Workspace Task</h3>
            <p className="text-xs text-muted">
              Are you sure? This action is permanent and will remove the task logs immediately from the database.
            </p>
          </div>

          <div className="flex w-full space-x-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-semibold text-muted hover:text-foreground hover:bg-card-hover border-border rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              {isDeleting ? (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ConfirmModal;
