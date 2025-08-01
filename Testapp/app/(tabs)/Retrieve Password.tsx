import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const RetrievePasswordScreen = () => {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');

  const handleResetPassword = () => {
    if (!username || !phone) {
      Alert.alert('Error', 'Please enter both fields');
    } else {
      Alert.alert('Password Reset', 'A reset link/code will be sent.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#1e3f66" barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerText}>Retrieve Password</Text>
      </View>

      <View style={styles.noteContainer}>
        <Text style={styles.noteText}>
          Note: If you did not receive verification code sent to your Email,
          please visit https://diagzone.com for service.
        </Text>
      </View>

      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Phone number"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>RESET PASSWORD</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default RetrievePasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    backgroundColor: '#1e3f66',
    padding: 14,
    borderRadius: 4,
  },
  headerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  noteContainer: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    marginVertical: 15,
    borderRadius: 4,
  },
  noteText: {
    fontSize: 13,
    color: '#444',
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#999',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
