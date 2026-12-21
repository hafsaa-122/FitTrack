
import { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { useObjectives } from '../../hooks/useObjectives';

export default function ObjectifsScreen() {
  const {
    objectif: objectifBackend,
    modifierObjectif,
    loading,
  } = useObjectives();

  const [objectif, setObjectif] = useState('150');
  const [objectifActuel, setObjectifActuel] = useState(150);
  const [enregistrement, setEnregistrement] = useState(false);

  useEffect(() => {
    if (objectifBackend) {
      const valeur = objectifBackend.dureeHebdomadaire;
      setObjectif(String(valeur));
      setObjectifActuel(valeur);
    }
  }, [objectifBackend]);

  const enregistrerObjectif = async () => {
    const valeur = Number(objectif);

    if (!Number.isInteger(valeur) || valeur <= 0) {
      Alert.alert(
        'Valeur invalide',
        'Veuillez saisir un nombre entier positif.'
      );
      return;
    }

    try {
      setEnregistrement(true);

      await modifierObjectif(valeur);

      setObjectifActuel(valeur);

      Alert.alert(
        'Succès',
        'Votre objectif hebdomadaire a été mis à jour.'
      );
    } catch (error) {
      Alert.alert(
        'Erreur',
        'Impossible de modifier l’objectif. Vérifiez la connexion au serveur.'
      );
    } finally {
      setEnregistrement(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.logo}>FITTRACK</Text>
        <Text style={styles.subtitle}>YOUR FITNESS JOURNEY</Text>
      </View>

      <View style={styles.intro}>
        <Text style={styles.title}>Mes objectifs 🎯</Text>
        <Text style={styles.description}>
          Fixe tes objectifs et dépasse tes limites.
        </Text>
      </View>

      <View style={styles.mainCard}>
        <Text style={styles.cardLabel}>OBJECTIF HEBDOMADAIRE</Text>

        <Text style={styles.goalNumber}>
          {loading ? '...' : objectifActuel}
        </Text>

        <Text style={styles.minutes}>minutes par semaine</Text>

        <View style={styles.divider} />

        <Text style={styles.info}>
          Ton objectif est de pratiquer une activité sportive régulièrement
          chaque semaine.
        </Text>
      </View>

      <View style={styles.editCard}>
        <Text style={styles.sectionTitle}>Modifier mon objectif</Text>

        <Text style={styles.inputLabel}>
          Durée souhaitée (minutes)
        </Text>

        <TextInput
          style={styles.input}
          value={objectif}
          onChangeText={setObjectif}
          keyboardType="numeric"
          placeholder="Exemple : 150"
          placeholderTextColor="#7186A3"
        />

        <TouchableOpacity
          style={[
            styles.button,
            (enregistrement || loading) && styles.buttonDisabled,
          ]}
          onPress={enregistrerObjectif}
          disabled={enregistrement || loading}
        >
          <Text style={styles.buttonText}>
            {enregistrement
              ? 'Enregistrement...'
              : "Enregistrer l'objectif"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Conseil FitTrack</Text>
        <Text style={styles.tipText}>
          La régularité est la clé du progrès. Commence petit et avance chaque
          semaine !
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071426',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  header: {
    marginTop: 55,
    marginBottom: 30,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  subtitle: {
    color: '#6683A8',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 5,
  },
  intro: {
    marginBottom: 25,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  description: {
    color: '#91A6C2',
    fontSize: 14,
    marginTop: 8,
  },
  mainCard: {
    backgroundColor: '#12315A',
    borderRadius: 22,
    padding: 25,
    marginBottom: 22,
  },
  cardLabel: {
    color: '#A9C7EF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  goalNumber: {
    color: '#FFFFFF',
    fontSize: 58,
    fontWeight: 'bold',
    marginTop: 15,
  },
  minutes: {
    color: '#A9C7EF',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#34547B',
    marginVertical: 22,
  },
  info: {
    color: '#D0DDF0',
    fontSize: 14,
    lineHeight: 22,
  },
  editCard: {
    backgroundColor: '#102541',
    borderRadius: 20,
    padding: 22,
    marginBottom: 22,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  inputLabel: {
    color: '#A9BBD2',
    fontSize: 13,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#071426',
    borderWidth: 1,
    borderColor: '#29496F',
    borderRadius: 12,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 17,
    marginBottom: 18,
  },
  button: {
    backgroundColor: '#3B82F6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  tipCard: {
    backgroundColor: '#0D2038',
    borderRadius: 18,
    padding: 20,
    marginBottom: 35,
    borderWidth: 1,
    borderColor: '#1D3B5E',
  },
  tipTitle: {
    color: '#60A5FA',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tipText: {
    color: '#A9BBD2',
    fontSize: 14,
    lineHeight: 22,
  },
});
