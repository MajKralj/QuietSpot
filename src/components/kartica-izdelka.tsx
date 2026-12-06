import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { colors, spacing } from '../theme';

export type Lokacija = {
  id: string;
  ime: string;
  opis: string;
  latitude: number;
  longitude: number;
};

type Props = {
  lokacije: Lokacija[];
};

export default function ZemljevidLokacij({ lokacije }: Props) {
  const [izbrana, setIzbrana] = useState<Lokacija | null>(null);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.zemljevid}
        initialRegion={{
          latitude: 46.0569,
          longitude: 14.5058,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {lokacije.map((l) => (
          <Marker
            key={l.id}
            coordinate={{ latitude: l.latitude, longitude: l.longitude }}
            title={l.ime}
            pinColor={izbrana?.id === l.id ? colors.primary : 'red'}
            onPress={() => setIzbrana(l)}
          />
        ))}
      </MapView>

      <View style={styles.info}>
        {izbrana ? (
          <>
            <Text style={styles.ime}>{izbrana.ime}</Text>
            <Text style={styles.opis}>{izbrana.opis}</Text>
          </>
        ) : (
          <Text style={styles.opis}>Tapni na označbo na zemljevidu.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  zemljevid: { flex: 1 },
  info: {
    backgroundColor: colors.card,
    padding: spacing.m,
  },
  ime: { color: colors.text, fontSize: 18, fontWeight: '600' },
  opis: { color: colors.muted, marginTop: 4 },
});