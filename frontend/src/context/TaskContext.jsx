import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useSocket } from './SocketContext';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const socket = useSocket();
  const { user } = useAuth();

  // Filter state
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
    sortBy: 'newest', // 'newest', 'oldest', 'priorityWise', 'dueDate'
    sortOrder: 'desc',
  });

  // Fetch Tasks with filters
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.category) params.category = filters.category;
      if (filters.sortBy) {
        params.sortBy = filters.sortBy;
        params.sortOrder = filters.sortOrder;
      }

      const { data } = await api.get('/tasks', { params });
      setTasks(data);
    } catch (error) {
      console.error('Fetch tasks error:', error);
      toast.error('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Trigger fetch when filters change
  useEffect(() => {
    if (user) {
      fetchTasks();
    } else {
      setTasks([]);
    }
  }, [user, fetchTasks]);

  // Real-time socket sync
  useEffect(() => {
    if (!socket) return;

    const handleSocketCreated = (task) => {
      fetchTasks();
      // Optionally notify
      toast.success(`Task "${task.title}" was created!`, { id: `socket-create-${task._id}` });
    };

    const handleSocketUpdated = (updatedTask) => {
      fetchTasks();
      toast.success(`Task "${updatedTask.title}" was updated!`, { id: `socket-update-${updatedTask._id}` });
    };

    const handleSocketDeleted = ({ id }) => {
      fetchTasks();
      toast.success('A task was deleted!', { id: `socket-delete-${id}` });
    };

    socket.on('task_created', handleSocketCreated);
    socket.on('task_updated', handleSocketUpdated);
    socket.on('task_deleted', handleSocketDeleted);

    return () => {
      socket.off('task_created', handleSocketCreated);
      socket.off('task_updated', handleSocketUpdated);
      socket.off('task_deleted', handleSocketDeleted);
    };
  }, [socket, fetchTasks]);

  // Create Task
  const createTask = async (taskData) => {
    try {
      const { data } = await api.post('/tasks', taskData);
      await fetchTasks();
      toast.success('Task created successfully!');
      return data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to create task.';
      toast.error(msg);
      return null;
    }
  };

  // Update Task
  const updateTask = async (id, updatedFields) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, updatedFields);
      await fetchTasks();
      return data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to update task.';
      toast.error(msg);
      fetchTasks(); // rollback
      return null;
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
      toast.success('Task deleted successfully!');
      return true;
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to delete task.';
      toast.error(msg);
      fetchTasks(); // rollback
      return false;
    }
  };

  // Set individual filters helper
  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      status: '',
      priority: '',
      category: '',
      sortBy: 'newest',
      sortOrder: 'desc',
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        filters,
        updateFilter,
        resetFilters,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
