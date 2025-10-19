/**
 * Project Model
 * Defines the schema for projects in MongoDB
 */

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  // Project name (required)
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true,
    maxlength: [100, 'Project name cannot exceed 100 characters']
  },
  
  // Project description
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  
  // Array of column names for this project (customizable Kanban columns)
  columns: {
    type: [String],
    default: ['To Do', 'In Progress', 'Done']
  }
  
}, {
  // Automatically add createdAt and updatedAt timestamps
  timestamps: true
});

// Create indexes for better query performance
projectSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);