import json
import os
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from app.vectorstore.pgvector_store import get_vector_store
from typing import AsyncGenerator, List, Dict

async def stream_chat_response(query: str, history: List[Dict]) -> AsyncGenerator[str, None]:
    """
    Streams a RAG-powered chat response using Groq.
    """
    # 1. Retrieve context
    vector_store = get_vector_store()
    retriever = vector_store.as_retriever(search_kwargs={"k": 3})
    docs = retriever.invoke(query)
    
    # 2. Format Context
    context_text = "\n\n".join([f"Document: {doc.metadata.get('title', 'Unknown')} (Page {doc.metadata.get('page', '?')})\nContent: {doc.page_content}" for doc in docs])
    
    # Send citation metadata as the very first chunk so the UI can render it
    citations = [{"title": doc.metadata.get('title'), "page": doc.metadata.get('page')} for doc in docs]
    yield json.dumps({"type": "citations", "data": citations}) + "\n"

    # 3. Setup LLM & Prompt
    llm = ChatGroq(
        api_key=os.getenv("GROQ_API_KEY"),
        model="llama-3.3-70b-versatile",
        temperature=0.3
    )
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert AI Research Assistant. Use the provided context to answer the user's question. If you don't know the answer or the context doesn't contain it, say so. Always cite your sources using the document title and page number provided in the context.\n\nContext:\n{context}"),
        MessagesPlaceholder(variable_name="chat_history"),
        ("user", "{input}")
    ])
    
    # Format history
    chat_history = []
    for msg in history:
        if msg["role"] == "user":
            chat_history.append(HumanMessage(content=msg["content"]))
        else:
            chat_history.append(AIMessage(content=msg["content"]))
            
    chain = prompt | llm
    
    # 4. Stream response
    async for chunk in chain.astream({
        "context": context_text,
        "chat_history": chat_history,
        "input": query
    }):
        # Send text chunks
        if chunk.content:
            yield json.dumps({"type": "text", "data": chunk.content}) + "\n"

