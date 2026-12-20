
export type Session = {
  id: string;
  activite: string;
  date: string;
  duree: number;
  intensite: 'faible' | 'moyenne' | 'élevée';
  commentaire: string;
};
