import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';

export default function Podrobnosti() {
  return (
    <View style={styles.container}>
      <Text style={styles.naslov}>Podrobnosti</Text>
      <Text style={styles.besedilo}>
        Tukaj napišite vsebino ali opis svoje aplikacije.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.m, backgroundColor: colors.background },
  naslov: { fontSize: 24, fontWeight: 'bold', color: colors.text },
  besedilo: { color: colors.muted, marginTop: spacing.s },
});