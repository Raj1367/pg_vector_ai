import { configDotenv } from "dotenv"
import { Pool } from "pg"
configDotenv()

const pool= new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

export const query = async (text, params) => {
    try {
        const result = await pool.query(text, params)
        return result
    } catch (error) {
        console.log(error || error.message)
    }
}

export const assertDatabaseConnection = async () => {
    try {
        await pool.query("SELECT 1;")
        console.log("connected to database")
    } catch (error) {
        console.log(error || error.message)
    }
}