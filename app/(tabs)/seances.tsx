
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import SeanceCard from '../../components/seances/SeanceCard';
import { getSessions } from '../../services/sessionService';
import { Session } from '../../types/Session';

export default function SeancesScreen() {
  const [seances, setSeances] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const chargerSeances = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getSessions();
      setSeances(data);
    } catch (err) {
      setError('Impossible de charger les séances');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chargerSeances();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.message}>Chargement des séances...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes séances</Text>
      <Text style={styles.subtitle}>
        Retrouvez toutes vos activités sportives
      </Text>

      {seances.length === 0 ? (
        <Text style={styles.message}>Aucune séance enregistrée</Text>
      ) : (
        <FlatList
          data={seances}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <SeanceCard seance={item} />}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071426',
    padding: 20,
    paddingTop: 60,
  },
  center: {
    flex: 1,
    backgroundColor: '#071426',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#8FA4C1',
    marginTop: 8,
    marginBottom: 25,
  },
  message: {
    color: '#A8BEDB',
    marginTop: 12,
    textAlign: 'center',
  },
  error: {
    color: '#F87171',
    textAlign: 'center',
    fontSize: 16,
  },
});
