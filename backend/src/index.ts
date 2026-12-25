import express from "express"
import cors from "cors"

const app = express()
const PORT = 3000

app.use(cors({origin: "http://localhost:5173"}))

app.get("/health", (req, res) => {
    res.send({status: 'OK'})
})

app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})