import React from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../../styles/global';

export default function HomeScreen() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Головна — BOLOHAN DANIIL</Text>
      <Text style={{ textAlign: 'center', color: '#666', fontSize: 16 }}>
        Вітаю у практичній роботі №3 з Expo Router.
      </Text>
    </View>
  );
}
