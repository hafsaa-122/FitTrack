
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import SeanceCard from '../../components/seances/SeanceCard';
import {
    addSession,
    deleteSession,
    getSessions,
    updateSession,
} from '../../services/sessionService';
import { Session } from '../../types/Session';

export default function SeancesScreen() {
  const [seances, setSeances] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [seanceModifiee, setSeanceModifiee] = useState<Session | null>(null);

  const [activite, setActivite] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [duree, setDuree] = useState('');
  const [intensite, setIntensite] = useState<Session['intensite']>('moyenne');
  const [commentaire, setCommentaire] = useState('');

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

  const ouvrirAjout = () => {
    setSeanceModifiee(null);
    setActivite('');
    setDate(new Date().toISOString().slice(0, 10));
    setDuree('');
    setIntensite('moyenne');
    setCommentaire('');
    setModalVisible(true);
  };

  const ouvrirModification = (seance: Session) => {
    setSeanceModifiee(seance);
    setActivite(seance.activite);
    setDate(seance.date);
    setDuree(String(seance.duree));
    setIntensite(seance.intensite);
    setCommentaire(seance.commentaire || '');
    setModalVisible(true);
  };

  const enregistrerSeance = async () => {
    if (!activite.trim() || !date.trim() || !duree.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir les champs obligatoires');
      return;
    }
    const dateSaisie = new Date(`${date.trim()}T00:00:00`);
const dateAujourdhui = new Date();

dateAujourdhui.setHours(0, 0, 0, 0);

if (
  !/^\d{4}-\d{2}-\d{2}$/.test(date.trim()) ||
  isNaN(dateSaisie.getTime()) ||
  dateSaisie > dateAujourdhui ||
  dateSaisie.toISOString().slice(0, 10) !== date.trim()
) {
  Alert.alert(
    'Erreur',
    'La date doit être valide et ne doit pas être dans le futur'
  );
  return;
}

    const dureeNombre = Number(duree);

    if (!Number.isInteger(dureeNombre) || dureeNombre <= 0) {
      Alert.alert('Erreur', 'La durée doit être un nombre entier positif');
      return;
    }

    const nouvelleSeance = {
      activite: activite.trim(),
      date: date.trim(),
      duree: dureeNombre,
      intensite,
      commentaire: commentaire.trim(),
    };

    try {
      if (seanceModifiee) {
        await updateSession(seanceModifiee.id, nouvelleSeance);
        Alert.alert('Succès', 'Séance modifiée avec succès');
      } else {
        await addSession(nouvelleSeance);
        Alert.alert('Succès', 'Séance ajoutée avec succès');
      }

      setModalVisible(false);
      await chargerSeances();
    } catch (err) {
      Alert.alert('Erreur', 'Impossible d’enregistrer la séance');
    }
  };

  const confirmerSuppression = (id: string) => {
    Alert.alert(
      'Confirmation',
      'Voulez-vous vraiment supprimer cette séance ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteSession(id);
              await chargerSeances();
              Alert.alert('Succès', 'Séance supprimée');
            } catch (err) {
              Alert.alert('Erreur', 'Impossible de supprimer la séance');
            }
          },
        },
      ]
    );
  };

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
        <Pressable style={styles.button} onPress={chargerSeances}>
          <Text style={styles.buttonText}>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes séances</Text>
      <Text style={styles.subtitle}>
        Retrouvez toutes vos activités sportives
      </Text>

      <Pressable style={styles.button} onPress={ouvrirAjout}>
        <Text style={styles.buttonText}>+ Ajouter une séance</Text>
      </Pressable>

      {seances.length === 0 ? (
        <Text style={styles.message}>Aucune séance enregistrée</Text>
      ) : (
        <FlatList
          data={seances}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.sessionContainer}>
              <SeanceCard seance={item} />
              <View style={styles.actions}>
                <Pressable
                  style={styles.editButton}
                  onPress={() => ouvrirModification(item)}
                >
                  <Text style={styles.buttonText}>Modifier</Text>
                </Pressable>

                <Pressable
                  style={styles.deleteButton}
                  onPress={() => confirmerSuppression(item.id)}
                >
                  <Text style={styles.buttonText}>Supprimer</Text>
                </Pressable>
              </View>
            </View>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalBackground}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.modalScrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {seanceModifiee ? 'Modifier une séance' : 'Ajouter une séance'}
              </Text>

              <TextInput
                style={styles.input}
                placeholder="Activité"
                placeholderTextColor="#8FA4C1"
                value={activite}
                onChangeText={setActivite}
              />

              <TextInput
                style={styles.input}
                placeholder="Date (YYYY-MM-DD)"
                placeholderTextColor="#8FA4C1"
                value={date}
                onChangeText={setDate}
              />

              <TextInput
                style={styles.input}
                placeholder="Durée en minutes"
                placeholderTextColor="#8FA4C1"
                value={duree}
                onChangeText={setDuree}
                keyboardType="numeric"
              />

              <Text style={styles.label}>Intensité :</Text>

              <View style={styles.actions}>
                {(['faible', 'moyenne', 'élevée'] as Session['intensite'][]).map(
                  (niveau) => (
                    <Pressable
                      key={niveau}
                      style={[
                        styles.intensityButton,
                        intensite === niveau && styles.selectedIntensity,
                      ]}
                      onPress={() => setIntensite(niveau)}
                    >
                      <Text style={styles.buttonText}>{niveau}</Text>
                    </Pressable>
                  )
                )}
              </View>

              <TextInput
                style={styles.input}
                placeholder="Commentaire (facultatif)"
                placeholderTextColor="#8FA4C1"
                value={commentaire}
                onChangeText={setCommentaire}
                multiline
              />

              <Pressable
                style={styles.button}
                onPress={enregistrerSeance}
              >
                <Text style={styles.buttonText}>Enregistrer</Text>
              </Pressable>

              <Pressable
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Annuler</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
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

  
  button: {
    backgroundColor: '#4F46E5',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  sessionContainer: {
    marginBottom: 15,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
  },

  
  editButton: {
    flex: 1,
    backgroundColor: '#0284C7',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  
  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  modalScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: '#10233D',
    borderRadius: 18,
    padding: 20,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#1E3553',
    color: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: {
    color: '#FFFFFF',
    marginBottom: 8,
    fontWeight: '600',
  },
  intensityButton: {
    flex: 1,
    backgroundColor: '#334155',
    padding: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  selectedIntensity: {
    backgroundColor: '#2563EB',
  },

  // Bouton Annuler
  cancelButton: {
    backgroundColor: '#475569',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
