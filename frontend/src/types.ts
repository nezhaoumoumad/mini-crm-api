export type ClientStatus = 'prospect' | 'active' | 'lost';

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface DashboardTask {
  id: number;
  client_id: number;
  title: string;
  due_date: string | null;
  is_done: boolean;
  client: { id: number; name: string };
}

export interface Dashboard {
  clients_total: number;
  clients_by_status: Record<ClientStatus, number>;
  tasks_pending: number;
  tasks_overdue: number;
  tasks_today: number;
  upcoming_tasks: DashboardTask[];
}