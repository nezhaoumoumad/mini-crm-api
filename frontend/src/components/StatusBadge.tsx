import type { ClientStatus } from '../types';

const labels: Record<ClientStatus, string> = {
  prospect: 'Prospect',
  active: 'Actif',
  lost: 'Perdu',
};

const colors: Record<ClientStatus, string> = {
  prospect: 'warning',
  active: 'success',
  lost: 'secondary',
};

export default function StatusBadge({ status }: { status: ClientStatus }) {
  return <span className={`badge text-bg-${colors[status]}`}>{labels[status]}</span>;
}