import os
import json
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from app.vectorstore.pgvector_store import get_vector_store
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain

def generate_flashcards(paper_title: str, num_cards: int = 5):
    """
    Generates Q&A flashcards for a specific paper using Groq.
    """
    vector_store = get_vector_store()
    
    # Retrieve some top chunks from the paper to base the flashcards on
    retriever = vector_store.as_retriever(search_kwargs={"k": 5, "filter": {"title": paper_title}})
    
    llm = ChatGroq(
        api_key=os.getenv("GROQ_API_KEY"),
        model="llama-3.3-70b-versatile",
        temperature=0.3
    )
    
    template = """
    You are an expert tutor creating study materials.
    Based on the following context from a research paper, generate {num_cards} flashcards.
    
    Context: {context}
    
    Format the output EXACTLY as a valid JSON array of objects, with no markdown formatting or extra text.
    Example:
    [
      {{"front": "Question 1", "back": "Answer 1"}},
      {{"front": "Question 2", "back": "Answer 2"}}
    ]
    
    Flashcards:
    """
    
    prompt = PromptTemplate.from_template(template)
    document_chain = create_stuff_documents_chain(llm, prompt)
    retrieval_chain = create_retrieval_chain(retriever, document_chain)
    
    result = retrieval_chain.invoke({"input": f"Generate flashcards for {paper_title}", "num_cards": num_cards})
    
    # Parse the JSON response
    try:
        content = result["answer"].strip()
        if content.startswith("```json"):
            content = content.replace("```json", "").replace("```", "")
        flashcards = json.loads(content)
        return flashcards
    except Exception as e:
        print(f"Error parsing flashcards JSON: {e}")
        return []
