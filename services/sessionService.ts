
import type { Session } from '../types/Session';
import API_URL from './api';

// Récupérer toutes les séances
export const getSessions = async (): Promise<Session[]> => {
  const response = await fetch(`${API_URL}/sessions`);

  if (!response.ok) {
    throw new Error('Erreur lors de la récupération des séances');
  }

  return await response.json();
};

// Ajouter une séance
export const addSession = async (
  session: Omit<Session, 'id'>
): Promise<Session> => {
  const response = await fetch(`${API_URL}/sessions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(session),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout de la séance");
  }

  return await response.json();
};

// Modifier une séance
export const updateSession = async (
  id: string,
  session: Omit<Session, 'id'>
): Promise<Session> => {
  const response = await fetch(`${API_URL}/sessions/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(session),
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la modification de la séance');
  }

  return await response.json();
};

// Supprimer une séance
export const deleteSession = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/sessions/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Erreur lors de la suppression de la séance');
  }
};
