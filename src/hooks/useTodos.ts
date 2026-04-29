import { useState } from 'react'
import { TODO_FILTERS } from '../consts'
import {
  type FilterValue,
  type ListOfTodos,
  type Todo as TodoType,
  type TodoId,
  type TodoTitle
} from '../types'

const initialTodos: ListOfTodos = [
  {
    id: '1',
    title: 'Crear proyecto con Vite/React/TypeScript',
    completed: true
  },
  {
    id: '2',
    title: 'Aprender React con TypeScript',
    completed: true
  },
  {
    id: '3',
    title: 'Publicar web online',
    completed: true
  }
]

interface UseTodos {
  activeCount: number
  completedCount: number
  filterSelected: FilterValue
  filteredTodos: ListOfTodos
  handleAddTodo: ({ title }: TodoTitle) => void
  handleCompleted: ({ id, completed }: Pick<TodoType, 'id' | 'completed'>) => void
  handleFilterChange: (filter: FilterValue) => void
  handleRemove: ({ id }: TodoId) => void
  handleRemoveAllCompleted: () => void
}

export const useTodos = (): UseTodos => {
  const [todos, setTodos] = useState<ListOfTodos>(initialTodos)
  const [filterSelected, setFilterSelected] = useState<FilterValue>(TODO_FILTERS.ALL)

  const handleRemove = ({ id }: TodoId): void => {
    const newTodos = todos.filter(todo => todo.id !== id)
    setTodos(newTodos)
  }

  const handleCompleted = (
    { id, completed }: Pick<TodoType, 'id' | 'completed'>
  ): void => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          completed
        }
      }
      return todo
    })
    setTodos(newTodos)
  }

  const handleFilterChange = (filter: FilterValue): void => {
    setFilterSelected(filter)
  }

  const handleRemoveAllCompleted = (): void => {
    const newTodos = todos.filter(todo => !todo.completed)
    setTodos(newTodos)
  }

  const handleAddTodo = ({ title }: TodoTitle): void => {
    const newTodo = {
      title,
      id: crypto.randomUUID(),
      completed: false
    }
    const newTodos = [...todos, newTodo]
    setTodos(newTodos)
  }

  const activeCount = todos.filter(todo => !todo.completed).length
  const completedCount = todos.length - activeCount

  const filteredTodos = todos.filter(todo => {
    if (filterSelected === TODO_FILTERS.ACTIVE) return !todo.completed
    if (filterSelected === TODO_FILTERS.COMPLETED) return todo.completed
    return true
  })

  return {
    activeCount,
    completedCount,
    filterSelected,
    filteredTodos,
    handleAddTodo,
    handleCompleted,
    handleFilterChange,
    handleRemove,
    handleRemoveAllCompleted
  }
}
