import type { Exercise } from "../types"

type ExerciseListProps = {
    exercises: Exercise[],
    loading: boolean,
    error: string
}

export const ExerciseList = ({ exercises, loading, error }: ExerciseListProps) => {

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
