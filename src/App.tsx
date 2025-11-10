import {useEffect,useState } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import { Task } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'





export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])

  // Cargar tareas del localStorage al iniciar
  useEffect(() => {
    const stored = localStorage.getItem('tasks')
    if (stored) setTasks(JSON.parse(stored))
  }, [])

  // Guardar tareas en localStorage cada vez que cambian
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text: string) => {
    const newTask = { id: Date.now(), text, completed: false }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const editTask = (id: number, newText: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: newText } : t)))
  }

  const pending = tasks.filter((t) => !t.completed).length

  return (
    <div>
      <h1>To-Do List</h1>
      <TaskInput onAddTask={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
      <p>Tareas pendientes: {pending}</p>
    </div>
  )
}
