# Compra — Chat-Based Layout Agent

A web app where you can chat with an AI agent to transform a design layout JSON in real time.

## What it does

- Displays a design layout (Instagram Post 1080×1080) as a wireframe preview
- Lets you chat with Claude to transform the layout via natural language
- Updates the layout JSON and preview live after each instruction
- Supports follow-up instructions using conversation context

## Example prompts to try

- `Convert this design to 9:16`
- `Keep the product large` (follow-up)
- `Move the headline to the top`
- `Move the offer badge higher`
- `Make the headline smaller`
- `Change the headline color to red`
- `Make the discount badge bigger`
- `Center the product image`

---

## Prerequisites

- Node.js v18 or newer
- An Anthropic API key — [get one here](https://console.anthropic.com/)

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/layout-agent.git
cd layout-agent
```

### 2. Set up the backend

```bash
cd server
npm install
cp .env.example .env
```

Edit `server/.env` and add your API key:

```
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
```

### 3. Set up the frontend

```bash
cd ../client
npm install
```

### 4. Run both servers

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project structure

```
layout-agent/
├── client/                      # React + Vite frontend
│   └── src/
│       ├── components/
│       │   ├── ChatWindow.jsx   # Scrollable messages
│       │   ├── ChatInput.jsx    # Input + quick prompts
│       │   ├── MessageBubble.jsx
│       │   ├── WireframePreview.jsx  # Live layout preview
│       │   └── JsonViewer.jsx   # Syntax-highlighted JSON
│       ├── hooks/
│       │   └── useLayoutAgent.js    # All chat + state logic
│       ├── data/
│       │   └── initialLayout.json   # The design JSON
│       └── utils/api.js
│
└── server/                      # Express + Anthropic backend
    ├── routes/chat.js           # POST /api/chat
    ├── services/
    │   ├── llmService.js        # Claude API wrapper
    │   └── layoutTransforms.js  # resizeArtboard, moveNode, etc.
    └── prompts/systemPrompt.js  # The agent's system prompt
```

## Tech stack

| Layer | Tool |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express |
| LLM | Claude claude-sonnet-4-20250514 (Anthropic) |
| State | React useState + custom hook |
