import { Session } from '../types/Session';

const API_URL = 'http://170.30.80.82:3000/api/sessions' ;

export const getSessions = async (): Promise<Session[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Erreur lors du chargement des séances');
  }

  return await response.json();
};