# 🚀 Code Master - Complete Setup Guide

## ✅ What's Included

Your **Code Master** application is fully configured and ready to use. Here's what's been set up:

### ✨ Features
- 🤖 **AI-Powered Code Generation** - Using Groq's free API (Mixtral 8x7B)
- 📝 **Real-time Code Editor** - Write, paste, and edit code
- 🔧 **Code Refactoring** - Ask AI to fix, optimize, or enhance code
- 📦 **Git Integration** - Commit and push changes directly from UI
- 💬 **Multiple AI Models** - Mixtral, Llama 2, Gemma
- 📱 **Telegram Mini App Ready** - Built for Telegram integration
- 🎨 **Beautiful Dark Theme** - Optimized for coding

---

## 🛠️ Quick Setup (5 minutes)

### Step 1: Get Groq API Key (FREE)

1. Go to **[console.groq.com](https://console.groq.com/)** 
2. Sign up or log in with Google/GitHub
3. Click **"API Keys"** in the left sidebar
4. Click **"Create API Key"**
5. Copy the key

> 💡 **Note**: Groq API is completely free with generous rate limits!

### Step 2: Configure Environment

Create `.env.local` file in the project root:

```bash
# Copy the template
cp .env.example .env.local
```

Edit `.env.local` and add your Groq API key:

```env
GROQ_API_KEY=gsk_your_api_key_here_paste_it
```

### Step 3: Configure Git (First Time Only)

```bash
git config user.name "Your Name"
git config user.email "your@email.com"
```

Or use the Git Configuration panel in the app to set it interactively.

### Step 4: Run Locally

```bash
pnpm dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 📖 How to Use

### Tab 1: Code Editor
- **Write/Paste Code** - Enter your code in the editor
- **View Line Count** - See total lines at the bottom right
- **Copy Code** - Click the "Copy Code" button at the top
- **Live Preview** - See your code on the right panel

### Tab 2: AI Assistant 
1. **Select Model** - Choose AI model (Mixtral recommended)
2. **Write Instruction** - Tell AI what to do:
   - "Add error handling"
   - "Optimize performance"
   - "Add TypeScript types"
   - "Write JSDoc comments"
3. **Generate** - Click "Generate Code"
4. **Apply** - Review and click "Apply to Editor"

### Tab 3: Git Control
1. **Configure Git** - Set your name and email (first time only)
2. **Write Commit Message** - Describe your changes
3. **Commit** - Click "Commit" to save changes locally
4. **Push** - Click "Push to Remote" to upload to GitHub
5. **Check Status** - View modified files
6. **View History** - See last 10 commits

---

## 🌐 Deploy to Render.com (5 minutes)

### Option 1: Using GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Code Master setup"
   git push origin main
   ```

2. **Go to [render.com](https://render.com)**

3. **Create Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repo
   - Click "Connect"

4. **Configure Service**
   - **Name**: `code-master` (or any name)
   - **Environment**: `Node`
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Plan**: Free (recommended for testing)

5. **Add Environment Variable**
   - Click "Add Environment Variable"
   - **Key**: `GROQ_API_KEY`
   - **Value**: (paste your Groq API key)
   - Click "Save"

6. **Deploy**
   - Click "Deploy"
   - Wait 3-5 minutes for deployment
   - Get your live URL: `https://code-master-xxxx.onrender.com`

### Option 2: Docker Deployment

```bash
# Build image
docker build -t code-master .

# Run locally
docker run -p 3000:3000 -e GROQ_API_KEY=your_key code-master
```

---

## 🤖 AI Model Selection

All models are **completely free** on Groq!

| Model | Speed | Quality | Best For |
|-------|-------|---------|----------|
| **Mixtral 8x7B** ⭐ | ⚡⚡⚡ Ultra-fast | ⭐⭐⭐ Great | Code generation & fixes |
| Llama 2 70B | ⚡⚡ Fast | ⭐⭐⭐⭐ Excellent | Complex tasks & reasoning |
| Gemma 7B | ⚡ Fast | ⭐⭐ Good | Simple queries & small tasks |

**Recommendation**: Use **Mixtral 8x7B** for best balance of speed and quality.

---

## 💡 Pro Tips & Examples

### Example 1: Fix a Bug
**Code:**
```javascript
function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price);
}
```

**Instruction:** "This function crashes if items array has null values. Add proper error handling."

**AI will generate:** Code with null checks and error handling.

---

### Example 2: Add TypeScript Types
**Code:**
```javascript
function getUserData(userId, options) {
  // fetch user data
}
```

**Instruction:** "Add TypeScript types and JSDoc comments to this function."

**AI will generate:** Fully typed function with documentation.

---

### Example 3: Optimize Performance
**Code:**
```javascript
function findDuplicates(arr) {
  return arr.filter((item, index) => arr.indexOf(item) !== index);
}
```

**Instruction:** "Optimize this function for large arrays (10,000+ items)."

**AI will generate:** O(n) solution using Set instead of O(n²) approach.

---

## 🔗 Telegram Mini App Integration

To use as a Telegram Mini App:

### 1. Create Telegram Bot
- Chat with [@BotFather](https://t.me/botfather)
- Send `/newbot`
- Follow instructions, get bot token

### 2. Set Webhook
```bash
# Replace YOUR_TOKEN and YOUR_URL
curl -X POST https://api.telegram.org/botYOUR_TOKEN/setWebhook \
  -H "Content-Type: application/json" \
  -d '{"url": "https://code-master-xxxx.onrender.com/api/webhook"}'
```

### 3. Add Bot Commands
With @BotFather:
- Send `/setcommands`
- Choose your bot
- Paste:
```
editor - Open Code Master
ai - Generate code
git - Control version
help - Show help
```

### 4. Test in Telegram
- Find your bot (search @YourBotName)
- Send `/editor`
- Mini app should open!

---

## 🐛 Troubleshooting

### "GROQ_API_KEY is not set"
**Solution:**
- Check `.env.local` file exists
- Make sure `GROQ_API_KEY=` line is there
- Restart dev server: `pnpm dev`
- Check you didn't paste extra spaces

### "Module not found" errors
**Solution:**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
pnpm install
pnpm dev
```

### AI not generating code
**Solution:**
- Check Groq API key is valid
- Check internet connection
- Try a different model
- Check rate limits at https://console.groq.com/

### Git push fails
**Solution:**
```bash
# Make sure git config is set
git config user.name "Your Name"
git config user.email "your@email.com"

# Check remote is correct
git remote -v
```

### Rate limit exceeded
**Solution:**
- Groq has generous free limits (100+ requests/min)
- Wait a minute and try again
- Check https://console.groq.com/ for usage stats

---

## 📦 Project Structure

```
code-master/
├── app/
│   ├── api/
│   │   ├── generate/route.ts    # AI code generation endpoint
│   │   └── git/route.ts          # Git operations endpoint
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── textarea.tsx
│   │   └── tabs.tsx
│   ├── code-editor.tsx           # Code editor component
│   ├── ai-assistant.tsx          # AI assistant panel
│   └── git-panel.tsx             # Git control panel
├── public/                       # Static assets
├── .env.example                  # Environment template
├── package.json                  # Dependencies
├── render.yaml                   # Render.com config
└── Dockerfile                    # Docker config
```

---

## 🚀 Next Steps

- [ ] Get Groq API key
- [ ] Add to `.env.local`
- [ ] Run `pnpm dev` locally
- [ ] Test the AI and Git features
- [ ] Push to GitHub
- [ ] Deploy to Render.com
- [ ] (Optional) Connect to Telegram Bot

---

## 📚 Useful Resources

- **Groq Console**: https://console.groq.com/
- **Render.com**: https://render.com/
- **Next.js Docs**: https://nextjs.org/docs
- **AI SDK Docs**: https://sdk.vercel.ai/
- **Telegram Bot API**: https://core.telegram.org/bots/api
- **Git Docs**: https://git-scm.com/doc

---

## ⚙️ Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | ✅ Yes | Your Groq API key (free from console.groq.com) |
| `TELEGRAM_BOT_TOKEN` | ❌ No | Telegram bot token (if using as mini app) |
| `NODE_ENV` | ❌ No | Set to `production` for deployments |

---

## 📞 Need Help?

1. **Check this guide** - Most issues are covered above
2. **Check Groq Status** - https://console.groq.com/
3. **Check Render Logs** - Go to your Render dashboard → Logs
4. **Check Git Config** - Run `git config --global --list`

---

## 🎉 You're All Set!

Your **Code Master** application is ready to go:

1. ✅ AI models configured (Groq free API)
2. ✅ Git integration ready
3. ✅ Local development ready
4. ✅ Production deployment ready
5. ✅ Telegram mini app support included

**Happy Coding!** 🚀

---

**Questions?** Check the README.md for more detailed information.

**Made with ❤️ by Code Master Team**
