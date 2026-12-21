
import { useEffect, useState } from 'react';
import { getSessions } from '../services/sessionService';
import { Session } from '../types/Session';

export const useSessions = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const chargerSessions = async () => {
    try {
      setLoading(true);

      const data = await getSessions();

      setSessions(data);
      setError(null);
    } catch (err) {
      setError('Impossible de récupérer les séances');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerSessions();
  }, []);

  const nombreSeances = sessions.length;

  const dureeTotale = sessions.reduce(
    (total, session) => total + session.duree,
    0
  );

  return {
    sessions,
    loading,
    error,
    nombreSeances,
    dureeTotale,
    chargerSessions,
  };
};
