//   import React from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';

// interface LoginProps {
//   visible: boolean;
//   username: string;
//   password: string;
//   setUsername: (text: string) => void;
//   setPassword: (text: string) => void;
//   onLogin: () => void;
//   onCancel: () => void;
// }

// const Login: React.FC<LoginProps> = ({
//   visible,
//   username,
//   password,
//   setUsername,
//   setPassword,
//   onLogin,
//   onCancel,
// }) => {

//     return (

//     <Modal visible={visible} transparent animationType="slide">
//       <View style={styles.modalOverlay}>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalHeaderText}>Login</Text>
//           </View>
//           <TextInput
//             placeholder="Username"
//             value={username}
//             onChangeText={setUsername}
//             style={styles.input}
//             placeholderTextColor="#555"
//           />
//           <TextInput
//             placeholder="Password"
//             value={password}
//             onChangeText={setPassword}
//             style={styles.input}
//             placeholderTextColor="#555"
//             secureTextEntry
//           />
//           <TouchableOpacity style={styles.loginBtn} onPress={onLogin}>
//             <Text style={styles.loginText}>Login</Text>
//           </TouchableOpacity>
//           <View style={styles.linkRow}>
//             <Text style={styles.linkText}>Retrieve Password</Text>
//             <Text style={styles.linkText}>New Registration</Text>
//           </View>
//           <TouchableOpacity onPress={onCancel}>
//             <Text style={{ textAlign: 'center', marginTop: 10 }}>Cancel</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// }

// export default Login;

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContainer: {
//     width: '85%',
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     padding: 20,
//   },
//   modalHeader: {
//     backgroundColor: 'red',
//     padding: 10,
//     borderTopLeftRadius: 10,
//     borderTopRightRadius: 10,
//     marginBottom: 10,
//   },
//   modalHeaderText: {
//     color: '#fff',
//     fontWeight: 'bold',
//     fontSize: 18,
//     textAlign: 'center',
//   },
//   input: {
//     borderColor: '#ccc',
//     borderWidth: 1,
//     borderRadius: 6,
//     padding: 10,
//     marginTop: 10,
//   },
//   loginBtn: {
//     backgroundColor: 'red',
//     padding: 12,
//     borderRadius: 6,
//     marginTop: 15,
//   },
//   loginText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: 'bold',
//   },
//   linkRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 15,
//   },
//   linkText: {
//     color: 'red',
//     fontSize: 13,
//   },
// });

import React from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';

interface LoginProps {
  visible: boolean;
  username: string;
  password: string;
  setUsername: (text: string) => void;
  setPassword: (text: string) => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({
  visible,
  username,
  password,
  setUsername,
  setPassword,
  onCancel,
}) => {
  const router = useRouter();

  const handleLogin = async () => {
    try {
      const response = await fetch('http://192.168.1.23:3000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        router.replace('/'); 
      } else {
        Alert.alert(
          'Login Failed',
          result.message || 'Invalid username or password'
        );
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Unable to connect to the server');
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalHeaderText}>Login</Text>
          </View>
          <TextInput
            placeholder="Username"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
            placeholderTextColor="#555"
          />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            placeholderTextColor="#555"
            secureTextEntry
          />
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onCancel}>
            <Text style={{ textAlign: 'center', marginTop: 10, color: '#333' }}>
              Cancel
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default Login;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  modalHeader: {
    backgroundColor: 'red',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    marginBottom: 10,
  },
  modalHeaderText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginTop: 10,
  },
  loginBtn: {
    backgroundColor: 'red',
    padding: 12,
    borderRadius: 6,
    marginTop: 15,
  },
  loginText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
