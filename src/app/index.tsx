import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import ZemljevidLokacij, { Lokacija } from '../components/zemljevid-lokacij';
import { colors, spacing } from '../theme';

const lokacije: Lokacija[] = [
  { id: '1', ime: 'Knjižnica', opis: 'Hrup: nizek', latitude: 46.0511, longitude: 14.5051 },
  { id: '2', ime: 'Park', opis: 'Hrup: srednji', latitude: 46.0569, longitude: 14.5058 },
  { id: '3', ime: 'Kavarna', opis: 'Hrup: visok', latitude: 46.0610, longitude: 14.5120 },
];

export default function Domov() {
  return (
    <View style={styles.container}>
      <ZemljevidLokacij lokacije={lokacije} />
      <Link href="/podrobnosti" style={styles.povezava}>
        Na podrobnosti
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  povezava: { color: colors.primary, padding: spacing.m, fontSize: 16 },
});