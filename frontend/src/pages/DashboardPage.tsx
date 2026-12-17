import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboard } from '../api';
import type { Dashboard } from '../types';

export default function DashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/login');
      });
  }, [navigate]);

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  if (!data) {
    return <p className="container mt-5">Chargement...</p>;
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Tableau de bord</h2>
        <button className="btn btn-outline-secondary" onClick={logout}>
          Déconnexion
        </button>
      </div>

      <div className="row g-3 mb-4">
        <StatCard label="Clients" value={data.clients_total} />
        <StatCard label="Prospects" value={data.clients_by_status.prospect} />
        <StatCard label="Clients actifs" value={data.clients_by_status.active} />
        <StatCard label="Clients perdus" value={data.clients_by_status.lost} />
      </div>

      <div className="row g-3 mb-4">
        <StatCard label="Tâches en attente" value={data.tasks_pending} />
        <StatCard label="En retard" value={data.tasks_overdue} />
        <StatCard label="Pour aujourd'hui" value={data.tasks_today} />
      </div>

      <h4>Prochaines tâches</h4>
      <ul className="list-group">
        {data.upcoming_tasks.map((task) => (
          <li key={task.id} className="list-group-item d-flex justify-content-between">
            <span>
              {task.title} <small className="text-muted">— {task.client.name}</small>
            </span>
            <span>{task.due_date ? task.due_date.slice(0, 10) : ''}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="col-6 col-md-3">
      <div className="card text-center">
        <div className="card-body">
          <div className="fs-2 fw-bold">{value}</div>
          <div className="text-muted">{label}</div>
        </div>
      </div>
    </div>
  );
}