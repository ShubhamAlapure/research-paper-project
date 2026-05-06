import os
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate
from app.vectorstore.pgvector_store import get_vector_store
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain.chains import create_retrieval_chain

def generate_summary(paper_title: str, summary_type: str = "executive"):
    """
    Generates a specific type of summary for a given paper using Groq.
    Types: 'executive', 'methodology', 'findings', 'limitations'
    """
    vector_store = get_vector_store()
    
    # Retrieve documents belonging to the specific paper
    retriever = vector_store.as_retriever(search_kwargs={"k": 10, "filter": {"title": paper_title}})
    
    llm = ChatGroq(
        api_key=os.getenv("GROQ_API_KEY"),
        model="llama-3.3-70b-versatile",
        temperature=0.2
    )

    
    prompts = {
        "executive": "Provide a comprehensive executive summary of the following research paper. Include the main problem, the approach, and the key results.",
        "methodology": "Explain the methodology used in the following research paper. Detail the experiments, datasets, and architecture.",
        "findings": "List and explain the key findings and results of the following research paper. Use bullet points.",
        "limitations": "Identify and explain the limitations and future work discussed in the following research paper."
    }
    
    system_prompt = prompts.get(summary_type, prompts["executive"]) + "\n\nContext:\n{context}"
    
    prompt = PromptTemplate.from_template(system_prompt)
    
    document_chain = create_stuff_documents_chain(llm, prompt)
    retrieval_chain = create_retrieval_chain(retriever, document_chain)
    
    result = retrieval_chain.invoke({"input": f"Summarize {paper_title}"})
    
    return result["answer"]
