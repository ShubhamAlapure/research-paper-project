import fitz  # PyMuPDF
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_core.documents import Document
from app.vectorstore.pgvector_store import add_documents_to_store
import os

def process_document(file_path: str):
    """
    Extracts text from a PDF, chunks it, and stores it in Neon pgvector.
    """
    try:
        # 1. Extract text and metadata
        doc = fitz.open(file_path)
        
        file_name = os.path.basename(file_path)
        title = doc.metadata.get("title") or file_name
        author = doc.metadata.get("author") or "Unknown"
        
        # 2. Chunk text using LangChain
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=100,
            length_function=len,
        )
        
        chunks = []
        for page_num, page in enumerate(doc):
            text = page.get_text()
            if not text.strip():
                continue
                
            page_chunks = text_splitter.split_text(text)
            
            for i, chunk_text in enumerate(page_chunks):
                chunk = Document(
                    page_content=chunk_text,
                    metadata={
                        "source": file_name,
                        "title": title,
                        "author": author,
                        "page": page_num + 1,
                        "chunk_index": i
                    }
                )
                chunks.append(chunk)
                
        # 3. Add to Neon pgvector
        if chunks:
            add_documents_to_store(chunks)
            print(f"Successfully indexed {len(chunks)} chunks from {file_name}")
        
        return {
            "title": title,
            "author": author,
            "page_count": len(doc),
            "chunk_count": len(chunks),
            "status": "indexed"
        }
    except Exception as e:
        print(f"Error in process_document: {e}")
        raise e
