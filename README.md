# 🚀 Code Master - AI-Powered Code Editor for Telegram

**Code Master** is a powerful AI-assisted code editor built with Next.js that allows you to generate, modify, and manage code directly from a Telegram Mini App. It integrates with **Groq's free API** (better than GitHub Copilot) and includes full Git support for commits and pushes.

## ✨ Features

- 🤖 **AI Code Generation** - Use Groq Mixtral 8x7B (best free model for coding)
- 📝 **Code Editing** - Real-time code editor with line numbers
- 🔧 **AI-Powered Refactoring** - Ask AI to fix, optimize, or enhance your code
- 📦 **Git Integration** - Commit and push changes directly from the UI
- 💬 **Multiple AI Models** - Choose between Mixtral, Llama 2, or Gemma
- 📱 **Telegram Mini App Support** - Seamless integration with Telegram bots
- 🎨 **Beautiful UI** - Dark theme optimized for coding

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 + React 19 + Tailwind CSS
- **AI**: Groq API (Free, Ultra-Fast)
- **Version Control**: Git (commit/push from UI)
- **Backend**: Next.js API Routes
- **Deployment**: Render.com

## 📋 Prerequisites

1. **Groq API Key** (FREE) - Get it from [console.groq.com](https://console.groq.com/)
2. **Git** - For version control
3. **Node.js 18+** - For local development
4. **pnpm** - Package manager (recommended)

## 🚀 Quick Start

### 1. Clone or Download the Project

```bash
git clone <your-repo-url>
cd code-master
pnpm install
```

### 2. Set Up Environment Variables

Create `.env.local` file:

```env
GROQ_API_KEY=your_free_api_key_from_groq
```

Get your free Groq API key:
1. Go to [console.groq.com](https://console.groq.com/)
2. Sign up/Login
3. Create an API key
4. Copy and paste it into `.env.local`

### 3. Configure Git (First Time)

```bash
git config user.name "Your Name"
git config user.email "your@email.com"
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### Code Editor Tab
- Write or paste your code
- View line count
- Copy code to clipboard

### AI Assistant Tab
1. Enter your instruction (e.g., "Add error handling", "Optimize performance")
2. Select AI model (Mixtral 8x7B recommended)
3. Click "Generate Code"
4. Review the generated code
5. Click "Apply to Editor" to use it

### Git Control Tab
1. **Configure Git**: Set your name and email
2. **Commit**: Write a message and commit changes
3. **Push**: Push to your remote repository (origin/main)
4. **Check Status**: View modified files
5. **View History**: See recent commits

## 🎯 Available AI Models

- **Mixtral 8x7B** ⭐ (Recommended) - Best for code, ultra-fast
- **Llama 2 70B** - Most capable, great for complex tasks
- **Gemma 7B** - Lightweight, good for simple tasks

All models are **completely free** on Groq!

## 🔑 AI Capabilities

Ask the AI to:
- ✅ Fix bugs in your code
- ✅ Add TypeScript types
- ✅ Optimize performance
- ✅ Add error handling
- ✅ Write JSDoc comments
- ✅ Refactor code structure
- ✅ Add test cases
- ✅ Convert between languages

## 📦 Deployment on Render.com

### Option 1: Using Git (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create Render Service**
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Fill in settings:
     - **Build Command**: `pnpm install && pnpm build`
     - **Start Command**: `pnpm start`
   - Add environment variable `GROQ_API_KEY`
   - Deploy

3. **Set up Telegram Bot** (if using as Mini App)
   - Update webhook URL in Telegram bot settings

### Option 2: Using render.yaml

Add `render.yaml` to your repo root:

```yaml
services:
  - type: web
    name: code-master
    env: node
    plan: free
    buildCommand: pnpm install && pnpm build
    startCommand: pnpm start
    envVars:
      - key: GROQ_API_KEY
        sync: false
```

## 🔗 Telegram Integration

To use as a Telegram Mini App:

1. **Create a Telegram Bot** via [@BotFather](https://t.me/botfather)
2. **Get Bot Token** and Chat ID
3. **Set Webhook URL** to your deployed app URL
4. **Add Mini App Button** in bot commands
5. **Update `.env.local`**:
   ```env
   TELEGRAM_BOT_TOKEN=your_bot_token
   ```

## 🛡️ Security Notes

- ✅ Groq API keys are safe (server-side only)
- ✅ Git operations run on server
- ✅ No code stored persistently
- ✅ Use environment variables for secrets
- ✅ Add `.env.local` to `.gitignore`

## 📊 API Endpoints

### POST `/api/generate`
Generate or modify code with AI

**Request:**
```json
{
  "code": "your code here",
  "instruction": "what to do with it",
  "model": "mixtral-8x7b-32768"
}
```

### POST `/api/git`
Git operations (commit, push, status, log)

**Actions:**
- `commit` - Create a commit
- `push` - Push to remote
- `status` - Get repo status
- `log` - Get commit history
- `config` - Set git user config

## 🐛 Troubleshooting

### "GROQ_API_KEY is not set"
- Check `.env.local` file exists
- Restart dev server: `pnpm dev`

### Git errors when pushing
- Make sure you have write access to the repository
- Check remote URL: `git remote -v`
- Verify Git config: `git config --global user.name`

### AI not responding
- Check Groq API key is valid
- Check internet connection
- Try a different model
- Check rate limits at console.groq.com

## 📝 Examples

### Fix a Bug
**Instruction:** "This code has a bug where arrays with null values aren't handled. Fix it."

### Optimize Performance
**Instruction:** "This function is inefficient with large arrays. Optimize it using efficient algorithms."

### Add Types
**Instruction:** "Add TypeScript types and JSDoc comments to this JavaScript function."

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📄 License

MIT License - Feel free to use for any purpose

## 💡 Tips & Tricks

1. **Chunk Large Code**: For better results, process code in 50-100 line chunks
2. **Be Specific**: More detailed instructions = better results
3. **Use Commit Messages**: Good commits help track changes
4. **Model Selection**: Use Mixtral for balanced performance, Llama 70B for complex tasks
5. **Regular Commits**: Commit frequently for easier debugging

## 🚀 Next Steps

1. ✅ Set up Groq API key
2. ✅ Run locally and test
3. ✅ Connect to GitHub
4. ✅ Deploy to Render.com
5. ✅ Integrate with Telegram Bot

## 📞 Support

For issues:
- Check the troubleshooting section
- Review Groq API documentation: [console.groq.com](https://console.groq.com/)
- Check Next.js docs: [nextjs.org](https://nextjs.org/)

---

**Made with ❤️ by Code Master Team**

Happy Coding! 🎉
