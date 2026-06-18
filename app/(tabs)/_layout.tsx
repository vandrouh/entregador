import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function TabLayout() {

  return (

    <Tabs
      screenOptions={{

        headerShown: false,

        tabBarActiveTintColor: '#a855f7',

        tabBarInactiveTintColor: '#ffffff',

        tabBarStyle: {

          borderTopWidth: 0,

          backgroundColor: 'transparent',

          position: 'absolute'

        },

        tabBarBackground: () => (

          <LinearGradient
            colors={['#ff69b4', '#a855f7']}
            style={{ flex: 1 }}
          />

        )

      }}
    >

      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home"
              size={size}
              color={color}
            />
          )
        }}
      />

      <Tabs.Screen
        name="entregas"
        options={{
          title: 'Entregas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="bicycle"
              size={size}
              color={color}
            />
          )
        }}
      />

      <Tabs.Screen
        name="ganhos"
        options={{
          title: 'Ganhos',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="wallet"
              size={size}
              color={color}
            />
          )
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              size={size}
              color={color}
            />
          )
        }}
      />

      <Tabs.Screen
        name="ajuda"
        options={{
          title: 'Ajuda',
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="help-circle"
              size={size}
              color={color}
            />
          )
        }}
      />

    </Tabs>

  );
}