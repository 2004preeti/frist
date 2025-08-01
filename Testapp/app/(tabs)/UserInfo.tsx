import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

const items = [
  {
    label: 'My Report',
    icon: require('../../assets/images/report..png'),
    screen: '/User/report',
  },
  {
    label: 'VCI',
    icon: require('../../assets/images/vci.png'),
    screen: '/vci',
  },
  {
    label: 'VCI Management',
    icon: require('../../assets/images/vci.manage.jpeg'),
    screen: '/vci-management',
  },
  {
    label: 'Add new VCI',
    icon: require('../../assets/images/add new.webp'),
    screen: '/vci-add',
  },
  {
    label: 'Fix connector firmware/system',
    icon: require('../../assets/images/firmware.jpeg'),
    screen: '/firmware',
  },
  {
    label: 'ADAS equipment selection',
    icon: require('../../assets/images/ADAS.jpg'),
    screen: '/ADAS',
  },
  { label: 'Sample', icon: require('../../assets/images/sample.png') },
  {
    label: 'Vehicle Voltage',
    icon: require('../../assets/images/voltage.jpeg'),
    screen: '/voltage',
  },
  {
    label: 'Profile',
    icon: require('../../assets/images/profile.png'),
    screen: '/Profile',
  },
  {
    label: 'Change Password',
    icon: require('../../assets/images/change password.png'),
    screen: '/ChangePassword',
  },
  {
    label: 'Settings',
    icon: require('../../assets/images/setting.png'),
    screen: '/settings',
  },
  {
    label: 'Diagnostics Software Clear',
    icon: require('../../assets/images/software clear.png'),
    screen: '/diagnostics-clear',
  },
];

export default function UserInfo() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>User Info</Text>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.row}
            onPress={() => {
              if (item.screen) {
                router.push('/UserInfo');
              }
            }}
          >
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.label}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const screenHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'hsla(0, 0%, 97%, 1.00)',
    paddingTop: 30,
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    paddingBottom: 10,
    color: '#000000',
    backgroundColor: 'red',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: 'white',
  },
  icon: {
    width: 40,
    height: 40,
    marginRight: 16,
    resizeMode: 'contain',
  },
  label: {
    fontSize: 16,
  },
});
