# AI-Powered Project & Task Management System

A comprehensive MERN stack application with Gemini AI integration for intelligent project and task management with Kanban board functionality.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## Features

### Core Functionality
- **Project Management**: Create, read, update, and delete projects with descriptions
- **Task Management**: Comprehensive CRUD operations for tasks within projects
- **Kanban Board**: Interactive drag-and-drop interface with customizable columns
- **AI Integration**: Gemini AI-powered task summarization and intelligent Q&A

### AI Capabilities
- **Project Summarization**: Get AI-generated summaries of all tasks in a project
- **Task Q&A**: Ask questions about specific tasks and receive intelligent responses
- **Project Q&A**: Query across all tasks within a project context

---

## Tech Stack

### Backend
- **Node.js** (v14+): JavaScript runtime
- **Express.js** (v4+): Web application framework
- **MongoDB** (v4+): NoSQL database
- **Mongoose**: MongoDB object modeling
- **@google/generative-ai**: Gemini AI SDK

### Frontend (To be implemented)
- **React.js** (v18+): UI library
- **react-beautiful-dnd**: Drag and drop functionality
- **Axios**: HTTP client

---

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   ```bash
   node --version
   ```

2. **MongoDB** (v4 or higher)
   - Option A: Local installation
   - Option B: MongoDB Atlas (cloud database)

3. **npm** or **yarn** package manager
   ```bash
   npm --version
   ```

4. **Google Gemini API Key**
   - Sign up at [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Generate an API key for Gemini AI

---

## Installation

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd project-management-system
```

### Step 2: Install Backend Dependencies

```bash
npm install
```

Required dependencies:
```json
{
  "express": "^4.18.0",
  "mongoose": "^7.0.0",
  "@google/generative-ai": "^0.1.0",
  "dotenv": "^16.0.0",
  "cors": "^2.8.5"
}
```

### Step 3: Install Frontend Dependencies (if applicable)

```bash
cd client
npm install
cd ..
```

---

## Configuration

### Step 1: Create Environment File

Create a `.env` file in the root directory:

```bash
touch .env
```

### Step 2: Configure Environment Variables

Add the following to your `.env` file:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/project-management

# Option B: MongoDB Atlas
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/project-management?retryWrites=true&w=majority

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# CORS Configuration (if frontend on different port)
CLIENT_URL=http://localhost:3000
```

### Step 3: Set Up MongoDB

#### Option A: Local MongoDB

1. Start MongoDB service:
   ```bash
   # macOS (using Homebrew)
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod

   # Windows
   net start MongoDB
   ```

2. Verify connection:
   ```bash
   mongosh
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Whitelist your IP address
4. Create a database user
5. Get your connection string and update `MONGODB_URI` in `.env`

### Step 4: Obtain Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key"
4. Copy the API key and paste it in your `.env` file

---

## Running the Application

### Development Mode

1. **Start the backend server:**
   ```bash
   npm run dev
   ```
   or
   ```bash
   node server.js
   ```

   The server will start on `http://localhost:5000`

2. **Start the frontend (in a separate terminal):**
   ```bash
   cd client
   npm start
   ```

   The React app will start on `http://localhost:3000`

### Production Mode

```bash
npm start
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Project Endpoints

#### Get All Projects
```http
GET /api/projects
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Website Redesign",
      "description": "Complete overhaul of company website",
      "columns": ["To Do", "In Progress", "Done"],
      "createdAt": "2025-01-15T10:30:00.000Z",
      "updatedAt": "2025-01-15T10:30:00.000Z"
    }
  ]
}
```

#### Get Single Project
```http
GET /api/projects/:id
```

#### Create Project
```http
POST /api/projects
Content-Type: application/json

{
  "name": "Mobile App Development",
  "description": "Build iOS and Android apps",
  "columns": ["Backlog", "In Progress", "Review", "Done"]
}
```

#### Update Project
```http
PUT /api/projects/:id
Content-Type: application/json

{
  "name": "Updated Project Name",
  "description": "Updated description"
}
```

#### Delete Project
```http
DELETE /api/projects/:id
```

**Note:** This will also delete all associated tasks.

---

### Task Endpoints

#### Get Tasks by Project
```http
GET /api/tasks/project/:projectId
```

#### Get Single Task
```http
GET /api/tasks/:id
```

#### Create Task
```http
POST /api/tasks
Content-Type: application/json

{
  "projectId": "507f1f77bcf86cd799439011",
  "title": "Design homepage mockup",
  "description": "Create high-fidelity mockup for new homepage",
  "status": "To Do"
}
```

#### Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Updated task title",
  "description": "Updated description",
  "status": "In Progress"
}
```

#### Move Task (Drag & Drop)
```http
PUT /api/tasks/:id/move
Content-Type: application/json

{
  "status": "In Progress",
  "order": 2
}
```

#### Delete Task
```http
DELETE /api/tasks/:id
```

---

### AI Endpoints

#### Summarize Project
```http
POST /api/ai/summarize/:projectId
```

**Response:**
```json
{
  "success": true,
  "summary": "The project has 8 tasks total. 3 tasks are in To Do status including database schema design and API endpoint creation. 4 tasks are In Progress including UI component development. 1 task is Done. The project appears to be progressing well with most active work in development phase."
}
```

#### Ask Question About Task
```http
POST /api/ai/ask
Content-Type: application/json

{
  "taskId": "507f1f77bcf86cd799439012",
  "question": "What are the main requirements for this task?"
}
```

**Response:**
```json
{
  "success": true,
  "question": "What are the main requirements for this task?",
  "answer": "Based on the task description, the main requirements are..."
}
```

#### Ask Question About Project
```http
POST /api/ai/ask-project
Content-Type: application/json

{
  "projectId": "507f1f77bcf86cd799439011",
  "question": "Which tasks are blocking other tasks?"
}
```

**Response:**
```json
{
  "success": true,
  "question": "Which tasks are blocking other tasks?",
  "answer": "Based on the project tasks, the database schema design task in 'To Do' is likely blocking the API development tasks..."
}
```

---

## Project Structure

```
project-management-system/
│
├── controllers/              # Request handlers
│   ├── aiController.js       # AI integration logic
│   ├── projectController.js  # Project CRUD operations
│   └── taskController.js     # Task CRUD operations
│
├── models/                   # Database schemas
│   ├── Project.js            # Project schema
│   └── Task.js               # Task schema
│
├── routes/                   # API routes
│   ├── aiRoutes.js           # AI endpoints
│   ├── projectRoutes.js      # Project endpoints
│   └── taskRoutes.js         # Task endpoints
│
├── client/                   # React frontend (to be implemented)
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API services
│   │   └── App.js
│   └── package.json
│
├── .env                      # Environment variables
├── .gitignore
├── server.js                 # Entry point
├── package.json
└── README.md
```

---

## Database Schema

### Project Schema

```javascript
{
  name: String (required, max 100 chars),
  description: String (max 500 chars),
  columns: [String] (default: ["To Do", "In Progress", "Done"]),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### Task Schema

```javascript
{
  projectId: ObjectId (required, ref: 'Project'),
  title: String (required, max 200 chars),
  description: String (max 1000 chars),
  status: String (required, default: "To Do"),
  order: Number (default: 0),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

**Indexes:**
- Projects: `createdAt: -1`
- Tasks: `projectId: 1, status: 1, order: 1`

---

## Troubleshooting

### MongoDB Connection Issues

**Problem:** Cannot connect to MongoDB

**Solutions:**
1. Verify MongoDB is running:
   ```bash
   # Check if MongoDB service is active
   sudo systemctl status mongod
   ```

2. Check connection string in `.env`
3. Ensure MongoDB port (27017) is not blocked
4. For Atlas: verify IP whitelist and credentials

### Gemini API Errors

**Problem:** "Invalid API key" or "API quota exceeded"

**Solutions:**
1. Verify API key is correct in `.env`
2. Check API key permissions in Google AI Studio
3. Ensure you haven't exceeded free tier limits
4. Try generating a new API key

**Problem:** "Model 'gemini-2.5-flash' not found"

**Solution:**
- Check the latest available model names at [Google AI documentation](https://ai.google.dev/models/gemini)
- Update the model name in `aiController.js` if needed:
  ```javascript
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  ```

### Port Already in Use

**Problem:** "Port 5000 is already in use"

**Solution:**
1. Find and kill the process:
   ```bash
   # macOS/Linux
   lsof -ti:5000 | xargs kill -9

   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   ```

2. Or change the port in `.env`:
   ```env
   PORT=5001
   ```

### CORS Issues

**Problem:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:**
Add CORS middleware in `server.js`:
```javascript
const cors = require('cors');
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000'
}));
```

---

## Development Tips

### Testing API Endpoints

Use **Postman** or **cURL** for testing:

```bash
# Create a project
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Project","description":"Testing API"}'

# Get all projects
curl http://localhost:5000/api/projects

# Summarize project
curl -X POST http://localhost:5000/api/ai/summarize/PROJECT_ID
```

### Database Management

Access MongoDB shell:
```bash
mongosh

# Switch to database
use project-management

# View collections
show collections

# Query projects
db.projects.find().pretty()

# Query tasks
db.tasks.find().pretty()

# Drop database (careful!)
db.dropDatabase()
```

### Environment Variables Best Practices

1. Never commit `.env` to version control
2. Create `.env.example` with dummy values:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_gemini_api_key
   ```
3. Document all required variables in README

---

## Security Considerations

1. **API Keys**: Never expose Gemini API key in client-side code
2. **Input Validation**: All user inputs are validated in controllers
3. **MongoDB Injection**: Mongoose provides built-in protection
4. **Rate Limiting**: Consider adding rate limiting for AI endpoints
5. **Authentication**: Implement JWT authentication for production

---

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Real-time updates using WebSockets
- [ ] File attachments for tasks
- [ ] Task comments and activity log
- [ ] Email notifications
- [ ] Advanced AI features (task prioritization, deadline suggestions)
- [ ] Team collaboration features
- [ ] Mobile app (React Native)
- [ ] Analytics dashboard

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request
   
---

## Acknowledgments

- Google Gemini AI for powerful AI capabilities
- MongoDB for flexible data storage
- React Beautiful DND for drag-and-drop functionality
- Express.js and Node.js communities

---
