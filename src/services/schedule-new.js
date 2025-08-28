import { apiConfig } from "./api-config";

export async function scheduleNew({ id, name, when }){
  try {
    await fetch(`${apiConfig.baseUrl}/schedules`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id,
        name,
        when
      })});
    alert('Agendamento criado com sucesso!');
  } catch (error) {
    console.error('Error creating new schedule:', error);
    alert('Ocorreu um erro ao criar o agendamento. Por favor, tente novamente.');
  }
}