
import { Session } from '../types/Session';
import API_URL from './api';

// Récupérer toutes les séances
export const getSessions = async (): Promise<Session[]> => {
  const response = await fetch(`${API_URL}/sessions`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des séances');
  }

  return await response.json();
};
