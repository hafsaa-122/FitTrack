
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="light-content" backgroundColor="#071426" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>FITTRACK</Text>
          <Text style={styles.headerSubtitle}>YOUR FITNESS JOURNEY</Text>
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

      {/* Weekly Goal */}
      <View style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroLabel}>OBJECTIF HEBDOMADAIRE</Text>
            <Text style={styles.heroTitle}>Ton progrès</Text>
          </View>
          <Text style={styles.targetIcon}>🎯</Text>
        </View>

        <View style={styles.progressInfo}>
          <Text style={styles.heroNumber}>135</Text>
          <Text style={styles.heroTotal}> / 150 min</Text>
          <View style={styles.percentBadge}>
            <Text style={styles.percentText}>90%</Text>
          </View>
        </View>

        <View style={styles.progressBackground}>
          <View style={styles.progressFill} />
        </View>

        <Text style={styles.remaining}>
          Encore 15 minutes pour atteindre ton objectif !
        </Text>
      </View>

      {/* Statistics */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Vue d'ensemble</Text>
        <Text style={styles.sectionSubtitle}>Cette semaine</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Text>🏃</Text>
          </View>
          <Text style={styles.statNumber}>03</Text>
          <Text style={styles.statLabel}>Séances</Text>
          <Text style={styles.statSmall}>Enregistrées</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Text>⏱️</Text>
          </View>
          <Text style={styles.statNumber}>135</Text>
          <Text style={styles.statLabel}>Minutes</Text>
          <Text style={styles.statSmall}>Temps total</Text>
        </View>
      </View>

      {/* Activities */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Activités</Text>
        <Text style={styles.sectionSubtitle}>Répartition du temps</Text>
      </View>

      <View style={styles.activityCard}>
        <View style={styles.activityRow}>
          <View style={styles.activityName}>
            <Text style={styles.activityEmoji}>🏃</Text>
            <Text style={styles.activityText}>Course</Text>
          </View>
          <Text style={styles.activityTime}>60 min</Text>
        </View>
        <View style={styles.activityBackground}>
          <View style={[styles.activityFill, { width: '100%' }]} />
        </View>

        <View style={styles.activityRow}>
          <View style={styles.activityName}>
            <Text style={styles.activityEmoji}>🏋️</Text>
            <Text style={styles.activityText}>Musculation</Text>
          </View>
          <Text style={styles.activityTime}>45 min</Text>
        </View>
        <View style={styles.activityBackground}>
          <View style={[styles.activityFill, { width: '75%' }]} />
        </View>

        <View style={styles.activityRow}>
          <View style={styles.activityName}>
            <Text style={styles.activityEmoji}>🧘</Text>
            <Text style={styles.activityText}>Yoga</Text>
          </View>
          <Text style={styles.activityTime}>30 min</Text>
        </View>
        <View style={styles.activityBackground}>
          <View style={[styles.activityFill, { width: '50%' }]} />
        </View>
      </View>

      {/* Motivation */}
      <View style={styles.motivationCard}>
        <Text style={styles.motivationIcon}>⚡</Text>
        <View style={styles.motivationContent}>
          <Text style={styles.motivationTitle}>Continue comme ça !</Text>
          <Text style={styles.motivationText}>
            Chaque séance te rapproche de ton objectif.
          </Text>
        </View>
      </View>

      <Text style={styles.footer}>FITTRACK • KEEP MOVING</Text>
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
    width: '90%',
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
