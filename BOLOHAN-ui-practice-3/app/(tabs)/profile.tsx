import React, { useState } from 'react';
import { ScrollView, View, Image, TextInput, Pressable, Text, Alert } from 'react-native';
import { globalStyles } from '../../styles/global';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [secondName, setSecondName] = useState('');

  const handleSave = () => {
    Alert.alert('Інформація', `Користувач: ${name}\nСтатус: ${secondName}`);
  };

  const handleClear = () => {
    setName('');
    setSecondName('');
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={globalStyles.container}>
        <Text style={globalStyles.titleText}>Профіль — BOLOHAN DANIIL</Text>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={globalStyles.avatar}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Ім'я"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Статус або роль"
          value={secondName}
          onChangeText={setSecondName}
        />
        <View style={globalStyles.rowContainer}>
          <Pressable style={[globalStyles.button, globalStyles.primaryButton]} onPress={handleSave}>
            <Text style={globalStyles.buttonText}>Зберегти</Text>
          </Pressable>
          <Pressable style={[globalStyles.button, globalStyles.redBtn]} onPress={handleClear}>
            <Text style={globalStyles.buttonText}>Очистити</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
