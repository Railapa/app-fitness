import { useEffect, useState, type SubmitEvent } from "react"
import axios from "axios"

type Exercise = {
  id: number,
  name: string,
  muscle: string,
  equipment: string,
  observation: string | null
}

const muscles = ["Abdômen", "Peito", "Costas", "Bíceps", "Tríceps", "Ombros", "Antebraço", "Quadríceps", "Posteriores", "Glúteos", "Adutores", "Panturrilha"]

function App() {

  const [exercises, setExercises] = useState<Exercise[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState("")
  const [muscle, setMuscle] = useState("")
  const [equipment, setEquipment] = useState("")
  const [observation, setObservation] = useState("")
  const [formError, setFormError] = useState("")
  const [openForm, setOpenForm] = useState(false)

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
      return <p className="text-suave">Carregando...</p>
    } else if (error) {
      return <p role="alert" className="text-erro">{error}</p>
    } else if (exercises.length === 0) {
      return <p className="text-suave">Não há exercícios registrados</p>
    } else {
      return (
        <ul className="divide-y divide-linha">
          {exercises.map((item) => (
            <li key={item.id} className="py-4">
              <h2 className="font-titulo text-2xl leading-tight">{item.name}</h2>
              <p className="text-suave">{item.muscle}, {item.equipment}</p>
              {item.observation && <p className="mt-1 text-sm text-suave">{item.observation}</p>}
            </li>
          ))}
        </ul>
      )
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
      setOpenForm(false)
    } catch (err) {
      console.error(err)
      setFormError("Não foi possível cadastrar o exercício")
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <section>
        <h1 className="mb-2 font-titulo text-4xl">Exercícios</h1>
        {renderExercises()}
      </section>

      {!openForm && <button onClick={() => setOpenForm(true)} className="botao-principal mt-4 w-full">Novo exercício</button>}
      {openForm && (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 border-t border-linha pt-6">
          <div className="flex flex-col gap-1">
            <label htmlFor="name">Nome do exercício</label>
            <input className="campo" required placeholder="Ex: Supino reto" type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="muscle">Principal músculo trabalhado</label>
            <select className="campo" required id="muscle" onChange={(e) => setMuscle(e.target.value)} value={muscle}>
              <option disabled value="">Selecionar</option>
              {muscles.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="equipment">Equipamento</label>
            <select className="campo" required id="equipment" onChange={(e) => setEquipment(e.target.value)} value={equipment}>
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
          <div className="flex flex-col gap-1">
            <label htmlFor="observation">Observação</label>
            <input className="campo" placeholder="Opcional" type="text" id="observation" value={observation} onChange={(e) => setObservation(e.target.value)} />
          </div>

          {formError && <p role="alert" className="text-erro">{formError}</p>}

          <div className="flex gap-3">
            <button type="button" onClick={() => setOpenForm(false)} className="botao border border-linha">Cancelar</button>
            <button type="submit" className="botao-principal flex-1">Cadastrar exercício</button>
          </div>

        </form>
      )}
    </main>
  )
}

export default App
