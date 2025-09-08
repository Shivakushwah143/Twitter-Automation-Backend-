# Personal AI Chatbot Implementation Guide

## Step 1: Project Setup

```bash
# Initialize project
mkdir personal-ai-chatbot
cd personal-ai-chatbot
npm init -y

# Install dependencies
npm install @langchain/core @langchain/google-genai @langchain/langgraph @langchain/community
npm install @qdrant/js-client-rest
npm install -D typescript @types/node ts-node
npm install dotenv

# Initialize TypeScript
npx tsc --init
```
