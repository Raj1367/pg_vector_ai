import OpenAI from "openai";
import { query } from "../database/postgres.js";
import { configDotenv } from "dotenv";

configDotenv();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const handleQuery = async (userQuery) => {
    try {
        // Clean the user's question
        const input = userQuery.replace(/\n/g, " ").trim();

        // Generate embedding
        const embeddingResponse = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input,
        });

        const embedding = embeddingResponse.data[0].embedding;

        // Search similar documents
        const { rows } = await query(
            `
            SELECT *
            FROM match_documents(
                $1::vector,
                $2,
                $3
            )
            `,
            [
                JSON.stringify(embedding),
                0.5,
                10,
            ]
        );

        // Build context
        const contextText = rows
            .map((row) => row.content.trim())
            .join("\n---\n");

        const messages = [
            {
                role: "system",
                content: `You are a helpful AI assistant for InboxPurge. Answer ONLY using the provided context. If the answer is not present in the context, say "I don't know based on the available information."`,
            },
            {
                role: "user",
                content: `Context: ${contextText} Question: ${userQuery} Answer as simple text: `,
            },
        ];

        const completion = await openai.chat.completions.create({
            model: "gpt-4.1",
            messages,
            temperature: 0.7,
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export default handleQuery;