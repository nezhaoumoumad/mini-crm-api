import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getClient } from '../api';
import NotesSection from '../components/NotesSection';
import StatusBadge from '../components/StatusBadge';
import TasksSection from '../components/TasksSection';
import type { ClientDetail } from '../types';

export default function ClientDetailPage() {
  const { id } = useParams();
  const [client, setClient] = useState<ClientDetail | null>(null);
  const [error, setError] = useState<string>('');
  const [refresh, setRefresh] = useState<number>(0);

  useEffect(() => {
    getClient(Number(id))
      .then((data) => {
        setClient(data);
        setError('');
      })
      .catch(() => setError('Client introuvable.'));
  }, [id, refresh]);

  function reload() {
    setRefresh((n) => n + 1);
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
        <Link to="/clients">← Retour aux clients</Link>
      </div>
    );
  }

  if (!client) {
    return <p className="container mt-4">Chargement...</p>;
  }

  return (
    <div className="container py-4">
      <Link to="/clients">← Retour aux clients</Link>

      <div className="d-flex justify-content-between align-items-center my-3">
        <h2 className="mb-0">
          {client.name} <StatusBadge status={client.status} />
        </h2>
        <Link className="btn btn-outline-primary" to={`/clients/${client.id}/edit`}>
          Modifier
        </Link>
      </div>

      <div className="card mb-4">
        <div className="card-body row">
          <div className="col-md-4">
            <div className="text-muted small">Entreprise</div>
            <div>{client.company ?? '—'}</div>
          </div>
          <div className="col-md-4">
            <div className="text-muted small">Email</div>
            <div>{client.email ?? '—'}</div>
          </div>
          <div className="col-md-4">
            <div className="text-muted small">Téléphone</div>
            <div>{client.phone ?? '—'}</div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-7">
          <TasksSection clientId={client.id} tasks={client.tasks} onChange={reload} />
        </div>
        <div className="col-lg-5">
          <NotesSection clientId={client.id} notes={client.notes} onChange={reload} />
        </div>
      </div>
    </div>
  );
}