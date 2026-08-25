# Lemonade AI

Lemonade AI is a comprehensive mental health platform featuring a smart chatbox with AI-driven responses powered by LangGraph, alongside user checklists, alerts, and dashboards.

## Architecture
- **Frontend**: React + Vite + TypeScript
- **Backend**: FastAPI + LangGraph + Ollama
- **Package Manager (Backend)**: `uv`

## Prerequisites
- [Node.js](https://nodejs.org/) installed
- [uv](https://github.com/astral-sh/uv) installed (for managing backend Python dependencies)
- [Ollama](https://ollama.com/) installed and running locally with the `qwen3.5:0.8b` model pulled.

## Getting Started

### 1. Start the Local LLM (Ollama)
Before starting the backend, make sure your Ollama service is running.
```bash
ollama serve
```

In a new terminal, ensure you have the model pulled:
```bash
ollama pull qwen3.5:0.8b
```

### 2. Run the Backend
The backend runs on Python using FastAPI. We use `uv` to manage dependencies efficiently.

1. Navigate to the project root directory.
2. The dependencies are already configured in `pyproject.toml`. To install them and run the server, use:
```bash
uv run uvicorn backend.main:app --reload
```
The API will be available at `http://localhost:8000`.

### 3. Run the Frontend
The frontend is a Vite + React application.

1. Open a new terminal and navigate to the `frontend` folder:
```bash
cd frontend
```
2. Install the necessary Node modules (if not already installed):
```bash
npm install
```
3. Start the Vite development server:
```bash
npm run dev
```
4. Access the web application at `http://localhost:5173`.