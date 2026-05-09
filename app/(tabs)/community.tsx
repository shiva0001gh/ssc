import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { mockData } from '../../data/mockData';
import { EventCard } from '../../components/EventCard';

export default function CommunityScreen() {
  const [filter, setFilter] = useState<'All' | 'Hackathon' | 'Sports'>('All');

  const filteredEvents = mockData.communityEvents.filter(event => 
    filter === 'All' ? true : event.type === filter
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContainer}
        >
          {['All', 'Hackathon', 'Sports'].map(type => (
            <TouchableOpacity 
              key={type}
              style={[
                styles.filterTab, 
                filter === type && styles.activeFilterTab
              ]}
              onPress={() => setFilter(type as any)}
            >
              <Text style={[
                styles.filterText,
                filter === type && styles.activeFilterText
              ]}>{type}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredEvents.map(event => (
          <View style={styles.cardWrapper} key={event.id}>
            <EventCard event={event} />
          </View>
        ))}
        {filteredEvents.length === 0 && (
          <Text style={styles.emptyText}>No events found for this category.</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  headerContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingVertical: 12,
  },
  filterScroll: {
    flexGrow: 0,
  },
  filterContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f5f7fa',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  activeFilterTab: {
    backgroundColor: '#000',
    borderColor: '#000',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  listContainer: {
    padding: 20,
    alignItems: 'center', // Center cards on web
  },
  cardWrapper: {
    width: '100%',
    maxWidth: 800,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 40,
    fontSize: 16,
  }
});
