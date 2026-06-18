import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

export default function Ajuda() {

  return (

    <View style={styles.container}>

      <LinearGradient
        colors={['#ff69b4', '#a855f7']}
        style={styles.header}
      >

        <Text style={styles.title}>
          Central de Ajuda
        </Text>

      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.card}>

          <Text style={styles.question}>
            Como aceitar entregas?
          </Text>

          <Text style={styles.answer}>
            Vá até a aba entregas e clique em aceitar.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.question}>
            Como sacar meus ganhos?
          </Text>

          <Text style={styles.answer}>
            Vá na tela ganhos e clique em solicitar saque PIX.
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.question}>
            Como alterar meus documentos?
          </Text>

          <Text style={styles.answer}>
            Acesse perfil e atualize suas informações.
          </Text>

        </View>

        <Text style={styles.subTitle}>
          Suporte
        </Text>

        <TouchableOpacity style={styles.button}>

          <Text style={styles.buttonText}>
            Abrir Chat
          </Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>

          <Text style={styles.buttonText}>
            Enviar E-mail
          </Text>

        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>

          <Text style={styles.buttonText}>
            Ligar para suporte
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

    paddingBottom: 100
  },

  subTitle: {

    fontSize: 22,

    fontWeight: 'bold',

    color: '#a855f7',

    marginTop: 20,

    marginBottom: 15
  },

  card: {

    backgroundColor: '#f8f8f8',

    padding: 20,

    borderRadius: 20,

    marginBottom: 15,

    elevation: 4,

    borderWidth: 1,

    borderColor: '#ff99da'
  },

  question: {

    fontSize: 18,

    fontWeight: 'bold',

    marginBottom: 10,

    color: '#2c3e50'
  },

  answer: {

    fontSize: 15,

    color: '#555',

    lineHeight: 22
  },

  button: {

    backgroundColor: '#a855f7',

    padding: 18,

    borderRadius: 15,

    alignItems: 'center',

    marginBottom: 15
  },

  buttonText: {

    color: '#fff',

    fontSize: 16,

    fontWeight: 'bold'
  }

});