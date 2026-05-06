from app.vectorstore.pgvector_store import get_vector_store

def search_documents(query: str, top_k: int = 5):
    """
    Performs a semantic search against the Neon pgvector store.
    """
    vector_store = get_vector_store()
    
    # Perform similarity search
    results = vector_store.similarity_search_with_score(query, k=top_k)
    
    formatted_results = []
    for doc, score in results:
        formatted_results.append({
            "content": doc.page_content,
            "metadata": doc.metadata,
            "score": score
        })
        
    return formatted_results
