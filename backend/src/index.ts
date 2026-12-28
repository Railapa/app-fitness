import express from "express"
import cors from "cors"
import {prisma} from "./prisma.js"

const app = express()
const PORT = 3000

app.use(cors({origin: "http://localhost:5173"}))

app.get("/health", (req, res) => {
    res.send({status: 'OK'})
})

app.get("/exercises", async (req, res) => {
    const exercises = await prisma.exercise.findMany()
    res.json(exercises)
})

app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})