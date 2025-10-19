/**
 * Task Controller
 * Handles all task-related business logic
 */

const Task = require('../models/Task');
const Project = require('../models/Project');

/**
 * GET /api/tasks/project/:projectId
 * Fetch all tasks for a specific project
 */
exports.getTasksByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    
    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Fetch all tasks for this project, sorted by order
    const tasks = await Task.find({ projectId })
      .sort({ status: 1, order: 1 });
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message
    });
  }
};

/**
 * GET /api/tasks/:id
 * Fetch a single task by ID
 */
exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: task
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching task',
      error: error.message
    });
  }
};

/**
 * POST /api/tasks
 * Create a new task
 */
exports.createTask = async (req, res) => {
  try {
    const { projectId, title, description, status } = req.body;
    
    // Validate required fields
    if (!projectId || !title) {
      return res.status(400).json({
        success: false,
        message: 'Project ID and title are required'
      });
    }
    
    // Verify project exists
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Get the highest order number in this status column
    const lastTask = await Task.findOne({ projectId, status: status || 'To Do' })
      .sort({ order: -1 });
    const order = lastTask ? lastTask.order + 1 : 0;
    
    // Create new task
    const task = await Task.create({
      projectId,
      title,
      description,
      status: status || 'To Do',
      order
    });
    
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
};

/**
 * PUT /api/tasks/:id
 * Update an existing task
 */
exports.updateTask = async (req, res) => {
  try {
    const { title, description, status, order } = req.body;
    
    // Find and update task
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, status, order },
      { 
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    );
    
    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
};

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
exports.deleteTask = async (req, res) => {
  try {
    // Find and delete task
    const task = await Task.findByIdAndDelete(req.params.id);
    
    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
};

/**
 * PUT /api/tasks/:id/move
 * Move a task to a different status/column and update order
 */
exports.moveTask = async (req, res) => {
  try {
    const { status, order } = req.body;
    
    // Validate required fields
    if (!status || order === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Status and order are required'
      });
    }
    
    // Find and update task
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status, order },
      { new: true }
    );
    
    // Check if task exists
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Task moved successfully',
      data: task
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error moving task',
      error: error.message
    });
  }
};