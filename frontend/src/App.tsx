import { useEffect, useState, type SubmitEvent } from "react"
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
  const [name, setName] = useState("")
  const [muscle, setMuscle] = useState("")
  const [equipment, setEquipment] = useState("")
  const [observation, setObservation] = useState("")
  const [formError, setFormError] = useState("")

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
      return <h2>Não há exercícios registrados</h2>
    } else {
      return exercises.map((item) => (
        <div key={item.id}>
          <h2>Nome do exercício: {item.name}</h2>
          <p>Musculatura trabalhada: {item.muscle}</p>
          <p>Equipamento: {item.equipment}</p>
          {item.observation && <p>Observação: {item.observation}</p>}
        </div>
      ))
    }
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setFormError("")

    try {
      const res = await axios.post<Exercise>("http://localhost:3000/exercises", { name, muscle, equipment, observation })
      setExercises([...exercises, res.data])

      setName("")
      setMuscle("")
      setEquipment("")
      setObservation("")
    } catch (err) {
      console.error(err)
      setFormError("Erro ao enviar o formulario")
    }
  }

  return (
    <>
      <div>
        <h1>Exercícios cadastrados: </h1>
        {renderExercises()}
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Nome do exercício</label>
          <input required placeholder="Ex: Supino reto" type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="muscle">Principal musculatura trabalhada no exercício</label>
          <input required placeholder="Ex: Peito" type="text" id="muscle" value={muscle} onChange={(e) => setMuscle(e.target.value)} />
        </div>
        <div>
          <label htmlFor="equipment">Equipamento utilizado no exercício</label>
          <select required id="equipment" onChange={(e) => setEquipment(e.target.value)} value={equipment}>
            <option disabled value="">Selecionar</option>
            <option value="Barra">Barra</option>
            <option value="Halteres">Halteres</option>
            <option value="Máquina">Máquina</option>
            <option value="Polia">Polia</option>
            <option value="Peso corporal">Peso corporal</option>
            <option value="Elástico">Elástico</option>
            <option value="Outro">Outro</option>
          </select>
        </div>
        <div>
          <label htmlFor="observation">Observação do exercício</label>
          <input placeholder="Opcional" type="text" id="observation" value={observation} onChange={(e) => setObservation(e.target.value)} />
        </div>

        {formError && <p>{formError}</p>}

        <button type="submit">Cadastrar exercício</button>

      </form>
    </>
  )
}

export default App
