import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteClient, getClients } from '../api';
import StatusBadge from '../components/StatusBadge';
import type { Client, ClientStatus, Paginated } from '../types';

export default function ClientsPage() {
  const [result, setResult] = useState<Paginated<Client> | null>(null);
  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<ClientStatus | ''>('');
  const [page, setPage] = useState<number>(1);
  const [refresh, setRefresh] = useState<number>(0);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    // Petite pause de 300 ms pour ne pas appeler l'API à chaque lettre tapée
    const timer = setTimeout(() => {
      getClients({ page, search, status })
        .then((data) => {
          setResult(data);
          setError('');
        })
        .catch(() => setError('Impossible de charger les clients.'));
    }, 300);
    return () => clearTimeout(timer);
  }, [page, search, status, refresh]);

  async function handleDelete(client: Client) {
    if (!window.confirm(`Supprimer ${client.name} ?`)) return;
    await deleteClient(client.id);
    setRefresh((n) => n + 1);
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Clients</h2>
        <Link className="btn btn-primary" to="/clients/new">
          + Nouveau client
        </Link>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Rechercher par nom..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as ClientStatus | '');
              setPage(1);
            }}
          >
            <option value="">Tous les statuts</option>
            <option value="prospect">Prospect</option>
            <option value="active">Actif</option>
            <option value="lost">Perdu</option>
          </select>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {!result && !error && <p>Chargement...</p>}

      {result && (
        <>
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Entreprise</th>
                <th>Email</th>
                <th>Statut</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((client) => (
                  <tr key={client.id}>
                  <td><Link to={`/clients/${client.id}`}>{client.name}</Link></td>                  <td>{client.company}</td>
                  <td>{client.email}</td>
                  <td>
                    <StatusBadge status={client.status} />
                  </td>
                  <td className="text-end">
                    <Link className="btn btn-sm btn-outline-primary me-2" to={`/clients/${client.id}/edit`}>
                      Modifier
                    </Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(client)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {result.data.length === 0 && <p className="text-muted">Aucun client trouvé.</p>}

          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">{result.total} client(s)</span>
            <div>
              <button
                className="btn btn-outline-secondary btn-sm me-2"
                disabled={result.current_page <= 1}
                onClick={() => setPage(page - 1)}
              >
                Précédent
              </button>
              <span className="me-2">
                Page {result.current_page} / {result.last_page}
              </span>
              <button
                className="btn btn-outline-secondary btn-sm"
                disabled={result.current_page >= result.last_page}
                onClick={() => setPage(page + 1)}
              >
                Suivant
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}