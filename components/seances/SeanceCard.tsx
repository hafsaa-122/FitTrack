
import { StyleSheet, Text, View } from 'react-native';
import { Session } from '../../types/Session';

type Props = {
  seance: Session;
};

export default function SeanceCard({ seance }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.activity}>{seance.activite}</Text>

      <Text style={styles.info}>📅 {seance.date}</Text>

      <Text style={styles.info}>⏱️ {seance.duree} minutes</Text>

      <Text style={styles.info}>Intensité : {seance.intensite}</Text>

      {seance.commentaire ? (
        <Text style={styles.comment}>{seance.commentaire}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#102541',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1C385C',
  },
  activity: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  info: {
    color: '#A8BEDB',
    fontSize: 14,
    marginBottom: 7,
  },
  comment: {
    color: '#60A5FA',
    fontSize: 13,
    marginTop: 5,
  },
});
