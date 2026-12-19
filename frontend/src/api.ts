import axios from 'axios';
import type {AuthResponse,Client,ClientDetail,ClientInput,ClientStatus,Dashboard,Paginated,Task,} from './types';
  const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { Accept: 'application/json' },
});

// Avant chaque requête, on ajoute le token s'il existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function login(email: string, password: string): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/login', { email, password });
  return data;
}

export async function getDashboard(): Promise<Dashboard> {
  const { data } = await api.get<Dashboard>('/dashboard');
  return data;
}

export async function logout(): Promise<void> {
  await api.post('/logout');
}

export interface ClientFilters {
  page: number;
  search: string;
  status: ClientStatus | '';
}

export async function getClients(filters: ClientFilters): Promise<Paginated<Client>> {
  const { data } = await api.get<Paginated<Client>>('/clients', {
    params: {
      page: filters.page,
      search: filters.search || undefined,
      status: filters.status || undefined,
    },
  });
  return data;
}

export async function getClient(id: number): Promise<ClientDetail> {
  const { data } = await api.get<ClientDetail>(`/clients/${id}`);
  return data;
}

export async function createClient(input: ClientInput): Promise<Client> {
  const { data } = await api.post<Client>('/clients', input);
  return data;
}

export async function updateClient(id: number, input: ClientInput): Promise<Client> {
  const { data } = await api.put<Client>(`/clients/${id}`, input);
  return data;
}

export async function deleteClient(id: number): Promise<void> {
  await api.delete(`/clients/${id}`);
}

export interface NewTask {
  title: string;
  due_date: string | null;
}

export async function createTask(clientId: number, input: NewTask): Promise<void> {
  await api.post(`/clients/${clientId}/tasks`, input);
}

// Partial = tous les champs sont facultatifs : on envoie seulement ce qui change
export async function updateTask(
  id: number,
  changes: Partial<Pick<Task, 'title' | 'due_date' | 'is_done'>>,
): Promise<void> {
  await api.put(`/tasks/${id}`, changes);
}

export async function deleteTask(id: number): Promise<void> {
  await api.delete(`/tasks/${id}`);
}

export async function createNote(clientId: number, content: string): Promise<void> {
  await api.post(`/clients/${clientId}/notes`, { content });
}

export async function deleteNote(id: number): Promise<void> {
  await api.delete(`/notes/${id}`);
}