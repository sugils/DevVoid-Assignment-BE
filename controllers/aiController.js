/**
 * AI Controller
 * Handles Gemini AI integration for task summarization and Q&A
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const Task = require('../models/Task');
const Project = require('../models/Project');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * POST /api/ai/summarize/:projectId
 * Summarize all tasks in a project using Gemini AI
 */
exports.summarizeProject = async (req, res) => {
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
    
    // Fetch all tasks for this project
    const tasks = await Task.find({ projectId });
    
    if (tasks.length === 0) {
      return res.status(200).json({
        success: true,
        summary: 'This project has no tasks yet.'
      });
    }
    
    // Prepare task data for AI
    const taskData = tasks.map(task => ({
      title: task.title,
      description: task.description,
      status: task.status
    }));
    
    // Create prompt for Gemini
    const prompt = `You are a project management assistant. Summarize the following project tasks concisely:

Project Name: ${project.name}
Project Description: ${project.description || 'No description'}

Tasks:
${JSON.stringify(taskData, null, 2)}

Provide a brief summary including:
1. Overall project progress
2. Key tasks in each status
3. Any potential bottlenecks or concerns`;

    // Call Gemini AI with correct model name
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();
    
    res.status(200).json({
      success: true,
      summary: summary
    });
    
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating summary',
      error: error.message
    });
  }
};

/**
 * POST /api/ai/ask
 * Ask questions about specific tasks using Gemini AI
 */
exports.askQuestion = async (req, res) => {
  try {
    const { taskId, question } = req.body;
    
    // Validate required fields
    if (!taskId || !question) {
      return res.status(400).json({
        success: false,
        message: 'Task ID and question are required'
      });
    }
    
    // Fetch task details
    const task = await Task.findById(taskId).populate('projectId');
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    // Create prompt for Gemini
    const prompt = `You are a project management assistant. Answer the following question about this task:

Task Title: ${task.title}
Task Description: ${task.description || 'No description'}
Task Status: ${task.status}
Project: ${task.projectId.name}

Question: ${question}

Provide a helpful and concise answer based on the task information.`;

    // Call Gemini AI with correct model name
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();
    
    res.status(200).json({
      success: true,
      question: question,
      answer: answer
    });
    
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing question',
      error: error.message
    });
  }
};

/**
 * POST /api/ai/ask-project
 * Ask questions about a project and all its tasks
 */
exports.askProjectQuestion = async (req, res) => {
  try {
    const { projectId, question } = req.body;
    
    // Validate required fields
    if (!projectId || !question) {
      return res.status(400).json({
        success: false,
        message: 'Project ID and question are required'
      });
    }
    
    // Fetch project and its tasks
    const project = await Project.findById(projectId);
    const tasks = await Task.find({ projectId });
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    // Prepare task data for AI
    const taskData = tasks.map(task => ({
      title: task.title,
      description: task.description,
      status: task.status
    }));
    
    // Create prompt for Gemini
    const prompt = `You are a project management assistant. Answer the following question about this project:

Project Name: ${project.name}
Project Description: ${project.description || 'No description'}

Tasks:
${JSON.stringify(taskData, null, 2)}

Question: ${question}

Provide a helpful and detailed answer based on the project and task information.`;

    // Call Gemini AI with correct model name
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const answer = response.text();
    
    res.status(200).json({
      success: true,
      question: question,
      answer: answer
    });
    
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing question',
      error: error.message
    });
  }
};