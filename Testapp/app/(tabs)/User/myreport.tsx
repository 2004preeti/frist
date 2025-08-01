import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MyReport() {
  const [activeTab, setActiveTab] = useState('Own Reports');

  const tabs = ['Health Reports', 'Remote Reports', 'Recorded Data'];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>My Report</Text>
        <Ionicons name="home" size={28} color="#fff" />
      </View>

      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.reportArea}></ScrollView>

      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Select All</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Rename</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Filter</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    backgroundColor: '#003366',
    padding: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: { fontSize: 20, color: '#fff', fontWeight: 'bold' },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#ccc',
  },
  tab: {
    padding: 10,
    borderRadius: 8,
    margin: 5,
  },
  activeTab: {
    backgroundColor: '#888',
  },
  tabText: {
    fontSize: 14,
    color: '#333',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  reportArea: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  bottomButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#ccc',
    padding: 10,
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#e0e0e0',
    padding: 12,
    borderRadius: 6,
    width: '30%',
    marginVertical: 4,
    alignItems: 'center',
  },
  buttonText: {
    fontWeight: 'bold',
    color: '#333',
  },
});
