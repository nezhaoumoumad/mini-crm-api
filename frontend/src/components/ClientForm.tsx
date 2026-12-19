import { useState } from 'react';
import type { FormEvent } from 'react';
import { isAxiosError } from 'axios';
import type { ClientInput, ClientStatus } from '../types';

interface ClientFormProps {
  initial?: ClientInput;
  submitLabel: string;
  onSubmit: (input: ClientInput) => Promise<void>;
}

const emptyClient: ClientInput = {
  name: '',
  email: '',
  phone: '',
  company: '',
  status: 'prospect',
};

export default function ClientForm({ initial, submitLabel, onSubmit }: ClientFormProps) {
  const [form, setForm] = useState<ClientInput>(initial ?? emptyClient);
  const [errors, setErrors] = useState<string[]>([]);
  const [saving, setSaving] = useState<boolean>(false);

  function update<K extends keyof ClientInput>(key: K, value: ClientInput[K]) {
    setForm({ ...form, [key]: value });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors([]);
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 422) {
        // Laravel renvoie les erreurs de validation sous la forme { champ: [messages] }
        const messages = Object.values(err.response.data.errors as Record<string, string[]>);
        setErrors(messages.flat());
      } else {
        setErrors(['Une erreur est survenue, réessaie.']);
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {errors.length > 0 && (
        <div className="alert alert-danger">
          {errors.map((message) => (
            <div key={message}>{message}</div>
          ))}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Nom *</label>
        <input
          className="form-control"
          required
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Téléphone</label>
        <input
          className="form-control"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Entreprise</label>
        <input
          className="form-control"
          value={form.company}
          onChange={(e) => update('company', e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="form-label">Statut</label>
        <select
          className="form-select"
          value={form.status}
          onChange={(e) => update('status', e.target.value as ClientStatus)}
        >
          <option value="prospect">Prospect</option>
          <option value="active">Actif</option>
          <option value="lost">Perdu</option>
        </select>
      </div>

      <button className="btn btn-primary" disabled={saving}>
        {saving ? 'Enregistrement...' : submitLabel}
      </button>
    </form>
  );
}