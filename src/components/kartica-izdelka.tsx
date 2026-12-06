import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme';
import { formatirajCeno } from '../utils/formatiraj-ceno';

type Props = {
  naziv: string;
  cena: number;
};

export default function KarticaIzdelka({ naziv, cena }: Props) {
  return (
    <View style={styles.kartica}>
      <Text style={styles.naziv}>{naziv}</Text>
      <Text style={styles.cena}>{formatirajCeno(cena)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kartica: {
    backgroundColor: colors.card,
    padding: spacing.m,
    borderRadius: 12,
    marginBottom: spacing.s,
  },
  naziv: { color: colors.text, fontSize: 18, fontWeight: '600' },
  cena: { color: colors.muted, marginTop: 4 },
});