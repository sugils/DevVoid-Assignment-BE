/**
 * Project Controller
 * Handles all project-related business logic
 */

const Project = require('../models/Project');
const Task = require('../models/Task');

/**
 * GET /api/projects
 * Fetch all projects
 */
exports.getAllProjects = async (req, res) => {
  try {
    // Fetch all projects, sorted by most recent first
    const projects = await Project.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: projects.length,
      data: projects
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching projects',
      error: error.message
    });
  }
};

/**
 * GET /api/projects/:id
 * Fetch a single project by ID
 */
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    // Check if project exists
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: project
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching project',
      error: error.message
    });
  }
};

/**
 * POST /api/projects
 * Create a new project
 */
exports.createProject = async (req, res) => {
  try {
    const { name, description, columns } = req.body;
    
    // Validate required fields
    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Project name is required'
      });
    }
    
    // Create new project
    const project = await Project.create({
      name,
      description,
      columns: columns || ['To Do', 'In Progress', 'Done']
    });
    
    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: project
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating project',
      error: error.message
    });
  }
};

/**
 * PUT /api/projects/:id
 * Update an existing project
 */
exports.updateProject = async (req, res) => {
  try {
    const { name, description, columns } = req.body;
    
    // Find and update project
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description, columns },
      { 
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    );
    
    // Check if project exists
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: project
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating project',
      error: error.message
    });
  }
};

/**
 * DELETE /api/projects/:id
 * Delete a project and all its tasks
 */
exports.deleteProject = async (req, res) => {
  try {
    // Find project
    const project = await Project.findById(req.params.id);
    
    // Check if project exists
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Delete all tasks associated with this project
    await Task.deleteMany({ projectId: req.params.id });
    
    // Delete the project
    await Project.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      message: 'Project and associated tasks deleted successfully'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: error.message
    });
  }
};