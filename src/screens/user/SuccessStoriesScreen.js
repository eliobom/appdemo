import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const SuccessStoriesScreen = () => {
  const { data } = useData();
  const stories = data.successStories;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={['#4CAF50', '#81C784']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Icon name="trophy" size={40} color="#fff" />
        <Text style={styles.title}>Casos de Éxito</Text>
        <Text style={styles.subtitle}>Proyectos que nos enorgullecen</Text>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <LinearGradient
            colors={['#1a237e', '#3949ab']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Clientes Satisfechos</Text>
          </LinearGradient>
        </View>
        <View style={styles.statCard}>
          <LinearGradient
            colors={['#FF9800', '#FFB74D']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Proyectos</Text>
          </LinearGradient>
        </View>
        <View style={styles.statCard}>
          <LinearGradient
            colors={['#2196F3', '#64B5F6']}
            style={styles.statGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Años</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Stories */}
      {stories.map((story) => (
        <View key={story.id} style={styles.storyCard}>
          <View style={styles.storyHeader}>
            <View style={[styles.storyIcon, { backgroundColor: '#4CAF50' }]}>
              <Icon name="checkmark-circle" size={24} color="#fff" />
            </View>
            <View style={styles.storyInfo}>
              <Text style={styles.storyTitle}>{story.title}</Text>
              <Text style={styles.storyClient}>{story.client}</Text>
            </View>
          </View>

          <Text style={styles.storyDescription}>{story.description}</Text>

          <View style={styles.storyDetails}>
            <View style={styles.detailItem}>
              <Icon name="time" size={14} color="#FF9800" />
              <Text style={styles.detailText}>Duración: {story.duration}</Text>
            </View>
          </View>

          <View style={styles.equipmentSection}>
            <Text style={styles.equipmentTitle}>Equipos Utilizados:</Text>
            <View style={styles.equipmentTags}>
              {story.equipment.map((item, idx) => (
                <View key={idx} style={styles.equipmentTag}>
                  <LinearGradient
                    colors={['#e8f5e9', '#c8e6c9']}
                    style={styles.equipmentTagGradient}
                  >
                    <Text style={styles.equipmentTagText}>{item}</Text>
                  </LinearGradient>
                </View>
              ))}
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    paddingBottom: 32,
  },
  header: {
    padding: 24,
    paddingTop: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 12,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  statCard: {
    width: '31%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    textAlign: 'center',
  },
  storyCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  storyIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  storyInfo: {
    flex: 1,
  },
  storyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  storyClient: {
    fontSize: 14,
    color: '#4CAF50',
    marginTop: 2,
    fontWeight: '500',
  },
  storyDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  storyDetails: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  equipmentSection: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  equipmentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  equipmentTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  equipmentTag: {
    marginRight: 8,
    marginBottom: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  equipmentTagGradient: {
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  equipmentTagText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
});

export default SuccessStoriesScreen;
