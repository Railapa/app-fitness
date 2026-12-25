import { useEffect, useState } from "react"
import axios from "axios"

type Health = {
  status: string
}

function App() {

  const [health, setHealth] = useState<Health | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function callAPI() {
      try {
        const res = await axios.get<Health>("http://localhost:3000/health")
        setHealth(res.data)
      } catch (err) {
        console.error(err)
        setError("Não foi possivel fazer a requisição")
      } finally {
        setLoading(false)
      }
    }

    callAPI()
  }, [])

  function conditionalAPI(){
    if(loading){
      return <p>Carregando...</p>
    } else if(error){
      return <p>{error}</p>
    } else {
      return <p>{health?.status}</p>
    }
  }

  return (
    <>
      <h1 className="text-3xl">Status da API: </h1>
      {conditionalAPI()}
    </>
  )
}

export default App
