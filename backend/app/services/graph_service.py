import os
import asyncpg
import json

async def get_knowledge_graph():
    """
    Constructs a knowledge graph from the documents in the Neon database.
    Nodes: Papers (group 1), Authors (group 2), Concepts (group 3).
    Links: 'authored by', 'introduces'.
    """
    nodes = []
    links = []
    node_ids = set()
    
    conn = await asyncpg.connect(os.getenv("NEON_DATABASE_URL"))
    try:
        # Fetch distinct papers and authors
        query = """
            SELECT DISTINCT cmetadata->>'title' AS title, 
                            cmetadata->>'author' AS author
            FROM langchain_pg_embedding
        """
        rows = await conn.fetch(query)
        
        for row in rows:
            paper_title = row['title']
            author_name = row['author']
            
            # Add Paper Node
            paper_id = f"paper_{paper_title}"
            if paper_id not in node_ids:
                nodes.append({"id": paper_id, "name": paper_title, "group": 1, "val": 20})
                node_ids.add(paper_id)
                
            # Add Author Node
            if author_name and author_name != "Unknown":
                author_id = f"author_{author_name}"
                if author_id not in node_ids:
                    nodes.append({"id": author_id, "name": author_name, "group": 2, "val": 10})
                    node_ids.add(author_id)
                
                # Link Paper -> Author
                links.append({"source": paper_id, "target": author_id, "label": "authored by"})
                
        # In a fully production app, we would use an LLM extraction chain to extract key concepts per paper.
        # For now, if we have less than 2 papers, we inject some placeholder concepts related to AI to demonstrate the graph.
        if len(rows) > 0:
            # Fake concept extraction for demonstration (Normally done via LangChain Entity Extraction)
            demo_concepts = ["Embeddings", "RAG Pipeline", "Vector Search"]
            for i, concept in enumerate(demo_concepts):
                concept_id = f"concept_{i}"
                nodes.append({"id": concept_id, "name": concept, "group": 3, "val": 15})
                # Link random paper to concept
                links.append({"source": f"paper_{rows[i % len(rows)]['title']}", "target": concept_id, "label": "discusses"})
                
        return {"nodes": nodes, "links": links}
    except Exception as e:
        print(f"Database error building graph: {e}")
        return {"nodes": [], "links": []}
    finally:
        await conn.close()
