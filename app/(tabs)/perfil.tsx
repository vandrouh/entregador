import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

export default function Perfil() {

  return (

    <View style={styles.container}>

      <LinearGradient
        colors={['#ff69b4', '#a855f7']}
        style={styles.header}
      >

        <Image
          source={{
            uri: 'https://i.pravatar.cc/300'
          }}
          style={styles.avatar}
        />

        <Text style={styles.nome}>
          João Silva
        </Text>

        <Text style={styles.status}>
          Entregador Ativo
        </Text>

      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Dados Pessoais
          </Text>

          <Text style={styles.label}>
            CPF
          </Text>

          <Text style={styles.info}>
            000.000.000-00
          </Text>

          <Text style={styles.label}>
            Telefone
          </Text>

          <Text style={styles.info}>
            (11) 99999-9999
          </Text>

          <Text style={styles.label}>
            E-mail
          </Text>

          <Text style={styles.info}>
            entregador@email.com
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Dados da CNH
          </Text>

          <Text style={styles.label}>
            Número da CNH
          </Text>

          <Text style={styles.info}>
            12345678900
          </Text>

          <Text style={styles.label}>
            Categoria
          </Text>

          <Text style={styles.info}>
            A/B
          </Text>

          <Text style={styles.label}>
            Validade
          </Text>

          <Text style={styles.info}>
            15/08/2030
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Veículo
          </Text>

          <Text style={styles.label}>
            Tipo
          </Text>

          <Text style={styles.info}>
            Moto
          </Text>

          <Text style={styles.label}>
            Modelo
          </Text>

          <Text style={styles.info}>
            Honda CG 160
          </Text>

          <Text style={styles.label}>
            Placa
          </Text>

          <Text style={styles.info}>
            ABC-1234
          </Text>

        </View>

        <TouchableOpacity style={styles.button}>

          <Text style={styles.buttonText}>
            Editar Perfil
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

    paddingBottom: 30,

    alignItems: 'center'
  },

  avatar: {

    width: 120,

    height: 120,

    borderRadius: 60,

    borderWidth: 4,

    borderColor: '#ff99da'
  },

  nome: {

    color: '#fff',

    fontSize: 26,

    fontWeight: 'bold',

    marginTop: 15
  },

  status: {

    color: '#fff',

    fontSize: 16,

    marginTop: 5
  },

  content: {

    padding: 15,

    paddingBottom: 120
  },

  card: {

    backgroundColor: '#f8f8f8',

    padding: 20,

    borderRadius: 20,

    elevation: 4,

    borderWidth: 1,

    borderColor: '#ff99da',

    marginBottom: 20
  },

  sectionTitle: {

    fontSize: 20,

    fontWeight: 'bold',

    marginBottom: 15,

    color: '#a855f7'
  },

  label: {

    fontSize: 13,

    color: '#777',

    marginTop: 10
  },

  info: {

    fontSize: 17,

    fontWeight: 'bold',

    marginTop: 5,

    color: '#2c3e50'
  },

  button: {

    backgroundColor: '#a855f7',

    padding: 18,

    borderRadius: 15,

    alignItems: 'center'
  },

  buttonText: {

    color: '#fff',

    fontWeight: 'bold',

    fontSize: 16
  }

});