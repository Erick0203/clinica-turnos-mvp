const API_BASE_URL = 'http://localhost:3000/api';

async function procesarRespuesta(response) {
  const resultado = await response.json();
  if (!response.ok) {
    throw new Error(resultado.mensaje || `Error HTTP ${response.status}`);
  }
  return resultado.data;
}

export async function obtenerMedicos() {
  const response = await fetch(`${API_BASE_URL}/medicos`);
  return procesarRespuesta(response);
}

export async function consultarDisponibilidad(idMedico, fecha) {
  const params = new URLSearchParams({ id_medico: idMedico, fecha });
  const response = await fetch(`${API_BASE_URL}/disponibilidad?${params}`);
  return procesarRespuesta(response);
}

export async function agendarTurno(datosTurno) {
  const response = await fetch(`${API_BASE_URL}/turnos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosTurno)
  });
  return procesarRespuesta(response);
}

export async function listarTurnos() {
  const response = await fetch(`${API_BASE_URL}/turnos`);
  return procesarRespuesta(response);
}

export async function cancelarTurno(idTurno) {
  const response = await fetch(`${API_BASE_URL}/turnos/${idTurno}/cancelar`, {
    method: 'PATCH'
  });
  return procesarRespuesta(response);
}
