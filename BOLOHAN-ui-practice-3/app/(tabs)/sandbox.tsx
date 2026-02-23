import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Image, Pressable, Alert } from 'react-native';
import { globalStyles } from '../../styles/global';

export default function SandboxScreen() {
  const [inputText, setInputText] = useState('');

  const handleShowAlert = () => {
    Alert.alert('Результат', `Ви ввели: ${inputText}`);
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={globalStyles.container}>
        <Text style={globalStyles.titleText}>Пісочниця — BOLOHAN DANIIL</Text>
        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={[globalStyles.image, { width: 100, height: 100, alignSelf: 'center' }]}
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Введіть текст"
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable style={globalStyles.button} onPress={handleShowAlert}>
          <Text style={globalStyles.buttonText}>Показати результат</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
