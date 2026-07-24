# Code Master Pro - AI Assistant System

A powerful, autonomous AI assistant system like v0, but with full control over models, routing, and deployment. Supports task-aware model selection with both automatic and manual override capabilities.

## 🎯 Features

### Intelligent Task Classification
- **6 Task Types**: Code Generation, Code Refactoring, UI Design, Documentation, Code Analysis, Architecture
- **Automatic Detection**: Analyzes your request to determine the optimal task type
- **Confidence Scores**: Shows how confident the system is about the task classification

### Model Routing System
- **Multiple Models**:
  - Groq Mixtral 8x7B - Ultra-fast, best for code analysis
  - Groq Llama 3 70B - Most powerful, complex reasoning
  - DeepSeek Coder - Specialized for code tasks
  - Mixtral 8x7B - Versatile, great for creative tasks

- **Auto Mode**: System automatically selects the best model for each task type
- **Manual Mode**: Override and choose any model you prefer
- **Task-Specific Prompts**: Each task type uses optimized system prompts

### Streaming & Real-time Updates
- Real-time response streaming with NDJSON format
- Task metadata included in every response
- Shows which model is being used and why

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+
- pnpm (recommended) or npm/yarn
- Groq API Key (get it free at https://console.groq.com)

### 2. Installation

```bash
# Clone or download the project
cd /path/to/code-master-pro

# Install dependencies
pnpm install

# Copy environment file
cp .env.example .env.local
```

### 3. Configure Environment Variables

Edit `.env.local`:

```env
# REQUIRED - Get free API key from https://console.groq.com
GROQ_API_KEY=gsk_your_key_here

# Optional - for production deployment
NODE_ENV=production
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000` to see the application.

## 📋 API Documentation

### 1. Generate with AI (`POST /api/generate`)

**Request:**
```json
{
  "message": "Generate a React button component with Tailwind CSS",
  "autoMode": true,
  "userSelectedModel": null
}
```

**Response (NDJSON):**
```json
{"type":"metadata","taskType":"UI_DESIGN","selectedModel":"groq:mixtral-8x7b","modelName":"Mixtral 8x7B (Groq)","autoSelected":true,"confidence":0.8}
{"type":"content","data":"Here's a React button component..."}
{"type":"content","data":"export function Button..."}
```

### 2. Analyze Task (`POST /api/analyze-task`)

**Request:**
```json
{
  "message": "Optimize this algorithm for better performance"
}
```

**Response:**
```json
{
  "taskType": "CODE_REFACTORING",
  "confidence": 0.9,
  "recommendedModel": "deepseek",
  "availableModels": [
    {
      "id": "groq:mixtral-8x7b",
      "name": "Mixtral 8x7B (Groq)",
      "speed": "fast",
      "isRecommended": false
    },
    ...
  ]
}
```

### 3. List Models (`GET /api/models`)

**Query Parameters:**
- `provider` - Filter by provider (groq, deepseek, mixtral)
- `specialization` - Filter by specialization (code-generation, ui-design, etc.)

**Response:**
```json
{
  "count": 4,
  "models": [
    {
      "id": "groq:mixtral-8x7b",
      "name": "Mixtral 8x7B (Groq)",
      "provider": "groq",
      "speed": "fast",
      "maxTokens": 32000,
      "specialization": ["code-analysis", "architecture", "general"]
    },
    ...
  ]
}
```

## 🧠 How Task Routing Works

### Task Types & Model Recommendations

| Task Type | Recommended Model | Use Cases |
|-----------|------------------|-----------|
| **CODE_GENERATION** | DeepSeek Coder | Write new code, scaffolding, boilerplate |
| **CODE_REFACTORING** | DeepSeek Coder | Optimize, improve, clean up existing code |
| **UI_DESIGN** | Mixtral 8x7B | React components, layouts, styling with Tailwind |
| **DOCUMENTATION** | Mixtral 8x7B | README files, API docs, tutorials, comments |
| **CODE_ANALYSIS** | Groq Mixtral | Find bugs, security issues, performance problems |
| **ARCHITECTURE** | Groq Llama 3 70B | System design, patterns, scalability, database |

### Auto Mode (Default)

```
User Input → Task Classifier → Analyze Keywords → Select Best Model → Generate with Task-Specific Prompts
```

The system:
1. Analyzes your message for keywords
2. Determines the most likely task type
3. Calculates confidence score
4. Automatically selects the optimal model
5. Uses task-specific system prompts and instructions
6. Streams the response with metadata

### Manual Mode

1. Switch to "Manual Mode" in the UI
2. Select any model from the dropdown
3. Send your request
4. The system routes to your chosen model

## 📦 Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts          # Main AI generation endpoint
│   │   ├── analyze-task/
│   │   │   └── route.ts          # Task classification endpoint
│   │   └── models/
│   │       └── route.ts          # Models listing endpoint
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page with tabs
│   └── globals.css               # Global styles
├── components/
│   ├── ui/                       # Shadcn UI components
│   └── ai-assistant.tsx          # Main AI chat component
├── lib/
│   ├── task-classifier.ts        # Task classification logic
│   ├── model-manager.ts          # Model selection & routing
│   └── utils.ts                  # Utility functions
├── .env.example                  # Environment variables template
└── package.json
```

## 🔧 Configuration

### Adding New Models

Edit `lib/model-manager.ts` in `MODELS_REGISTRY`:

```typescript
const MODELS_REGISTRY: Record<ModelId, Model> = {
  'your-provider:model-name': {
    id: 'your-provider:model-name',
    provider: 'your-provider',
    name: 'Display Name',
    description: 'Description',
    maxTokens: 4096,
    speed: 'fast',
    specialization: ['code-generation', 'ui-design'],
    available: true,
  },
  // ... other models
};
```

### Customizing Task Prompts

Edit `lib/task-classifier.ts`:

```typescript
const SYSTEM_PROMPTS: Record<TaskType, string> = {
  CODE_GENERATION: `Your custom system prompt here...`,
  // ... other tasks
};
```

## 🌐 Deployment

### Deploy to Render.com

1. **Push to GitHub** (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your/repo
   git push -u origin main
   ```

2. **Create Render Service**:
   - Go to https://render.com
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Use these settings:
     - **Build Command**: `pnpm install && pnpm build`
     - **Start Command**: `pnpm start`

3. **Set Environment Variables**:
   - In Render dashboard, go to your service
   - Click "Environment"
   - Add: `GROQ_API_KEY=your_key_here`

4. **Deploy**:
   - Render automatically deploys on `git push`
   - Your service will be available at `https://your-service.onrender.com`

### Deploy to Vercel

1. Push to GitHub
2. Go to https://vercel.com and connect your repository
3. Add `GROQ_API_KEY` in Environment Variables
4. Deploy - automatic on each push

### Deploy to Railway

1. Connect GitHub repository
2. Add environment variables
3. Deploy - automatic setup for Next.js

## 💡 Usage Examples

### Example 1: Generate React Component (Auto Mode)

**Input:**
```
Create a card component with image, title, and description using React and Tailwind CSS
```

**System Automatically:**
- Detects: UI_DESIGN task
- Selects: Mixtral 8x7B (best for UI)
- Generates: React component with Tailwind styles
- Shows: Task metadata and model used

### Example 2: Optimize Code (Manual Mode)

1. Switch to Manual Mode
2. Select: DeepSeek Coder
3. Input:
```
Optimize this function for better performance:
function findDuplicates(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !result.includes(arr[i])) {
        result.push(arr[i]);
      }
    }
  }
  return result;
}
```

4. Receives: Optimized version with Set-based approach

### Example 3: System Architecture Design

**Input:**
```
Design a scalable architecture for a social media platform with millions of users
```

**System Automatically:**
- Detects: ARCHITECTURE task
- Selects: Groq Llama 3 70B (complex reasoning)
- Generates: Detailed architecture with microservices, database design, caching strategy
- Shows: Full system design with explanations

## 🔐 Security

- **API Keys**: Never commit `.env.local` to Git (use `.env.example`)
- **CORS**: By default, API is only accessible from your app
- **Input Validation**: All inputs are validated before sending to AI
- **Rate Limiting**: Consider implementing rate limiting in production

## 📊 Performance Tips

1. **Use Auto Mode**: The classifier selects the fastest model for each task
2. **Task Specificity**: More specific requests = better responses
3. **Streaming**: Responses stream in real-time, visible immediately
4. **Model Selection**: Groq models are ~3x faster than alternatives

## 🐛 Troubleshooting

### Issue: "GROQ_API_KEY is not set"
- Copy `.env.example` to `.env.local`
- Get free API key from https://console.groq.com
- Add your key to `.env.local`

### Issue: "Model not found"
- Check if the model ID in `lib/model-manager.ts` matches
- Verify Groq API key has access to the model

### Issue: Responses are slow
- Check your internet connection
- Try switching to a faster model in Manual Mode
- Groq models should respond in <1 second

### Issue: 404 on `/api/generate`
- Make sure you're using `POST` request
- Check that `message` is included in request body

## 📚 Learn More

- [Groq Documentation](https://console.groq.com/docs)
- [Vercel AI SDK](https://sdk.vercel.ai)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 📄 License

MIT License - feel free to use and modify

## 🤝 Contributing

Contributions welcome! Feel free to:
- Add new models to the registry
- Improve task classification
- Enhance UI/UX
- Fix bugs

---

**Created with ❤️ | Autonomous AI Assistant | Like v0 but with full control**
