# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:5173)
npm run build    # Build for production
npm run preview  # Preview production build
```

## Architecture

This is a React + Vite application that provides a Matrix-styled terminal UI for an n8n chatbot.

**Core Flow:**
- `App.jsx` manages chat state and sends messages to the n8n webhook
- Messages are POSTed to: `https://edgeaimedia.app.n8n.cloud/webhook/507790ec-e379-4463-88de-7b0e3e842b06`
- Bot responses are displayed with a character-by-character typing effect

**Key Components:**
- `MatrixRain` - Canvas-based falling characters animation (katakana + latin)
- `Terminal` - Chat container with header status indicators
- `MessageList` - Displays messages with typing animation for bot responses
- `MessageInput` - Terminal-style input with blinking cursor
- `TypingEffect` - Reveals text character-by-character

**Styling:**
- `styles/matrix.css` - CSS variables, glow effects, scrollbar styling
- `styles/crt.css` - CRT scanline overlay and flicker animation
- Component-specific CSS files colocated with components

## Design Tokens

```css
--bg-color: #0D0208        /* Near-black background */
--primary-green: #00FF41   /* Matrix green */
--secondary-green: #008F11 /* Darker green */
--glow-green: #00FF41      /* Glow effect color */
```
