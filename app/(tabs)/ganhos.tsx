import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

export default function Ganhos() {

  const historico = [
    {
      id: 1,
      data: '05/05/2026',
      valor: 'R$ 18,00'
    },

    {
      id: 2,
      data: '05/05/2026',
      valor: 'R$ 25,00'
    },

    {
      id: 3,
      data: '04/05/2026',
      valor: 'R$ 32,00'
    }
  ];

  return (

    <View style={styles.container}>

      <LinearGradient
        colors={['#ff69b4', '#a855f7']}
        style={styles.header}
      >

        <Text style={styles.title}>
          Meus Ganhos
        </Text>

      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.card}>

          <Text style={styles.label}>
            Ganhos Hoje
          </Text>

          <Text style={styles.valorDia}>
            R$ 120,00
          </Text>

        </View>

        <View style={styles.row}>

          <View style={styles.smallCard}>

            <Text style={styles.label}>
              Semana
            </Text>

            <Text style={styles.valor}>
              R$ 840,00
            </Text>

          </View>

          <View style={styles.smallCard}>

            <Text style={styles.label}>
              Mês
            </Text>

            <Text style={styles.valor}>
              R$ 3.240,00
            </Text>

          </View>

        </View>

        <Text style={styles.subTitle}>
          Histórico
        </Text>

        {historico.map((item) => (

          <View key={item.id} style={styles.historyCard}>

            <Text style={styles.data}>
              {item.data}
            </Text>

            <Text style={styles.historyValue}>
              {item.valor}
            </Text>

          </View>

        ))}

        <TouchableOpacity style={styles.pixButton}>

          <Text style={styles.pixText}>
            Solicitar Saque PIX
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {

    flex: 1,

    backgroundColor: '#f1f1f1'
  },

  header: {

    paddingTop: 60,

    paddingBottom: 25,

    paddingHorizontal: 20

  },

  title: {

    fontSize: 28,

    fontWeight: 'bold',

    color: '#fff'

  },

  content: {

    padding: 15,

    paddingBottom: 80

  },

  card: {

    backgroundColor: '#f8f8f8',

    padding: 25,

    borderRadius: 20,

    elevation: 4,

    marginBottom: 20,

    borderWidth: 1,

    borderColor: '#ff99da'
  },

  label: {

    fontSize: 14,

    color: '#777'
  },

  valorDia: {

    fontSize: 34,

    color: '#a855f7',

    fontWeight: 'bold',

    marginTop: 10
  },

  row: {

    flexDirection: 'row',

    justifyContent: 'space-between'
  },

  smallCard: {

    backgroundColor: '#f8f8f8',

    width: '48%',

    padding: 20,

    borderRadius: 20,

    elevation: 4,

    borderWidth: 1,

    borderColor: '#ff99da'
  },

  valor: {

    fontSize: 22,

    color: '#a855f7',

    fontWeight: 'bold',

    marginTop: 10
  },

  subTitle: {

    fontSize: 22,

    fontWeight: 'bold',

    color: '#a855f7',

    marginTop: 30,

    marginBottom: 15
  },

  historyCard: {

    backgroundColor: '#f8f8f8',

    padding: 20,

    borderRadius: 20,

    marginBottom: 15,

    flexDirection: 'row',

    justifyContent: 'space-between',

    elevation: 3,

    borderWidth: 1,

    borderColor: '#ff99da'
  },

  data: {

    fontSize: 16,

    color: '#2c3e50'
  },

  historyValue: {

    fontSize: 18,

    fontWeight: 'bold',

    color: '#a855f7'
  },

  pixButton: {

    backgroundColor: '#a855f7',

    padding: 18,

    borderRadius: 15,

    alignItems: 'center',

    marginTop: 30,

    marginBottom: 40
  },

  pixText: {

    color: '#fff',

    fontSize: 16,

    fontWeight: 'bold'
  }

});