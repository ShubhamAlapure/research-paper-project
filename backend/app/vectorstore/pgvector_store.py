import os
from langchain_postgres import PGVector
from langchain_huggingface import HuggingFaceEmbeddings
from dotenv import load_dotenv

load_dotenv()

def get_vector_store():
    """
    Initializes and returns the PGVector store using Neon Serverless Postgres.
    """
    connection_string = os.getenv("NEON_DATABASE_URL")
    if not connection_string:
        raise ValueError("NEON_DATABASE_URL environment variable is not set")
    
    # We will use local HuggingFace embeddings (no API key required)
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # Initialize the vector store
    # The collection_name allows us to partition different projects or namespaces
    vector_store = PGVector(
        embeddings=embeddings,
        collection_name="research_papers",
        connection=connection_string,
        use_jsonb=True,
    )
    
    return vector_store

def add_documents_to_store(chunks):
    """
    Adds document chunks to the vector store.
    """
    vector_store = get_vector_store()
    vector_store.add_documents(chunks)
    return True
