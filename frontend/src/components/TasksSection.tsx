import { useState } from 'react';
import type { FormEvent } from 'react';
import { createTask, deleteTask, updateTask } from '../api';
import type { Task } from '../types';

interface TasksSectionProps {
  clientId: number;
  tasks: Task[];
  onChange: () => void;
}

export default function TasksSection({ clientId, tasks, onChange }: TasksSectionProps) {
  const [title, setTitle] = useState<string>('');
  const [dueDate, setDueDate] = useState<string>('');

  // Date du jour au format AAAA-MM-JJ (heure locale)
  const today = new Date().toLocaleDateString('en-CA');

  // Tâches à faire d'abord (par date), tâches terminées à la fin
  const sorted = [...tasks].sort((a, b) => {
    if (a.is_done !== b.is_done) return a.is_done ? 1 : -1;
    return (a.due_date ?? '9999').localeCompare(b.due_date ?? '9999');
  });

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await createTask(clientId, { title, due_date: dueDate || null });
    setTitle('');
    setDueDate('');
    onChange();
  }

  async function toggle(task: Task) {
    await updateTask(task.id, { is_done: !task.is_done });
    onChange();
  }

  async function remove(task: Task) {
    await deleteTask(task.id);
    onChange();
  }

  return (
    <div className="card mb-4">
      <div className="card-header fw-bold">Tâches ({tasks.length})</div>
      <div className="card-body">
        <form className="row g-2 mb-3" onSubmit={handleAdd}>
          <div className="col-md-6">
            <input
              className="form-control"
              placeholder="Nouvelle tâche..."
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <input
              type="date"
              className="form-control"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <button className="btn btn-primary w-100">Ajouter</button>
          </div>
        </form>

        {sorted.length === 0 && <p className="text-muted mb-0">Aucune tâche pour ce client.</p>}

        <ul className="list-group">
          {sorted.map((task) => {
            const date = task.due_date ? task.due_date.slice(0, 10) : null;
            const overdue = !task.is_done && date !== null && date < today;

            return (
              <li key={task.id} className="list-group-item d-flex align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input me-3"
                  checked={task.is_done}
                  onChange={() => toggle(task)}
                />
                <span
                  className={task.is_done ? 'text-decoration-line-through text-muted' : ''}
                  style={{ flex: 1 }}
                >
                  {task.title}
                </span>
                {date && (
                  <span className={`me-3 small ${overdue ? 'text-danger fw-bold' : 'text-muted'}`}>
                    {overdue && 'En retard · '}
                    {date}
                  </span>
                )}
                <button className="btn btn-sm btn-outline-danger" onClick={() => remove(task)}>
                  ✕
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}