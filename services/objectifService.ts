
import API_URL from './api';

export type Objectif = {
  dureeHebdomadaire: number;
};

// Récupérer l'objectif hebdomadaire
export const getObjectif = async (): Promise<Objectif> => {
  const response = await fetch(`${API_URL}/objectifs`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération de l’objectif');
  }

  return await response.json();
};

// Modifier l'objectif hebdomadaire
export const updateObjectif = async (
  dureeHebdomadaire: number
): Promise<Objectif> => {
  const response = await fetch(`${API_URL}/objectifs`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ dureeHebdomadaire }),
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la modification de l’objectif');
  }

  const data = await response.json();

  return data.objectif;
};
