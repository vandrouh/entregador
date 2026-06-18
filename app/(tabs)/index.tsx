/**
 * Home — mapa em tempo real + modal de nova entrega
 *
 * NOTA sobre expo-notifications no Expo Go (SDK 53+):
 * Push notifications remotas foram removidas do Expo Go.
 * Notificações locais (scheduleNotificationAsync) ainda funcionam
 * e são usadas aqui para simular o aviso de nova entrega.
 * Para push remoto em produção, use um development build.
 */

import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Modal,
  TouchableOpacity,
  Image,
  Platform,
} from "react-native";

import Map from "@/components/Map";
import * as Location from "expo-location";
import { LocationObject } from "expo-location";
import * as Notifications from "expo-notifications";
import { LinearGradient } from "expo-linear-gradient";

import { useAuth } from "@/context/auth.context";

// Configura o handler de notificações locais (funciona no Expo Go)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false, // false evita warning de badge no Expo Go
  }),
});

export default function HomeScreen() {
  const { entregador, signOut } = useAuth();

  const [location, setLocation] = useState<LocationObject | null>(null);
  const [online, setOnline] = useState(false);
  const [novaEntrega, setNovaEntrega] = useState(false);

  // Ref para evitar múltiplos listeners de localização
  const locationSubscription = useRef<Location.LocationSubscription | null>(null);

  // ── Permissão e rastreamento de localização ────────────────
  async function startLocationTracking() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    // Cancela subscription anterior se existir
    locationSubscription.current?.remove();

    locationSubscription.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 5000,
        distanceInterval: 10,
      },
      (response) => setLocation(response),
    );
  }

  // ── Permissão de notificações locais ──────────────────────
  async function registerForNotifications() {
    // No Android é necessário criar o canal de notificação
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("default", {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
      });
    }

    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") return;
  }

  useEffect(() => {
    startLocationTracking();
    registerForNotifications();

    // Cleanup: para o rastreamento ao desmontar
    return () => {
      locationSubscription.current?.remove();
    };
  }, []);

  // ── Simula recebimento de nova entrega ─────────────────────
  function receberEntrega() {
    if (!online) return;
    setNovaEntrega(true);
  }

  // ── Notificação local (funciona no Expo Go) ────────────────
  async function enviarNotificacaoLocal() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "🚀 Nova Entrega",
        body: "McDonalds → Rua das Flores",
        sound: true,
      },
      trigger: null, // dispara imediatamente
    });
  }

  function aceitarEntrega() {
    setNovaEntrega(false);
  }

  function recusarEntrega() {
    setNovaEntrega(false);
  }

  return (
    <View style={styles.container}>
      {/* ── Header ── */}
      <LinearGradient colors={["#ff69b4", "#a855f7"]} style={styles.header}>
        <View style={styles.userContainer}>
          <Image
            source={{ uri: "https://i.pravatar.cc/300" }}
            style={[styles.avatar, { borderColor: online ? "#9be38c" : "#fff" }]}
          />
          <Text style={styles.title}>{entregador?.nome ?? "Entregador"}</Text>
        </View>

        <View style={styles.onlineContainer}>
          <Text style={[styles.onlineText, { color: online ? "#d9ffcf" : "#ffffff" }]}>
            {online ? "Online" : "Offline"}
          </Text>
          <Switch
            value={online}
            onValueChange={setOnline}
            trackColor={{ false: "#767577", true: "#9be38c" }}
            thumbColor={online ? "#ffffff" : "#f4f3f4"}
            ios_backgroundColor="#767577"
          />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* ── Mapa ── */}
      {location && (
        <Map
          region={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          markers={[
            {
              coordinate: {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              },
              title: "Você",
              description: "Entregador Online",
              children: <Text style={{ fontSize: 24 }}>🛵</Text>,
            },
            {
              coordinate: {
                latitude: location.coords.latitude + 0.002,
                longitude: location.coords.longitude + 0.002,
              },
              title: "McDonalds",
              description: "Pendente • R$ 18,00",
              pinColor: "#ff69b4",
            },
            {
              coordinate: {
                latitude: location.coords.latitude - 0.003,
                longitude: location.coords.longitude + 0.001,
              },
              title: "Burger King",
              description: "Aceita • R$ 25,00",
              pinColor: "#4ade80",
            },
            {
              coordinate: {
                latitude: location.coords.latitude + 0.001,
                longitude: location.coords.longitude - 0.002,
              },
              title: "👑 Habib's VIP",
              description: "VIP • R$ 32,00",
              pinColor: "#a855f7",
            },
          ]}
        />
      )}

      {/* ── Botão de simulação ── */}
      <TouchableOpacity
        style={styles.fakeButton}
        onPress={() => {
          receberEntrega();
          enviarNotificacaoLocal();
        }}
      >
        <Text style={styles.fakeButtonText}>Simular Nova Entrega</Text>
      </TouchableOpacity>

      {/* ── Modal de nova entrega ── */}
      <Modal visible={novaEntrega} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nova Entrega 🚀</Text>

            <Text style={styles.label}>Retirada</Text>
            <Text style={styles.info}>McDonalds Osasco</Text>

            <Text style={styles.label}>Entrega</Text>
            <Text style={styles.info}>Rua das Flores, 120</Text>

            <Text style={styles.label}>Distância</Text>
            <Text style={styles.info}>4.2 km</Text>

            <Text style={styles.valor}>R$ 18,00</Text>

            <View style={styles.buttonsContainer}>
              <TouchableOpacity style={styles.acceptButton} onPress={aceitarEntrega}>
                <Text style={styles.buttonText}>Aceitar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.rejectButton} onPress={recusarEntrega}>
                <Text style={styles.buttonText}>Recusar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f1f1",
  },

  userContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    borderWidth: 3,
    marginRight: 15,
  },

  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
  },

  onlineContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 15,
    borderRadius: 15,
  },

  onlineText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  logoutButton: {
    marginTop: 12,
    alignSelf: "flex-end",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },

  logoutText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "bold",
  },

  fakeButton: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    backgroundColor: "#a855f7",
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 20,
    shadowColor: "#a855f7",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },

  fakeButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  modalContent: {
    backgroundColor: "#f8f8f8",
    padding: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderWidth: 1,
    borderColor: "#ff99da",
  },

  modalTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#a855f7",
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    color: "#777",
    marginTop: 10,
  },

  info: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
    color: "#2c3e50",
  },

  valor: {
    fontSize: 34,
    color: "#a855f7",
    fontWeight: "bold",
    marginTop: 20,
  },

  buttonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  acceptButton: {
    backgroundColor: "#a855f7",
    width: "48%",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  rejectButton: {
    backgroundColor: "#ff69b4",
    width: "48%",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
