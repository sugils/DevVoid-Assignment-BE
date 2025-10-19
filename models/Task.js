/**
 * Task Model
 * Defines the schema for tasks/cards in MongoDB
 */

const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  // Reference to parent project
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: [true, 'Project ID is required'],
    index: true // Index for faster queries
  },
  
  // Task title (required)
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  
  // Task description
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  
  // Current status/column of the task
  status: {
    type: String,
    required: [true, 'Task status is required'],
    default: 'To Do'
  },
  
  // Order/position within the column (for drag-drop ordering)
  order: {
    type: Number,
    default: 0
  }
  
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Compound index for efficient querying tasks by project and status
taskSchema.index({ projectId: 1, status: 1, order: 1 });

module.exports = mongoose.model('Task', taskSchema);