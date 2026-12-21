
import { useEffect, useState } from 'react';
import {
    getObjectif,
    Objectif,
    updateObjectif,
} from '../services/objectifService';

export const useObjectives = () => {
  const [objectif, setObjectif] = useState<Objectif | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const chargerObjectif = async () => {
    try {
      setLoading(true);
      const data = await getObjectif();
      setObjectif(data);
      setError(null);
    } catch (err) {
      setError('Impossible de récupérer l’objectif');
    } finally {
      setLoading(false);
    }
  };

 
  const modifierObjectif = async (duree: number) => {
    try {
      const data = await updateObjectif(duree);
      setObjectif(data);
      setError(null);
    } catch (err) {
      setError('Impossible de modifier l’objectif');
      throw err;
    }
  };

  useEffect(() => {
    chargerObjectif();
  }, []);

  return {
    objectif,
    loading,
    error,
    chargerObjectif,
    modifierObjectif,
  };
};
