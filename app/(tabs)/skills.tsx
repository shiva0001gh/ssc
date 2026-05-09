import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { mockData } from '../../data/mockData';
import { InternshipCard } from '../../components/InternshipCard';

export default function SkillsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Internship Board</Text>
        <Text style={styles.subtitle}>Opportunities matching your skill profile</Text>
      </View>
      
      {mockData.internships.map(internship => (
        <View style={styles.cardWrapper} key={internship.id}>
          <InternshipCard internship={internship} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    padding: 20,
    alignItems: 'center', // Center cards for large screens
  },
  header: {
    width: '100%',
    maxWidth: 800,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 800,
  }
});
