import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createClient, getClient, updateClient } from '../api';
import ClientForm from '../components/ClientForm';
import type { ClientInput } from '../types';

export default function ClientFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id !== undefined;
  const [initial, setInitial] = useState<ClientInput | null>(null);

  useEffect(() => {
    if (id === undefined) return;
    getClient(Number(id)).then((client) =>
      setInitial({
        name: client.name,
        email: client.email ?? '',
        phone: client.phone ?? '',
        company: client.company ?? '',
        status: client.status,
      }),
    );
  }, [id]);

  async function handleSubmit(input: ClientInput) {
    if (isEdit) {
      await updateClient(Number(id), input);
    } else {
      await createClient(input);
    }
    navigate('/clients');
  }

  if (isEdit && !initial) {
    return <p className="container mt-4">Chargement...</p>;
  }

  return (
    <div className="container py-4" style={{ maxWidth: 600 }}>
      <h2 className="mb-4">{isEdit ? 'Modifier le client' : 'Nouveau client'}</h2>
      <ClientForm
        initial={initial ?? undefined}
        submitLabel={isEdit ? 'Enregistrer' : 'Créer le client'}
        onSubmit={handleSubmit}
      />
    </div>
  );
}