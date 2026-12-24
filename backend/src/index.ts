import express from "express"

const app = express()
const PORT = 3000

app.get("/health", (req, res) => {
    res.send({status: 'OK'})
})

app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`)
})