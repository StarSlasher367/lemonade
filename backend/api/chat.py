from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
from langchain_core.messages import HumanMessage, AIMessage, BaseMessage
from backend.services.ollama_langgraph import get_chat_response

router = APIRouter()

class MessageDict(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[MessageDict]

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
def chat_endpoint(request: ChatRequest):
    # Convert incoming dict to LangChain messages
    langchain_messages: List[BaseMessage] = []
    
    # We add a system message if needed, but for now just process what's passed
    for msg in request.messages:
        if msg.role == 'user':
            langchain_messages.append(HumanMessage(content=msg.content))
        elif msg.role == 'assistant':
            langchain_messages.append(AIMessage(content=msg.content))
            
    # Get response from LangGraph
    ai_response = get_chat_response(langchain_messages)
    
    return ChatResponse(response=ai_response)
