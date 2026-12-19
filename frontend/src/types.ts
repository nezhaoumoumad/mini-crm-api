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


export interface Client {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  status: ClientStatus;
  created_at: string;
}

// Ce qu'on envoie à l'API quand on crée ou modifie un client
export interface ClientInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  status: ClientStatus;
}

// Laravel renvoie les listes paginées sous cette forme
export interface Paginated<T> {
  data: T[];
  current_page: number;
  last_page: number;
  total: number;
}

export interface Task {
  id: number;
  client_id: number;
  title: string;
  due_date: string | null;
  is_done: boolean;
}

export interface Note {
  id: number;
  client_id: number;
  content: string;
  created_at: string;
}

// Un client avec ses tâches et ses notes (réponse de GET /clients/{id})
export interface ClientDetail extends Client {
  tasks: Task[];
  notes: Note[];
}