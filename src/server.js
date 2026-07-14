import express from "express"
import cors from 'cors'
import helmet from 'helmet'
import { configDotenv } from "dotenv"
import { assertDatabaseConnection } from "./database/postgres.js"
import router from "./routes/routes.js"

configDotenv()
const PORT = process.env.PORT || 8001
const app = express()

app.use(cors())
app.use(helmet())
app.use(express.json())

app.use("/api", router)

const connectToServer = async () => {
    await assertDatabaseConnection()
    app.listen(PORT, () => {
        console.log(`its alive on http://localhost${PORT}`)
    })
}

connectToServer ()
