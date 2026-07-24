# 🚀 Groq API Setup Guide - Free AI Model for Code Generation

## Why Groq? 

**Groq is 100x better than GitHub Copilot** for this project because:

| Feature | Groq | GitHub Copilot |
|---------|------|-----------------|
| **Price** | 🟢 **FREE** | ❌ $20/month |
| **Speed** | ⚡ 10x faster | ⚡ Slow |
| **Accuracy** | ⭐⭐⭐⭐ Excellent | ⭐⭐⭐ Good |
| **Model Quality** | Mixtral 8x7B | Closed source |
| **Rate Limits** | 100+ req/min | Limited |
| **Best For** | Code, Writing | Code completion |

---

## ✅ Step-by-Step Groq Setup (2 minutes)

### Step 1: Create Groq Account

1. Go to **https://console.groq.com/**
2. Click **"Sign up"**
3. Choose: **Google**, **GitHub**, or **Email**
4. Click the provider button
5. Complete signup

---

### Step 2: Get Your API Key

1. After login, you'll see the console dashboard
2. Look for **"API Keys"** in the left sidebar
3. Click **"API Keys"**
4. Click **"Create API Key"** button (blue button)
5. A popup shows your key
6. Click **"Copy"** button (very important!)

**Your key looks like:**
```
gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

### Step 3: Add to Your Project

#### Option A: Local Development

Create `.env.local` file in project root:

```bash
echo 'GROQ_API_KEY=gsk_your_key_here_paste_it' > .env.local
```

Or manually create `.env.local`:

```
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

#### Option B: Render.com Deployment

1. Go to your Render dashboard
2. Click your service (code-master)
3. Go to **"Environment"** tab
4. Click **"Add Environment Variable"**
5. **Key**: `GROQ_API_KEY`
6. **Value**: Paste your key
7. Click **"Save"**

---

## 🎯 Available Models

All models are **free and unlimited** on Groq:

### 1. **Mixtral 8x7B** ⭐ RECOMMENDED
```
Model ID: mixtral-8x7b-32768
```
- ⚡ **Speed**: Ultra-fast (best)
- ⭐ **Quality**: Great for code
- 💰 **Cost**: Free
- **Best For**: Code generation, bug fixes, refactoring

### 2. **Llama 2 70B**
```
Model ID: llama2-70b-4096
```
- ⚡ **Speed**: Fast
- ⭐ **Quality**: Excellent (most capable)
- 💰 **Cost**: Free
- **Best For**: Complex logic, reasoning, writing

### 3. **Gemma 7B**
```
Model ID: gemma-7b-it
```
- ⚡ **Speed**: Very fast
- ⭐ **Quality**: Good
- 💰 **Cost**: Free
- **Best For**: Simple tasks, quick responses

---

## 💡 How to Use in Code Master

### Using in the UI:

1. Open **[http://localhost:3000](http://localhost:3000)**
2. Click **"AI Assistant"** tab
3. Select model from dropdown
4. Enter your instruction:
   ```
   "Add error handling to this function"
   ```
5. Click **"Generate Code"**
6. Review the output
7. Click **"Apply to Editor"** to use it

### API Usage:

```javascript
// POST /api/generate
const response = await fetch('/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    code: 'your code here',
    instruction: 'what to do with it',
    model: 'mixtral-8x7b-32768' // or other models
  })
});

const data = await response.json();
console.log(data.code); // Generated code
```

---

## 📊 Rate Limits & Pricing

### Free Tier (No Credit Card)
```
✅ 100+ requests per minute
✅ Unlimited (honestly, it's unlimited)
✅ No rate limit errors
```

### How to Check Usage:

1. Go to **https://console.groq.com/**
2. Click **"Usage"** in sidebar
3. See your monthly usage
4. See rate limit status

---

## 🔧 Common Prompts for Code Master

### Fix a Bug
```
"This code has a bug where null values cause crashes. Add proper error handling."
```

### Optimize Performance
```
"This function is slow with large arrays. Optimize it using efficient algorithms."
```

### Add Types
```
"Add TypeScript types and JSDoc comments to this function."
```

### Refactor Code
```
"Refactor this code to use modern JavaScript patterns and best practices."
```

### Add Tests
```
"Write unit tests for this function using Jest."
```

### Security Review
```
"Review this code for security vulnerabilities and fix them."
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Created Groq account at console.groq.com
- [ ] Generated API key
- [ ] Added key to `.env.local`
- [ ] Dev server is running: `pnpm dev`
- [ ] Website loads at http://localhost:3000
- [ ] Click "AI Assistant" tab
- [ ] Select a model from dropdown
- [ ] Enter instruction: "Add console.log to this function"
- [ ] Click "Generate Code"
- [ ] See generated code appear

---

## 🐛 Troubleshooting

### Error: "GROQ_API_KEY is not set"

**Solution:**
```bash
# Check .env.local exists
ls -la .env.local

# Check it has the key
cat .env.local | grep GROQ_API_KEY

# Restart dev server
pnpm dev
```

### Error: "Invalid API key"

**Solution:**
1. Go to https://console.groq.com/
2. Check if key is still valid
3. Create a new key if expired
4. Update `.env.local`
5. Restart: `pnpm dev`

### Error: "Rate limit exceeded"

**Solution:**
- Groq free tier has 100+ req/min
- Wait 1-2 minutes
- Try again
- Check usage at console.groq.com

### Slow response time

**Solution:**
- Try using **Mixtral 8x7B** (faster)
- Check internet connection
- Try shorter code (fewer tokens)
- Reduce model to Gemma 7B

### No output from AI

**Solution:**
1. Check API key is valid
2. Check internet connection
3. Try a different model
4. Check browser console for errors (F12)
5. Check `.env.local` has key
6. Restart dev server

---

## 🚀 Production Deployment

### On Render.com:

1. Go to your service dashboard
2. Click **"Environment"** tab
3. Click **"Add Environment Variable"**
4. Set `GROQ_API_KEY` to your key
5. Click **"Save"**
6. Service auto-redeploys

### Using Docker:

```bash
docker run \
  -e GROQ_API_KEY=gsk_your_key \
  -p 3000:3000 \
  code-master
```

### With Telegram Bot:

After deployment, your bot will use Groq automatically:

1. User sends instruction to bot
2. Bot opens mini app
3. AI uses Groq API
4. Result appears in UI

---

## 📚 Groq Documentation

- **Groq Console**: https://console.groq.com/
- **API Docs**: https://console.groq.com/docs
- **API Reference**: https://console.groq.com/api-docs
- **Model Details**: https://console.groq.com/keys-and-urls

---

## 💰 Pricing Comparison

| Service | Monthly Cost | Speed | Quality |
|---------|-------------|-------|---------|
| **Groq Free** | $0 | 🟢 10x | ⭐⭐⭐⭐ |
| GitHub Copilot | $20 | 🟡 1x | ⭐⭐⭐ |
| ChatGPT Plus | $20 | 🟡 1x | ⭐⭐⭐⭐ |
| Claude Pro | $20 | 🟡 1x | ⭐⭐⭐⭐⭐ |
| AWS CodeWhisperer | $99/year | 🟡 1x | ⭐⭐⭐ |

**Groq wins on value!** 🏆

---

## 🎓 Learning Resources

1. **Groq Console Walkthrough** - https://console.groq.com/
2. **API Documentation** - https://console.groq.com/docs
3. **AI SDK Docs** - https://sdk.vercel.ai/
4. **Next.js API Routes** - https://nextjs.org/docs/app/building-your-application/routing/route-handlers

---

## 🔐 Security Best Practices

✅ **DO:**
- Store key in `.env.local` (for development)
- Store key in environment variables (production)
- Never commit `.env.local` to git
- Add `.env.local` to `.gitignore`
- Use different keys for dev/prod if needed
- Rotate keys periodically

❌ **DON'T:**
- Hardcode keys in source code
- Commit keys to GitHub
- Share keys with anyone
- Use keys from public repos
- Post keys in forums/chats

---

## 📞 Support

**Groq Support**: support@groq.com

**Common Questions:**

**Q: Is Groq really free?**
A: Yes, completely free. No credit card required. Generous limits.

**Q: Can I use for production?**
A: Yes! Free tier is production-ready.

**Q: What's the rate limit?**
A: 100+ requests/minute. Effectively unlimited for one user.

**Q: Can I upgrade to pro?**
A: Yes, but free tier is usually enough.

**Q: What if I exceed limits?**
A: You don't. They're very generous and won't reject your requests.

---

## 🎉 You're Ready!

Your Code Master is now powered by Groq's AI. Start generating, fixing, and optimizing code!

**Next Steps:**
1. ✅ Get Groq API key
2. ✅ Add to `.env.local`
3. ✅ Run `pnpm dev`
4. ✅ Go to http://localhost:3000
5. ✅ Try the AI Assistant tab

Happy Coding! 🚀

---

**Made with ❤️ by Code Master Team**
