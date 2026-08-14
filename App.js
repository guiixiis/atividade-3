import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import Bloco1Screen from './src/screens/Bloco1Screen';
import Bloco2Screen from './src/screens/Bloco2Screen';
import Bloco3Screen from './src/screens/Bloco3Screen';
import Bloco4Screen from './src/screens/Bloco4Screen';
import { theme } from './src/theme/theme';

const SCREENS = {
  home: HomeScreen,
  bloco1: Bloco1Screen,
  bloco2: Bloco2Screen,
  bloco3: Bloco3Screen,
  bloco4: Bloco4Screen,
};

export default function App() {
  const [rota, setRota] = useState('home');

  const Tela = SCREENS[rota];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {rota === 'home' ? (
        <HomeScreen onSelect={(id) => setRota(id)} />
      ) : (
        <Tela onBack={() => setRota('home')} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },
});
