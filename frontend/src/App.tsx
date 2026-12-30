import { useEffect, useState } from "react"
import axios from "axios"
import { ExerciseList } from "./components/ExerciseList"
import type { Exercise } from "./types"
import { ExerciseForm } from "./components/ExerciseForm"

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

  function onCreated(exercise: Exercise){
    setExercises([...exercises, exercise])
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <section>
        <h1 className="mb-2 font-titulo text-4xl">Exercícios</h1>
        <ExerciseList loading={loading} error={error} exercises={exercises}/>
      </section>

        <ExerciseForm onCreated={onCreated} />
    </main>
  )
}

export default App
