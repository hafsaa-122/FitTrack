import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil' }}
      />
      <Tabs.Screen
        name="seances"
        options={{ title: 'Séances' }}
      />
      <Tabs.Screen
        name="objectifs"
        options={{ title: 'Objectifs' }}
      />
      <Tabs.Screen
        name="calendrier"
        options={{ title: 'Calendrier' }}
      />
    </Tabs>
  );
}