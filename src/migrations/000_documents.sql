-- Enable pgvector
CREATE EXTENSION IF NOT EXISTS vector;

--create table
CREATE TABLE IF NOT EXISTS documents(
    id BIGSERIAL PRIMARY KEY,
    content TEXT,
    -- OpenAI's text-embedding-3-small model returns 1536 numbers
    embedding VECTOR(1536)
);

 --create function to match documents
CREATE OR REPLACE FUNCTION match_documents(
    query_embedding VECTOR(1536),
    match_threshold FLOAT,  -- (Minimum similarity score.)
    match_count INT-- (How many documents should be returned)
)
RETURNS TABLE(
     id bigint,
  content text,
  similarity float
)

LANGUAGE plpgsql

AS $$
BEGIN
    RETURN query
    SELECT
    documents.id,
    documents.content,
    -- <=> (Cosine Distance) measures how different two vectors are.
    -- Smaller distance means more similar.
    -- 1 - distnace
    1 - (documents.embedding <=> query_embedding) as similarity 
    FROM documents
    WHERE 1 - (documents.embedding <=> query_embedding) > match_threshold
    ORDER BY similarity DESC
    LIMIT match_count;
END;
$$;