import os
import asyncpg
import json

async def get_all_papers():
    """
    Fetches unique papers by querying the langchain_pg_embedding table metadata.
    """
    conn = await asyncpg.connect(os.getenv("NEON_DATABASE_URL"))
    try:
        # LangChain PGVector stores metadata in the 'cmetadata' column (JSONB)
        query = """
            SELECT DISTINCT cmetadata->>'title' AS title, 
                            cmetadata->>'author' AS author, 
                            cmetadata->>'source' AS source,
                            MAX((cmetadata->>'page')::int) AS page_count
            FROM langchain_pg_embedding
            GROUP BY cmetadata->>'title', cmetadata->>'author', cmetadata->>'source'
        """
        rows = await conn.fetch(query)
        papers = []
        for row in rows:
            papers.append({
                "title": row['title'],
                "author": row['author'],
                "source": row['source'],
                "page_count": row['page_count']
            })
        return papers
    except Exception as e:
        print(f"Database error fetching papers: {e}")
        # Return fallback if table doesn't exist yet (e.g. no uploads)
        return []
    finally:
        await conn.close()
