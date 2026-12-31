import express from "express"
import cors from "cors"
import {prisma} from "./prisma.js"

const app = express()
const PORT = 3000
const muscles = ["Abdômen", "Peito", "Costas", "Bíceps", "Tríceps", "Ombros", "Antebraço", "Quadríceps", "Posteriores", "Glúteos", "Adutores", "Panturrilha"]

const userId = 1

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
        return res.status(400).json({error: "O nome do exercicio é obrigatório"}) 
    } else if(typeof muscle !== "string" || muscle.trim() === ""){
        return res.status(400).json({error: "O musculo é obrigatório"})  
    } else if (typeof equipment !== "string" || equipment.trim() === ""){
        return res.status(400).json({error: "O equipamento é obrigatório"}) 
    } else if(observation !== undefined && typeof observation !== "string"){
        return res.status(400).json({error: "A observação pode conter apenas textos"}) 
    }

    if(!muscles.includes(muscle)){
        return res.status(400).json({error: "Não existe esse musculo na lista"})
    }

    const exercise = await prisma.exercise.create({
        data: {name, muscle, equipment, observation, userId: userId}
    })

    res.status(201).json(exercise)
})

app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})