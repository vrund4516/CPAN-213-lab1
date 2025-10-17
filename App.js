import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>CPAN 213</Text>
        <Text style={styles.subtitle}>Cross-Platform Mobile Development</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.greeting}>Hello, I’m Vrundkumar Patel!</Text>
        <Text style={styles.info}>Student ID: N01710067</Text>
        <Text style={styles.info}>Program: Diploma in Computer Programming (Humber)</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>My Course Goals</Text>
          <Text style={styles.goal}>• Understand React Native fundamentals</Text>
          <Text style={styles.goal}>• Build cross-platform apps</Text>
          <Text style={styles.goal}>• Practice clean, commented code</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb' },
  header: { backgroundColor: '#2d7ef7', padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 14, color: '#eaf1ff', marginTop: 4 },
  content: { flex: 1, padding: 20 },
  greeting: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 10, color: '#1f2a44' },
  info: { fontSize: 15, textAlign: 'center', marginBottom: 6, color: '#5a6b85' },
  card: {
    marginTop: 24, padding: 16, backgroundColor: '#fff', borderRadius: 10,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }
  },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#1f2a44' },
  goal: { fontSize: 15, marginBottom: 6, lineHeight: 22, color: '#34495e' },
});
