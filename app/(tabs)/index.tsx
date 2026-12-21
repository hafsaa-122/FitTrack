
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useObjectives } from '../../hooks/useObjectives';
import { useSessions } from '../../hooks/useSessions';

export default function HomeScreen() {
  const {
    sessions,
    loading: loadingSessions,
    error: errorSessions,
  } = useSessions();

  const {
    objectif,
    loading: loadingObjectif,
    error: errorObjectif,
    chargerObjectif,
  } = useObjectives();

  // Actualiser l'objectif à chaque retour vers Dashboard
  useFocusEffect(
    useCallback(() => {
      chargerObjectif();
    }, [])
  );

  const aujourdHui = new Date();

  const debutSemaine = new Date(aujourdHui);
  const jour = debutSemaine.getDay();

  const difference = jour === 0 ? 6 : jour - 1;

  debutSemaine.setDate(debutSemaine.getDate() - difference);
  debutSemaine.setHours(0, 0, 0, 0);

  const finSemaine = new Date(debutSemaine);
  finSemaine.setDate(finSemaine.getDate() + 7);

  // Filtrer les séances de la semaine actuelle
  const seancesSemaine = sessions.filter((session) => {
    const dateSeance = new Date(session.date + 'T00:00:00');

    return (
      dateSeance >= debutSemaine &&
      dateSeance < finSemaine
    );
  });

  // Calculer le nombre de séances
  const nombreSeances = seancesSemaine.length;

  // Calculer la durée totale
  const dureeTotale = seancesSemaine.reduce(
    (total, session) => total + session.duree,
    0
  );

  // Récupérer l'objectif hebdomadaire
  const objectifHebdomadaire =
    objectif?.dureeHebdomadaire ?? 150;

  // Calculer le pourcentage de progression
  const pourcentage =
    objectifHebdomadaire > 0
      ? Math.round((dureeTotale / objectifHebdomadaire) * 100)
      : 0;

  // Limiter la barre visuelle à 100%
  const progression = Math.min(pourcentage, 100);

  // Calculer le temps restant
  const tempsRestant = Math.max(
    objectifHebdomadaire - dureeTotale,
    0
  );

  // Calculer la durée par activité
  const activites = seancesSemaine.reduce(
    (resultat, session) => {
      const nomActivite = session.activite;

      if (!resultat[nomActivite]) {
        resultat[nomActivite] = 0;
      }

      resultat[nomActivite] += session.duree;

      return resultat;
    },
    {} as Record<string, number>
  );

  const listeActivites = Object.entries(activites).map(
    ([nom, minutes]) => ({
      nom,
      minutes,
    })
  );

  const dureeMax = Math.max(
    ...listeActivites.map((activite) => activite.minutes),
    1
  );

  // Choisir une icône selon l'activité
  const obtenirEmoji = (activite: string) => {
    const nom = activite.toLowerCase();

    if (nom.includes('course')) return '🏃';
    if (nom.includes('musculation')) return '🏋️';
    if (nom.includes('yoga')) return '🧘';
    if (nom.includes('natation')) return '🏊';
    if (nom.includes('vélo') || nom.includes('velo')) return '🚴';

    return '💪';
  };

  const chargement = loadingSessions || loadingObjectif;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="#071426"
      />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FITTRACK</Text>
          <Text style={styles.headerSubtitle}>
            YOUR FITNESS JOURNEY
          </Text>
        </View>

        <View style={styles.profile}>
          <Text style={styles.profileText}>H</Text>
        </View>
      </View>

      {/* Welcome */}
      <View style={styles.welcome}>
        <Text style={styles.greeting}>Bonjour 👋</Text>
        <Text style={styles.welcomeText}>
          Prête à dépasser tes limites ?
        </Text>
      </View>

      {/* Erreurs API */}
      {(errorSessions || errorObjectif) && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>
            Impossible de récupérer toutes les données.
            Vérifie que le serveur Backend est démarré.
          </Text>
        </View>
      )}

      {/* Weekly Goal */}
      <View style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroLabel}>
              OBJECTIF HEBDOMADAIRE
            </Text>
            <Text style={styles.heroTitle}>
              Ton progrès
            </Text>
          </View>

          <Text style={styles.targetIcon}>🎯</Text>
        </View>

        <View style={styles.progressInfo}>
          <Text style={styles.heroNumber}>
            {chargement ? '...' : dureeTotale}
          </Text>

          <Text style={styles.heroTotal}>
            {' / '}{objectifHebdomadaire} min
          </Text>

          <View style={styles.percentBadge}>
            <Text style={styles.percentText}>
              {chargement ? '...' : `${pourcentage}%`}
            </Text>
          </View>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${progression}%` },
            ]}
          />
        </View>

        <Text style={styles.remaining}>
          {chargement
            ? 'Chargement des données...'
            : pourcentage >= 100
              ? 'Objectif atteint ! Bravo ! 🎉'
              : `Encore ${tempsRestant} minutes pour atteindre ton objectif !`}
        </Text>
      </View>

      {/* Statistics */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Vue d'ensemble
        </Text>

        <Text style={styles.sectionSubtitle}>
          Cette semaine
        </Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Text>🏃</Text>
          </View>

          <Text style={styles.statNumber}>
            {chargement ? '...' : String(nombreSeances).padStart(2, '0')}
          </Text>

          <Text style={styles.statLabel}>Séances</Text>
          <Text style={styles.statSmall}>Enregistrées</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Text>⏱️</Text>
          </View>

          <Text style={styles.statNumber}>
            {chargement ? '...' : dureeTotale}
          </Text>

          <Text style={styles.statLabel}>Minutes</Text>
          <Text style={styles.statSmall}>Temps total</Text>
        </View>
      </View>

      {/* Activities */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Activités
        </Text>

        <Text style={styles.sectionSubtitle}>
          Répartition du temps
        </Text>
      </View>

      <View style={styles.activityCard}>
        {chargement ? (
          <Text style={styles.emptyText}>
            Chargement des activités...
          </Text>
        ) : listeActivites.length === 0 ? (
          <Text style={styles.emptyText}>
            Aucune séance enregistrée cette semaine.
          </Text>
        ) : (
          listeActivites.map((activite) => (
            <View key={activite.nom}>
              <View style={styles.activityRow}>
                <View style={styles.activityName}>
                  <Text style={styles.activityEmoji}>
                    {obtenirEmoji(activite.nom)}
                  </Text>

                  <Text style={styles.activityText}>
                    {activite.nom}
                  </Text>
                </View>

                <Text style={styles.activityTime}>
                  {activite.minutes} min
                </Text>
              </View>

              <View style={styles.activityBackground}>
                <View
                  style={[
                    styles.activityFill,
                    {
                      width: `${
                        (activite.minutes / dureeMax) * 100
                      }%`,
                    },
                  ]}
                />
              </View>
            </View>
          ))
        )}
      </View>

      {/* Motivation */}
      <View style={styles.motivationCard}>
        <Text style={styles.motivationIcon}>⚡</Text>

        <View style={styles.motivationContent}>
          <Text style={styles.motivationTitle}>
            Continue comme ça !
          </Text>

          <Text style={styles.motivationText}>
            Chaque séance te rapproche de ton objectif.
          </Text>
        </View>
      </View>

      <Text style={styles.footer}>
        FITTRACK • KEEP MOVING
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071426',
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 60,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    color: '#60A5FA',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 3,
  },

  headerSubtitle: {
    color: '#647A99',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },

  profile: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#17365E',
    borderWidth: 1,
    borderColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  welcome: {
    marginTop: 35,
    marginBottom: 25,
  },

  greeting: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
  },

  welcomeText: {
    color: '#8FA4C1',
    fontSize: 14,
    marginTop: 7,
  },

  errorCard: {
    backgroundColor: '#40252D',
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#87404A',
  },

  errorText: {
    color: '#FFC2C2',
    fontSize: 12,
  },

  heroCard: {
    backgroundColor: '#12315A',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#24518A',
  },

  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heroLabel: {
    color: '#8FB9F5',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 9,
  },

  targetIcon: {
    fontSize: 30,
  },

  progressInfo: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 22,
  },

  heroNumber: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
  },

  heroTotal: {
    color: '#A8BEDB',
    fontSize: 15,
  },

  percentBadge: {
    backgroundColor: '#24518A',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 'auto',
  },

  percentText: {
    color: '#8CC1FF',
    fontWeight: 'bold',
  },

  progressBackground: {
    height: 10,
    backgroundColor: '#28466B',
    borderRadius: 10,
    marginTop: 18,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 10,
  },

  remaining: {
    color: '#A8BEDB',
    fontSize: 12,
    marginTop: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 15,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  sectionSubtitle: {
    color: '#7187A5',
    fontSize: 11,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#102541',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1C385C',
  },

  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#1A3C66',
    justifyContent: 'center',
    alignItems: 'center',
  },

  statNumber: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 15,
  },

  statLabel: {
    color: '#DCE8F8',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 3,
  },

  statSmall: {
    color: '#7187A5',
    fontSize: 11,
    marginTop: 5,
  },

  activityCard: {
    backgroundColor: '#102541',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#1C385C',
  },

  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 11,
  },

  activityName: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  activityEmoji: {
    fontSize: 18,
  },

  activityText: {
    color: '#E5EDF8',
    fontSize: 14,
    fontWeight: '600',
  },

  activityTime: {
    color: '#60A5FA',
    fontWeight: 'bold',
    fontSize: 13,
  },

  activityBackground: {
    height: 7,
    backgroundColor: '#263E5B',
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },

  activityFill: {
    height: '100%',
    backgroundColor: '#3B82F6',
    borderRadius: 10,
  },

  emptyText: {
    color: '#91A7C2',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 15,
  },

  motivationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#142E4C',
    borderRadius: 18,
    padding: 17,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#25466C',
  },

  motivationIcon: {
    fontSize: 27,
    marginRight: 14,
  },

  motivationContent: {
    flex: 1,
  },

  motivationTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  motivationText: {
    color: '#91A7C2',
    fontSize: 11,
    marginTop: 5,
  },

  footer: {
    color: '#536985',
    fontSize: 10,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 30,
  },
});
