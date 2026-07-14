import OpenAI from "openai"
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { query } from "../database/postgres.js";
import { configDotenv } from "dotenv";

configDotenv()
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const handleEmbeddings = async (link) => {
    try {
        // web page loader
        const loader = new CheerioWebBaseLoader(link, { selector: "main" })
        const docs = await loader.load()

        // text splitter
        const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 1000, chunkOverlap: 200 })

        // generate chunks
        const chunks = await splitter.splitDocuments(docs)


        const promises = chunks.map(async (chunk) => {
            // remove new line and replace with space
            const cleanChunk = chunk.pageContent
                .replace(/\n/g, " ")
                .replace(/\s+/g, " ")
                .trim();

            if (!cleanChunk) return;

            // generate embedding
            const embeddingResponse = await openai.embeddings.create({
                model: "text-embedding-3-small",
                input: cleanChunk
            })

            // extract embdeddings
            const embedding = embeddingResponse.data[0].embedding;

            // save embeddings to database
            const createDocument = await query(
                `INSERT INTO documents (content,embedding) 
                 VALUES ($1, $2::vector)`, [cleanChunk,JSON.stringify(embedding)]
            )
        })

        await Promise.all(promises)

    } catch (error) {
        console.log(error.message || error)
    }
}

export default handleEmbeddings