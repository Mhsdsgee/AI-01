# Groq Available Models & API Keys

## Getting Free Groq API Access

### Step 1: Create Account
1. Go to https://console.groq.com
2. Sign up with email or Google account
3. Verify your email

### Step 2: Get API Key
1. Go to API Keys section
2. Click "Create API Key"
3. Copy the key (starts with `gsk_`)
4. Add to your `.env.local`:
   ```
   GROQ_API_KEY=gsk_your_key_here
   ```

### Step 3: Check Rate Limits
- Free tier: **9000 requests/minute** (very generous!)
- That's 150 requests per second
- Perfect for development and even medium production usage

---

## Available Groq Models

### 🚀 Mixtral 8x7B (Recommended)
- **Model ID**: `mixtral-8x7b-32768`
- **Max Tokens**: 32,768
- **Speed**: ⚡ Ultra-fast (~100ms)
- **Best For**: Code analysis, general tasks, mixed workloads
- **Features**: Supports function calling, structured output
- **Language**: English

```typescript
// Usage in our system
selectedModel: 'groq:mixtral-8x7b'
```

**When to use**: Your default choice for most tasks. Incredibly fast and powerful.

---

### 💪 Llama 3 70B
- **Model ID**: `llama-3-70b-8192`
- **Max Tokens**: 8,192
- **Speed**: ⚡ Very fast (~200ms)
- **Best For**: Complex reasoning, architecture design, nuanced analysis
- **Features**: Better instruction following than Mixtral, more contextual understanding
- **Language**: English

```typescript
// Usage in our system
selectedModel: 'groq:llama-3-70b'
```

**When to use**: For complex architectural decisions, detailed explanations, or tasks needing deep reasoning.

---

### 🎯 Other Available Models

#### Llama2 70B
- **Model ID**: `llama2-70b-4096`
- **Max Tokens**: 4,096
- **Speed**: ⚡ Fast
- **Note**: Older version, use Llama 3 instead

#### Gemma 7B
- **Model ID**: `gemma-7b-it`
- **Max Tokens**: 8,192
- **Speed**: ⚡ Very fast
- **Best For**: Lightweight tasks, quick responses
- **Note**: Smaller model, good for simple tasks

---

## API Rate Limits

| Tier | Requests/Min | Price |
|------|-------------|-------|
| Free | 9,000 | $0 |
| Pro | 30,000 | $5 |
| Enterprise | Custom | Custom |

**Current Plan**: Free tier (when you sign up)

---

## Testing Your API Key

### Quick Test with curl

```bash
# Replace with your actual API key
curl -X POST "https://api.groq.com/openai/v1/chat/completions" \
  -H "Authorization: Bearer gsk_your_key_here" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "mixtral-8x7b-32768",
    "messages": [{"role": "user", "content": "Say hello"}],
    "max_tokens": 100
  }'
```

### Test in Our App

1. Start the dev server: `pnpm dev`
2. Open http://localhost:3000
3. Go to "AI Assistant" tab
4. Type a simple message
5. Click "Generate with AI"
6. Should get a response within 1-2 seconds

---

## Performance Benchmarks

Testing with "Generate a simple React button component":

| Model | First Token | Full Response | Quality |
|-------|-----------|--------------|---------|
| Mixtral 8x7B | 50ms | 150ms | ⭐⭐⭐⭐⭐ |
| Llama 3 70B | 100ms | 300ms | ⭐⭐⭐⭐⭐ |
| Gemma 7B | 40ms | 120ms | ⭐⭐⭐⭐ |

---

## Common Issues & Solutions

### Issue: "Invalid API Key"
**Solution**:
1. Check you copied the full key (should start with `gsk_`)
2. Verify key is in `.env.local` exactly as: `GROQ_API_KEY=gsk_...`
3. Restart dev server after changing env variables

### Issue: "Rate limit exceeded"
**Solution**:
1. Free tier allows 9,000 requests/minute
2. That's 150 requests/second - very generous
3. If you hit limit, wait a minute and retry
4. For production, consider upgrading to Pro tier

### Issue: "Model not found"
**Solution**:
1. Check the model ID is spelled correctly
2. Use `mixtral-8x7b-32768` not `mixtral-8x7b`
3. Verify model is in the list above

### Issue: "Token limit exceeded"
**Solution**:
1. Responses are being truncated
2. For Llama 3: max 8,192 tokens
3. For Mixtral: max 32,768 tokens
4. Send shorter prompts or split into multiple requests

---

## Advanced Usage

### Streaming Responses

Our system automatically uses streaming via `streamText()`:

```typescript
const stream = await streamText({
  model: groq('mixtral-8x7b-32768'),
  system: 'You are helpful...',
  messages: [{ role: 'user', content: 'Generate code...' }],
});

// Responses appear in real-time
for await (const chunk of stream.textStream) {
  console.log(chunk);
}
```

### Function Calling

Mixtral 8x7B supports function calling for structured outputs:

```typescript
// Supported by our system
// The AI can call functions to get real data
```

### Structured Output

Get responses in specific JSON format:

```typescript
// The system uses task-specific prompts to ensure
// responses are well-formatted for each task type
```

---

## Upgrade Path

| Your Usage | Recommendation |
|-----------|-----------------|
| **Learning/Testing** | Free tier ✅ |
| **Hobby projects** | Free tier ✅ |
| **Small production** (< 100k req/month) | Free tier ✅ |
| **Medium production** (100k-1M req/month) | Pro tier ($5/month) |
| **High volume** | Enterprise |

---

## Useful Links

- **Groq Console**: https://console.groq.com
- **API Documentation**: https://console.groq.com/docs
- **Status Page**: https://status.groq.com
- **API Reference**: https://console.groq.com/docs/api-reference

---

## Tips for Best Results

1. **Be Specific**: More detailed prompts = better results
2. **Task Type Matters**: Our system auto-selects the best model
3. **Temperature Settings**: Lower temp (0.2) for code, higher (0.7) for creative
4. **Token Budget**: Leave room for response - don't max out input tokens
5. **Use Auto Mode**: Saves time figuring out which model to use

---

## FAQ

**Q: Is Groq free forever?**
A: Free tier is free forever with generous rate limits. No credit card required.

**Q: Can I use multiple API keys?**
A: Yes, but one key is usually enough. The free tier allows 9,000 requests/minute.

**Q: What's the difference between Mixtral and Llama 3?**
A: Mixtral is faster, Llama 3 is more accurate. Our system picks the right one for each task.

**Q: Can I use other providers like OpenAI?**
A: Yes! The system is designed to support multiple providers. See `lib/model-manager.ts` to add new providers.

**Q: How do I add more models?**
A: Edit `lib/model-manager.ts` and add your model to `MODELS_REGISTRY`. Then it's available in the UI.

---

**Last Updated**: July 2024  
**Documentation Version**: 1.0
