import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Change this to your backend URL
const BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('medflow_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Auth ──────────────────────────────────────────────
export const authService = {
  login: (email, senha) => api.post('/auth/login', { email, senha }),
};

// ─── Pacientes ─────────────────────────────────────────
export const pacienteService = {
  listar: () => api.get('/pacientes'),
  buscar: (id) => api.get(`/pacientes/${id}`),
  criar: (dados) => api.post('/pacientes', dados),
  atualizar: (id, dados) => api.put(`/pacientes/${id}`, dados),
};

// ─── Rotina 1: Recepção / Fila ─────────────────────────
export const recepcaoService = {
  listarFila: () => api.get('/fila'),
  registrarChegada: (pacienteId) => api.post('/fila/chegada', { pacienteId }),
  atualizarStatus: (filaId, status) => api.patch(`/fila/${filaId}/status`, { status }),
  novoAgendamento: (dados) => api.post('/agendamentos', dados),
  listarAgendamentos: (data) => api.get('/agendamentos', { params: { data } }),
};

// ─── Rotina 2: Triagem ─────────────────────────────────
export const triagemService = {
  listarPendentes: () => api.get('/triagem/pendentes'),
  registrar: (dados) => api.post('/triagem', dados),
  buscar: (atendimentoId) => api.get(`/triagem/${atendimentoId}`),
};

// ─── Rotina 3: Painel Médico ───────────────────────────
export const medicoService = {
  listarPacientesDoDia: () => api.get('/medico/fila'),
  buscarProntuario: (pacienteId) => api.get(`/prontuario/${pacienteId}`),
  registrarConsulta: (dados) => api.post('/consultas', dados),
  emitirPedidoExame: (dados) => api.post('/exames/pedidos', dados),
};

// ─── Rotina 4: SADT / Exames ───────────────────────────
export const sadtService = {
  listarPedidos: () => api.get('/exames/pedidos'),
  inserirLaudo: (pedidoId, dados) => api.post(`/exames/pedidos/${pedidoId}/laudo`, dados),
  buscarLaudo: (pedidoId) => api.get(`/exames/pedidos/${pedidoId}/laudo`),
};

export default api;
