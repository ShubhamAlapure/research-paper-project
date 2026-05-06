import os
from langchain_groq import ChatGroq
from langchain_core.prompts import PromptTemplate

def explain_concept(concept: str, context: str = "", level: str = "beginner"):
    """
    Explains a complex concept at a specific level (beginner, advanced) using Groq.
    """
    llm = ChatGroq(
        api_key=os.getenv("GROQ_API_KEY"),
        model="llama-3.3-70b-versatile",
        temperature=0.3
    )
    
    if level == "beginner":
        level_instruction = "Explain this concept as if you were talking to a high school student. Use analogies, simple language, and avoid heavy jargon."
    else:
        level_instruction = "Explain this concept at a graduate level. Include technical details, mathematical intuitions if applicable, and assume domain knowledge."
        
    template = """
    You are an expert tutor.
    
    Concept to explain: {concept}
    
    {level_instruction}
    
    If the following context is provided, use it to ground your explanation, but feel free to add general knowledge to make it clear.
    Context: {context}
    
    Explanation:
    """
    
    prompt = PromptTemplate.from_template(template)
    chain = prompt | llm
    
    result = chain.invoke({
        "concept": concept,
        "level_instruction": level_instruction,
        "context": context
    })
    
    return result.content
