
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Image,
//   Dimensions,
// } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import Login from './login';

// const { width, height } = Dimensions.get('window');

// const icons = {
//   'Intelligent Diagnose': require('../../assets/images/intelligent.jpg'),
//   'Local Diagnose': require('../../assets/images/local.jpg'),
//   'Service Function': require('../../assets/images/ser.jpg'),
//   ADAS: require('../../assets/images/ADAS.jpg'),
//   TPMS: require('../../assets/images/tpms.jpg'),
//   Diagnose: require('../../assets/images/diagnose.jpg'),
//   'Software Update': require('../../assets/images/update.jpeg'),
//   'User Info': require('../../assets/images/user.jpg'),
//   'Other modules': require('../../assets/images/other.jpg'),
// };

// const HomeScreen = () => {
//   const navigation = useNavigation();
//   const [visible, setVisible] = useState(false);
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const gridRows = [
//     [
//       { label: 'Intelligent Diagnose', width: width * 0.6 },
//       { label: 'Local Diagnose', width: width * 0.32 },
//     ],
//     [{ label: 'Software Update', width: width * 0.93 }],
//     [
//       { label: 'ADAS', width: width * 0.47 },
//       { label: 'TPMS', width: width * 0.47 },
//     ],
//     [{ label: 'Service Function', width: width * 0.93 }],
//     [
//       { label: 'User Info', width: width * 0.47 },
//       { label: 'Other modules', width: width * 0.47 },
//     ],
//   ];

//   const handleGridPress = (label: string) => {
//     if (label === 'User Info') {
//       navigation.navigate('UserInfo');
//     } else {
//       console.log(`Pressed: ${label}`);
//     }
//   };

//   const handleLogin = () => {
//     console.log('Logging in:', { username, password });
//     setVisible(false);
//   };

//   return (
//     <View style={styles.background}>
//       <View style={styles.container}>
//         <View style={styles.header}>
//           <Text style={styles.title}>DiagPlus V2</Text>
//           <TouchableOpacity
//             style={styles.loginButton}
//             onPress={() => setVisible(true)}
//           >
//             <Text style={styles.loginText}>Login</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.gridContainer}>
//           {gridRows.map((row, rowIndex) => (
//             <View key={`row-${rowIndex}`} style={styles.row}>
//               {row.map((item) => (
//                 <TouchableOpacity
//                   key={item.label}
//                   style={[styles.gridItem, { width: item.width }]}
//                   onPress={() => handleGridPress(item.label)}
//                 >
//                   {icons[item.label] && (
//                     <Image source={icons[item.label]} style={styles.icon} />
//                   )}
//                   <Text style={styles.gridText}>{item.label}</Text>
//                 </TouchableOpacity>
//               ))}
//             </View>
//           ))}
//         </View>

//         <Login
//           visible={visible}
//           username={username}
//           password={password}
//           setUsername={setUsername}
//           setPassword={setPassword}
//           onLogin={handleLogin}
//           onCancel={() => setVisible(false)}
//         />
//       </View>
//     </View>
//   );
// };

// export default HomeScreen;

// const styles = StyleSheet.create({
//   background: {
//     flex: 1,
//     backgroundColor: '#041b34ff',
//   },
//   container: {
//     flex: 1,
//     padding: 10,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: 'red',
//     padding: 14,
//     borderRadius: 10,
//     marginBottom: 12,
//     alignItems: 'center',
//   },
//   title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
//   loginButton: {
//     backgroundColor: 'red',
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 5,
//   },
//   loginText: { color: '#fff', fontWeight: 'bold' },
//   gridContainer: { flex: 1, justifyContent: 'space-between' },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 20,
//   },
//   gridItem: {
//     backgroundColor: 'white',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 10,
//     borderWidth: 1.5,
//     borderColor: 'red',
//     height: height * 0.14,
//     padding: 8,
//   },
//   gridText: {
//     color: 'black',
//     textAlign: 'center',
//     fontWeight: '800',
//     marginTop: 8,
//     fontSize: 12,
//   },
//   icon: {
//     width: width * 0.3,
//     height: width * 0.2,
//     resizeMode: 'contain',
//   },
// });

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Login from './login';

const { width, height } = Dimensions.get('window');

const icons = {
  'Intelligent Diagnose': require('../../assets/images/intelligent.jpg'),
  'Local Diagnose': require('../../assets/images/local.jpg'),
  'Service Function': require('../../assets/images/ser.jpg'),
  ADAS: require('../../assets/images/ADAS.jpg'),
  TPMS: require('../../assets/images/tpms.jpg'),
  Diagnose: require('../../assets/images/diagnose.jpg'),
  'Software Update': require('../../assets/images/update.jpeg'),
  'User Info': require('../../assets/images/user.jpg'),
  'Other modules': require('../../assets/images/other.jpg'),
};

const HomeScreen = () => {
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const gridRows = [
    [
      { label: 'Intelligent Diagnose', width: width * 0.6 },
      { label: 'Local Diagnose', width: width * 0.32 },
    ],
    [{ label: 'Software Update', width: width * 0.93 }],
    [
      { label: 'ADAS', width: width * 0.47 },
      { label: 'TPMS', width: width * 0.47 },
    ],
    [{ label: 'Service Function', width: width * 0.93 }],
    [
      { label: 'User Info', width: width * 0.47 },
      { label: 'Other modules', width: width * 0.47 },
    ],
  ];

  const handleGridPress = (label: string) => {
    if (label === 'User Info') {
      navigation.navigate('UserInfo');
    } else {
      console.log(`Pressed: ${label}`);
    }
  };

  const handleLogin = () => {
    console.log('Logging in:', { username, password });
    setVisible(false);
  };

  return (
    <View style={styles.background}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>DiagPlus V2</Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => setVisible(true)}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.gridContainer}>
          {gridRows.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} style={styles.row}>
              {row.map((item) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.gridItem, { width: item.width }]}
                  onPress={() => handleGridPress(item.label)}
                >
                  {icons[item.label] && (
                    <Image source={icons[item.label]} style={styles.icon} />
                  )}
                  <Text style={styles.gridText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        <Login
          visible={visible}
          username={username}
          password={password}
          setUsername={setUsername}
          setPassword={setPassword}
          onLogin={handleLogin}
          onCancel={() => setVisible(false)}
        />
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#041b34ff',
  },
  container: {
    flex: 1,
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'red',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
  },
  title: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  loginButton: {
    backgroundColor: 'red',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  loginText: { color: '#fff', fontWeight: 'bold' },
  gridContainer: { flex: 1, justifyContent: 'space-between' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  gridItem: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: 'red',
    height: height * 0.14,
    padding: 8,
  },
  gridText: {
    color: 'black',
    textAlign: 'center',
    fontWeight: '800',
    marginTop: 8,
    fontSize: 12,
  },
  icon: {
    width: width * 0.3,
    height: width * 0.2,
    resizeMode: 'contain',
  },
});
