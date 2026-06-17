import Task from '../models/Task.js';

// Helper to notify user via sockets
const notifySocketUser = (req, userId, event, data) => {
  const io = req.app.get('io');
  if (io) {
    // Send to the room associated with the user
    io.to(userId.toString()).emit(event, data);
  }
};

// @desc    Get all tasks for logged in user (with filtering, search, sorting)
// @route   GET /api/tasks
// @access  Private
export const getTasks = async (req, res) => {
  try {
    const userId = req.user._id;
    const { search, status, priority, category, sortBy, sortOrder, startDate, endDate } = req.query;

    // Build filter query
    let query = { userId };

    // Search query (matches title or description)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Filters
    if (status) {
      query.status = status;
    }
    if (priority) {
      query.priority = priority;
    }
    if (category) {
      query.category = category;
    }

    // Date filters (dueDate comparison)
    if (startDate || endDate) {
      query.dueDate = {};
      if (startDate) {
        query.dueDate.$gte = new Date(startDate);
      }
      if (endDate) {
        query.dueDate.$lte = new Date(endDate);
      }
    }

    // Build sorting options
    let sortOptions = {};
    if (sortBy) {
      const order = sortOrder === 'desc' ? -1 : 1;
      if (sortBy === 'priorityWise') {
        // We'll return them, but sorting logic for priority custom order (High -> Medium -> Low)
        // is easier to handle in application logic or via Mongo aggregation,
        // but simple sort is standard. We can sort by title, dueDate, createdAt, etc.
        // Let's check for standard sort strings:
        sortOptions.priority = order;
      } else if (sortBy === 'dueDate') {
        sortOptions.dueDate = order;
      } else if (sortBy === 'newest') {
        sortOptions.createdAt = -1;
      } else if (sortBy === 'oldest') {
        sortOptions.createdAt = 1;
      } else {
        sortOptions[sortBy] = order;
      }
    } else {
      // Default: Newest first
      sortOptions.createdAt = -1;
    }

    let tasks = await Task.find(query).sort(sortOptions);

    // If sorting by priorityWise specifically, Mongoose sort on 'priority' string doesn't do High->Medium->Low.
    // Let's do custom priority sorting in javascript:
    if (sortBy === 'priorityWise') {
      const priorityWeights = { High: 3, Medium: 2, Low: 1 };
      tasks = tasks.sort((a, b) => {
        const weightA = priorityWeights[a.priority] || 0;
        const weightB = priorityWeights[b.priority] || 0;
        return sortOrder === 'desc' ? weightB - weightA : weightA - weightB;
      });
    }

    res.json(tasks);
  } catch (error) {
    console.error('Get Tasks Error:', error.message);
    res.status(500).json({ message: 'Server error, failed to fetch tasks' });
  }
};

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Get Task ID Error:', error.message);
    res.status(500).json({ message: 'Server error, failed to fetch task' });
  }
};

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
export const createTask = async (req, res) => {
  const { title, description, priority, status, dueDate, category, tags } = req.body;

  try {
    if (!title || !dueDate) {
      return res.status(400).json({ message: 'Title and due date are required' });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      status,
      dueDate,
      category,
      tags: tags || [],
      userId: req.user._id,
    });

    // Notify socket client of new task
    notifySocketUser(req, req.user._id, 'task_created', task);

    res.status(201).json(task);
  } catch (error) {
    console.error('Create Task Error:', error.message);
    res.status(500).json({ message: 'Server error, failed to create task' });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = async (req, res) => {
  try {
    let task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Update fields
    const fieldsToUpdate = ['title', 'description', 'priority', 'status', 'dueDate', 'category', 'tags'];
    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    const updatedTask = await task.save();

    // Notify socket client of update
    notifySocketUser(req, req.user._id, 'task_updated', updatedTask);

    res.json(updatedTask);
  } catch (error) {
    console.error('Update Task Error:', error.message);
    res.status(500).json({ message: 'Server error, failed to update task' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await Task.deleteOne({ _id: req.params.id });

    // Notify socket client of deletion
    notifySocketUser(req, req.user._id, 'task_deleted', { id: req.params.id });

    res.json({ message: 'Task removed successfully' });
  } catch (error) {
    console.error('Delete Task Error:', error.message);
    res.status(500).json({ message: 'Server error, failed to delete task' });
  }
};
