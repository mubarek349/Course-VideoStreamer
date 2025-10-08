# Professional PDF Chat Application Setup Guide

## ✅ **Updated to Professional Standards**

Your application has been updated to match professional standards with:

- **Professional Gemini Integration**: Uses `gemini-2.0-flash-preview-05-20` with optimized generation config
- **Dual Mode Support**: Both streaming and conversation modes
- **Enhanced Error Handling**: Comprehensive error management and logging
- **Professional UI**: Clean, responsive interface with conversation history
- **Memory Optimization**: Efficient PDF processing with chunking and caching

## Required Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Google Gemini API Configuration
GOOGLE_API_KEY=your_google_api_key_here

# Optional: OpenAI API Configuration (if you want to switch back)
OPENAI_API_KEY=your_openai_api_key_here

# NextAuth Configuration (if using authentication)
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000
```

## Getting a Google API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key
5. Add it to your `.env` file as `GOOGLE_API_KEY=your_key_here`

## Features

### 🚀 **Streaming Mode**
- Real-time response streaming
- Immediate feedback as AI generates responses
- Perfect for single questions

### 💬 **Conversation Mode**
- Maintains conversation history
- Context-aware responses
- Professional chat interface
- Clear conversation history

### 🧠 **Smart Context Management**
- Automatic PDF text extraction
- Intelligent chunking for large documents
- Relevant context selection
- Memory-efficient processing

## API Endpoints

### `/api/ask` - Streaming Questions
```javascript
POST /api/ask
{
  "question": "What is this document about?",
  "streaming": true
}
```

### `/api/conversation` - Conversation Mode
```javascript
POST /api/conversation
{
  "messages": [
    {"role": "user", "content": "Hello"},
    {"role": "assistant", "content": "Hi! How can I help?"},
    {"role": "user", "content": "What is this document about?"}
  ],
  "packageId": "default-package"
}
```

### `/api/test-gemini` - Connection Test
```javascript
GET /api/test-gemini
```

## Testing the Setup

1. **Start the development server**: `npm run dev`
2. **Test the Gemini connection**: Visit `http://localhost:3000/api/test-gemini`
3. **If successful**: You should see `{"success": true, "message": "Gemini API connection successful"}`
4. **If failed**: Check your API key configuration
5. **Test the chat interface**: Visit `http://localhost:3000/chat`

## Professional Configuration

The application now uses professional-grade configuration:

```javascript
// Gemini Model Configuration
{
  model: "gemini-2.0-flash-preview-05-20",
  generationConfig: {
    temperature: 0.7,      // Balanced creativity
    topK: 40,             // Token selection
    topP: 0.95,           // Nucleus sampling
    maxOutputTokens: 1024 // Response length limit
  }
}
```

## Troubleshooting

### Common Issues:

1. **"API key is not configured"**
   - Make sure you have a `.env` file in the root directory
   - Verify the `GOOGLE_API_KEY` variable is set correctly
   - Restart the development server after adding the API key

2. **"API quota exceeded"**
   - Check your Google AI Studio quota limits
   - Wait for quota to reset or upgrade your plan

3. **"Network error"**
   - Check your internet connection
   - Verify the API key is valid and active

4. **Memory issues**
   - The application is configured to handle large PDFs efficiently
   - Uses streaming, chunking, and caching for optimal performance

## File Structure

```
├── app/
│   └── chat/
│       └── page.tsx              # Professional chat interface
├── pages/
│   └── api/
│       ├── ask.ts                # Streaming API endpoint
│       ├── conversation.ts       # Conversation API endpoint
│       └── test-gemini.ts        # Connection test endpoint
├── lib/
│   ├── gemini.ts                 # Professional Gemini integration
│   ├── pdf.ts                    # PDF text extraction
│   ├── textChunking.ts           # Text processing utilities
│   └── cache.ts                  # Memory caching
└── .env                          # Environment configuration
```

## Usage Examples

### Streaming Mode
- Ask a question and watch the response appear in real-time
- Perfect for quick questions and immediate answers

### Conversation Mode
- Maintain context across multiple questions
- View conversation history
- Clear conversation when needed
- Professional chat interface

The application is now production-ready with professional standards!

