import { apiConfig } from "./api-config";

export async function scheduleCancel({ id }) {
  try {
    await fetch(`${apiConfig.baseUrl}/schedules/${id}`, {
    method: 'DELETE',
    })
    alert(`Agendamento cancelado: ${id}`)
  } catch (error) {
    console.error('Erro ao cancelar agendamento: ', error);
  }
}