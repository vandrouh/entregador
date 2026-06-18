/**
 * Map.tsx — usado em iOS e Android (via react-native-maps)
 * Expo escolhe automaticamente este arquivo para plataformas nativas.
 */

import MapView, { Marker, MarkerProps, Region } from "react-native-maps";
import { StyleSheet, View } from "react-native";

interface MapProps {
  region: Region;
  markers?: MarkerProps[];
}

export default function Map({ region, markers = [] }: MapProps) {
  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={region}>
        {markers.map((marker, index) => (
          <Marker key={index} {...marker} />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: "100%", height: "100%" },
});
