from fastapi import APIRouter, UploadFile, File, HTTPException, Query
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import os
import shutil
import uuid
from app.services.document_processor import process_document
from app.services.search_service import search_documents
from app.services.chat_service import stream_chat_response
from app.services.summary_service import generate_summary
from app.services.explain_service import explain_concept
from app.services.papers_service import get_all_papers
from app.services.flashcards_service import generate_flashcards
from app.services.graph_service import get_knowledge_graph

router = APIRouter()

UPLOAD_DIR = "uploads"
if not os.path.exists(UPLOAD_DIR):
    os.makedirs(UPLOAD_DIR)

class ChatRequest(BaseModel):
    query: str
    history: List[Dict[str, str]] = []

class SummaryRequest(BaseModel):
    title: str
    type: str = "executive"

class ExplainRequest(BaseModel):
    concept: str
    context: Optional[str] = ""
    level: str = "beginner"

class FlashcardRequest(BaseModel):
    title: str
    count: int = 5



@router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    uploaded_files = []
    
    for file in files:
        if not file.filename.endswith(".pdf"):
            continue
            
        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}_{file.filename}")
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Process the document in the background (simplified for now)
        try:
            metadata = process_document(file_path)
            uploaded_files.append({
                "id": file_id,
                "filename": file.filename,
                "status": "processing",
                "metadata": metadata
            })
        except Exception as e:
            print(f"Error processing {file.filename}: {e}")

            
    return {"message": "Files uploaded successfully", "files": uploaded_files}

@router.get("/search")
async def search(q: str = Query(..., description="The search query"), limit: int = Query(5, description="Number of results")):
    try:
        results = search_documents(q, top_k=limit)
        return {"query": q, "results": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/chat")
async def chat(request: ChatRequest):
    """
    Streams the AI chat response using Server-Sent Events (SSE).
    """
    return StreamingResponse(
        stream_chat_response(request.query, request.history),
        media_type="text/event-stream"
    )

@router.post("/summary")
async def summary(request: SummaryRequest):
    try:
        ans = generate_summary(request.title, request.type)
        return {"summary": ans}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/explain")
async def explain(request: ExplainRequest):
    try:
        ans = explain_concept(request.concept, request.context, request.level)
        return {"explanation": ans}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/papers")
async def get_papers():
    try:
        papers = await get_all_papers()
        return {"papers": papers}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stats")
async def get_stats():
    try:
        papers = await get_all_papers()
        return {
            "total_papers": len(papers),
            "total_pages": sum(p.get("page_count", 0) for p in papers if p.get("page_count")),
            "total_authors": len(set(p.get("author") for p in papers if p.get("author")))
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/flashcards")
async def flashcards(request: FlashcardRequest):
    try:
        cards = generate_flashcards(request.title, request.count)
        return {"flashcards": cards}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/graph")
async def graph():
    try:
        data = await get_knowledge_graph()
        return data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



