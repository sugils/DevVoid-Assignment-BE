/**
 * Task Routes
 * Defines all routes for task operations
 */

const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks/project/:projectId - Get all tasks for a project
router.get('/project/:projectId', taskController.getTasksByProject);

// GET /api/tasks/:id - Get single task
router.get('/:id', taskController.getTaskById);

// POST /api/tasks - Create new task
router.post('/', taskController.createTask);

// PUT /api/tasks/:id - Update task
router.put('/:id', taskController.updateTask);

// PUT /api/tasks/:id/move - Move task (drag and drop)
router.put('/:id/move', taskController.moveTask);

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', taskController.deleteTask);

module.exports = router;