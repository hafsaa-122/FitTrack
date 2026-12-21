
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { getSessions } from '../../services/sessionService';
import type { Session } from '../../types/Session';

export default function CalendrierScreen() {
  const [dateActuelle, setDateActuelle] = useState(new Date());
  const [sessions, setSessions] = useState<Session[]>([]);
  const [jourSelectionne, setJourSelectionne] = useState<number | null>(
    new Date().getDate()
  );
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  const annee = dateActuelle.getFullYear();
  const mois = dateActuelle.getMonth();

  const joursDansMois = new Date(annee, mois + 1, 0).getDate();
  const premierJour = new Date(annee, mois, 1).getDay();

  const nomsMois = [
    'Janvier', 'Février', 'Mars', 'Avril',
    'Mai', 'Juin', 'Juillet', 'Août',
    'Septembre', 'Octobre', 'Novembre', 'Décembre',
  ];

  const jours = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  useEffect(() => {
    const chargerSessions = async () => {
      try {
        setLoading(true);
        setErreur('');

        const data = await getSessions();
        setSessions(data);
      } catch {
        setErreur('Impossible de charger les séances.');
      } finally {
        setLoading(false);
      }
    };

    chargerSessions();
  }, []);

  const changerMois = (direction: number) => {
    setDateActuelle(new Date(annee, mois + direction, 1));
    setJourSelectionne(null);
  };

  const formaterDate = (jour: number) => {
    const moisFormat = String(mois + 1).padStart(2, '0');
    const jourFormat = String(jour).padStart(2, '0');

    return `${annee}-${moisFormat}-${jourFormat}`;
  };

  const sessionsDuJour = sessions.filter(
    (session) =>
      jourSelectionne !== null &&
      String(session.date).slice(0, 10) === formaterDate(jourSelectionne)
  );

  const aUneSeance = (jour: number) => {
    return sessions.some(
      (session) =>
        String(session.date).slice(0, 10) === formaterDate(jour)
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>Mon Calendrier</Text>

      <Text style={styles.sousTitre}>
        Suivez votre activité sportive
      </Text>

      <View style={styles.calendrier}>
        <View style={styles.entete}>
          <TouchableOpacity
            onPress={() => changerMois(-1)}
            style={styles.boutonFleche}
          >
            <Text style={styles.fleche}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.mois}>
            {nomsMois[mois]} {annee}
          </Text>

          <TouchableOpacity
            onPress={() => changerMois(1)}
            style={styles.boutonFleche}
          >
            <Text style={styles.fleche}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grille}>
          {jours.map((jour) => (
            <Text key={jour} style={styles.nomJour}>
              {jour}
            </Text>
          ))}

          {Array.from({ length: premierJour }).map((_, index) => (
            <View key={`vide-${index}`} style={styles.caseJour} />
          ))}

          {Array.from({ length: joursDansMois }).map((_, index) => {
            const numeroJour = index + 1;
            const selectionne = jourSelectionne === numeroJour;
            const avecSeance = aUneSeance(numeroJour);

            return (
              <TouchableOpacity
                key={numeroJour}
                style={[
                  styles.caseJour,
                  selectionne && styles.jourSelectionne,
                ]}
                onPress={() => setJourSelectionne(numeroJour)}
              >
                <Text
                  style={[
                    styles.numeroJour,
                    selectionne && styles.texteSelectionne,
                  ]}
                >
                  {numeroJour}
                </Text>

                {avecSeance && (
                  <View
                    style={[
                      styles.pointSeance,
                      selectionne && styles.pointSelectionne,
                    ]}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.legende}>
          <View style={styles.pointSeance} />
          <Text style={styles.texteLegende}>
            Séance effectuée
          </Text>
        </View>
      </View>

      <View style={styles.sectionSeances}>
        <Text style={styles.titreSection}>
          Séances du {jourSelectionne ?? '--'} {nomsMois[mois]}
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color="#6366F1" />
        ) : erreur ? (
          <Text style={styles.message}>{erreur}</Text>
        ) : sessionsDuJour.length === 0 ? (
          <View style={styles.carteVide}>
            <Text style={styles.emoji}>📅</Text>
            <Text style={styles.texteVide}>
              Aucune séance pour cette journée
            </Text>
          </View>
        ) : (
          sessionsDuJour.map((session) => (
            <View key={session.id} style={styles.carteSeance}>
              <Text style={styles.activite}>
                {session.activite}
              </Text>

              <Text style={styles.detail}>
                Durée : {session.duree} minutes
              </Text>

              <Text style={styles.detail}>
                Intensité : {session.intensite}
              </Text>

              {!!session.commentaire && (
                <Text style={styles.detail}>
                  Commentaire : {session.commentaire}
                </Text>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#071426',
  },
  titre: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
    marginHorizontal: 20,
  },
  sousTitre: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 6,
    marginBottom: 25,
    marginHorizontal: 20,
  },
  calendrier: {
    backgroundColor: '#10233D',
    borderRadius: 18,
    padding: 15,
    marginHorizontal: 15,
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  mois: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },
  boutonFleche: {
    backgroundColor: '#1E3555',
    borderRadius: 10,
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fleche: {
    color: '#FFFFFF',
    fontSize: 28,
  },
  grille: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  nomJour: {
    width: '14.2857%',
    color: '#94A3B8',
    textAlign: 'center',
    fontWeight: 'bold',
    paddingVertical: 10,
  },
  caseJour: {
    width: '14.2857%',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  jourSelectionne: {
    backgroundColor: '#4F46E5',
  },
  numeroJour: {
    color: '#FFFFFF',
    fontSize: 15,
  },
  texteSelectionne: {
    fontWeight: 'bold',
  },
  pointSeance: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#38BDF8',
    marginTop: 3,
  },
  pointSelectionne: {
    backgroundColor: '#FFFFFF',
  },
  legende: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    gap: 8,
  },
  texteLegende: {
    color: '#94A3B8',
    fontSize: 12,
  },
  sectionSeances: {
    margin: 15,
    marginTop: 25,
    marginBottom: 30,
  },
  titreSection: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  carteSeance: {
    backgroundColor: '#10233D',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  activite: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detail: {
    color: '#CBD5E1',
    fontSize: 14,
    marginTop: 4,
  },
  carteVide: {
    backgroundColor: '#10233D',
    padding: 25,
    borderRadius: 14,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 30,
    marginBottom: 10,
  },
  texteVide: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
  },
  message: {
    color: '#F87171',
    textAlign: 'center',
    padding: 15,
  },
});
