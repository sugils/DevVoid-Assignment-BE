/**
 * AI Routes
 * Defines all routes for AI operations
 */

const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/summarize/:projectId - Summarize project tasks
router.post('/summarize/:projectId', aiController.summarizeProject);

// POST /api/ai/ask - Ask question about a specific task
router.post('/ask', aiController.askQuestion);

// POST /api/ai/ask-project - Ask question about a project
router.post('/ask-project', aiController.askProjectQuestion);

module.exports = router;