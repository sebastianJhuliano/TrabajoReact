import { Task } from '../types'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, newText: string) => void
}

export default function TaskList({ tasks, onToggle, onDelete, onEdit }: TaskListProps) {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
          <input
            type="text"
            value={task.text}
            onChange={(e) => onEdit(task.id, e.target.value)}
            style={{ textDecoration: task.completed ? 'line-through' : 'none' }}
          />
          <button onClick={() => onDelete(task.id)}>❌</button>
        </li>
      ))}
    </ul>
  )
}
