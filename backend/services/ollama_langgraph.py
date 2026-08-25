from typing import Annotated
from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.graph.message import add_messages
from langchain_core.messages import BaseMessage
from langchain_ollama import ChatOllama

# Define the State for the graph. It holds a list of messages.
class State(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]

# Initialize the model with Qwen
llm = ChatOllama(model="qwen3.5:0.8b")

# Define the chatbot node
def chatbot(state: State):
    return {"messages": [llm.invoke(state["messages"])]}

# Build the graph
graph_builder = StateGraph(State) # type: ignore
graph_builder.add_node("chatbot", chatbot)
graph_builder.add_edge(START, "chatbot")
graph_builder.add_edge("chatbot", END)

app = graph_builder.compile()

def get_chat_response(messages: list[BaseMessage]) -> str:
    """
    Run the LangGraph workflow given the messages state.
    """
    response_state = app.invoke({"messages": messages})
    return response_state["messages"][-1].content
