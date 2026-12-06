import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ZemljevidLokacij, { Lokacija } from '../components/zemljevid-lokacij';
import { colors, spacing } from '../theme';

const lokacije: Lokacija[] = [
  { id: '1', ime: 'Knjižnica', opis: 'Hrup: nizek', latitude: 46.0511, longitude: 14.5051 },
  { id: '2', ime: 'Park', opis: 'Hrup: srednji', latitude: 46.0569, longitude: 14.5058 },
  { id: '3', ime: 'Kavarna', opis: 'Hrup: visok', latitude: 46.0610, longitude: 14.5120 },
];

export default function Domov() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <ZemljevidLokacij lokacije={lokacije} />
      <View style={[styles.spodaj, { paddingBottom: spacing.m + insets.bottom }]}>
        <Link href="/podrobnosti" style={styles.povezava}>
          Na podrobnosti
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  spodaj: { padding: spacing.m, backgroundColor: colors.card },
  povezava: { color: colors.primary, fontSize: 16 },
});