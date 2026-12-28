import express from "express"
import cors from "cors"
import {prisma} from "./prisma.js"

const app = express()
const PORT = 3000

app.use(cors({origin: "http://localhost:5173"}))
app.use(express.json())

app.get("/health", (req, res) => {
    res.send({status: 'OK'})
})

app.get("/exercises", async (req, res) => {
    const exercises = await prisma.exercise.findMany()
    res.json(exercises)
})

app.post("/exercises", async (req, res) => {
    const { name, muscle, equipment, observation } = req.body

    if (typeof name !== "string" || name.trim() === ""){
        res.status(400).json({error: "O nome do exercicio é obrigatório"})
        return 
    } else if(typeof muscle !== "string" || muscle.trim() === ""){
        res.status(400).json({error: "O musculo é obrigatório"}) 
        return 
    } else if (typeof equipment !== "string" || equipment.trim() === ""){
        res.status(400).json({error: "O equipamento é obrigatório"})
        return 
    } else if(observation !== undefined && typeof observation !== "string"){
        res.status(400).json({error: "A observação pode conter apenas textos"})
        return 
    }

    const exercise = await prisma.exercise.create({
        data: {name, muscle, equipment, observation}
    })

    res.status(201).json(exercise)
})

app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})