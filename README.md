# Prompt-to-Quote Generator

An AI-powered quote generator built with Next.js and OpenAI that creates inspirational quotes based on your prompts in different styles.

## Features

- **AI-Powered Generation**: Uses OpenAI's GPT-3.5 to generate unique, contextual quotes
- **Multiple Styles**: Choose from Casual, Funny, Confident, Cheerful, or Friendly tones
- **Local Storage**: Automatically saves your quote history
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Generation**: Get instant AI-generated quotes

## Prerequisites

- Node.js 18+ installed
- An OpenAI API key (get one from [OpenAI Platform](https://platform.openai.com/api-keys))

## Getting Started

### 1. Clone and Install

```bash
npm install
```

### 2. Configure OpenAI API Key

Create a `.env.local` file in the root directory and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-api-key-here
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## How to Use

1. Enter a description for your quote
2. Select a style (Casual, Funny, Confident, Cheerful, or Friendly)
3. Click "Generate Quote" to create your AI-powered quote
4. View your quote history
5. Clear history anytime with the "Clear All" button

## Project Structure

```
app/
├── api/
│   └── generate-quote/       # OpenAI API route
├── components/               # React components
├── hooks/                    # Custom React hooks
├── utils/                    # Utility functions
├── types/                    # TypeScript types
└── constants/                # App constants
```

## Technologies Used

- [Next.js 16](https://nextjs.org) - React framework
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [OpenAI API](https://platform.openai.com) - AI quote generation
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Lucide React](https://lucide.dev) - Icons

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Make sure to add your `OPENAI_API_KEY` environment variable in your Vercel project settings.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

