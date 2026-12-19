import { useState } from 'react';
import type { FormEvent } from 'react';
import { createNote, deleteNote } from '../api';
import type { Note } from '../types';

interface NotesSectionProps {
  clientId: number;
  notes: Note[];
  onChange: () => void;
}

export default function NotesSection({ clientId, notes, onChange }: NotesSectionProps) {
  const [content, setContent] = useState<string>('');

  // Notes les plus récentes en premier
  const sorted = [...notes].sort((a, b) => b.id - a.id);

  async function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await createNote(clientId, content);
    setContent('');
    onChange();
  }

  async function remove(note: Note) {
    await deleteNote(note.id);
    onChange();
  }

  return (
    <div className="card mb-4">
      <div className="card-header fw-bold">Notes ({notes.length})</div>
      <div className="card-body">
        <form className="mb-3" onSubmit={handleAdd}>
          <textarea
            className="form-control mb-2"
            rows={3}
            placeholder="Écrire une note..."
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button className="btn btn-primary btn-sm">Ajouter la note</button>
        </form>

        {sorted.length === 0 && <p className="text-muted mb-0">Aucune note pour ce client.</p>}

        {sorted.map((note) => (
          <div key={note.id} className="border rounded p-2 mb-2">
            <div className="d-flex justify-content-between">
              <small className="text-muted">
                {new Date(note.created_at).toLocaleDateString('fr-FR')}
              </small>
              <button className="btn btn-sm btn-outline-danger py-0" onClick={() => remove(note)}>
                ✕
              </button>
            </div>
            <div style={{ whiteSpace: 'pre-wrap' }}>{note.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}