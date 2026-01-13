import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>("")
  const ageAsNumber: number =
    !isNaN(Number(age)) === true ? Number(age) : 0

  const lowerHr: number = ageAsNumber > 0 ? (220 - ageAsNumber ) * 0.65 : 0
  const upperHr: number = ageAsNumber > 0 ? (220 - ageAsNumber) * 0.85 : 0

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate limits</Text>
      <Text>Enter your age:</Text>
      <TextInput
        style={styles.input}
        placeholder='Your age'
        keyboardType='number-pad'
        value={age}
        onChangeText={setAge}
      ></TextInput>
      <Text>Lower limit: {lowerHr.toFixed(0)} bpm</Text>
      <Text>Upper limit: {upperHr.toFixed(0)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 32,
  },
  input:{
    borderWidth: 1,
    borderColor: 'black' 
  },
});
