import { useEffect, useState } from "react"
import axios from "axios"

type Exercise = {
  id: number,
  name: string,
  muscle: string,
  equipment: string,
  observation: string | null
}

function App() {

  const [exercises, setExercises] = useState<Exercise[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function callAPI() {
      try {
        const res = await axios.get<Exercise[]>("http://localhost:3000/exercises")
        setExercises(res.data)
      } catch (err) {
        console.error(err)
        setError("Não foi possível fazer a requisição")
      } finally {
        setLoading(false)
      }
    }

    callAPI()
  }, [])

  function renderExercises() {
    if (loading) {
      return <p>Carregando...</p>
    } else if (error) {
      return <p>{error}</p>
    } else if (exercises.length === 0) {
      return <h2>Não há exercicios registrados</h2>
    } else {
      return exercises.map((item) => (
        <div key={item.id}>
          <h2>Nome do exercicio: {item.name}</h2>
          <p>Musculatura trabalhada: {item.muscle}</p>
          <p>Equipamento: {item.equipment}</p>
          {item.observation && <p>Observação: {item.observation}</p>}
        </div>
      ))
    }
  }

  return (
    <>
      {renderExercises()}
    </>
  )
}

export default App
