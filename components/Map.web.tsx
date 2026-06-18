/**
 * Map.web.tsx — fallback para web (react-native-maps não suporta browser)
 * Expo escolhe automaticamente este arquivo quando o target é web.
 */

import { View, Text, StyleSheet } from "react-native";
import type { Region } from "react-native-maps";

interface MarkerProps {
  coordinate: { latitude: number; longitude: number };
  title?: string;
  description?: string;
}

interface MapProps {
  region: Region;
  markers?: MarkerProps[];
}

export default function Map({ region }: MapProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Mapa não disponível na web</Text>
      <Text style={styles.coords}>
        Lat: {region.latitude.toFixed(5)} / Lng: {region.longitude.toFixed(5)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#a855f7",
  },
  coords: {
    fontSize: 14,
    color: "#777",
  },
});
