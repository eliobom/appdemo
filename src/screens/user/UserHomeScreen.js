import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const UserHomeScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const { data } = useData();

  const quickActions = [
    {
      title: 'Catálogo',
      icon: 'grid',
      color: '#FF9800',
      screen: 'Catálogo',
    },
    {
      title: 'Casos de Éxito',
      icon: 'trophy',
      color: '#4CAF50',
      screen: 'SuccessStories',
    },
    {
      title: 'Portafolio',
      icon: 'briefcase',
      color: '#2196F3',
      screen: 'Portfolio',
    },
    {
      title: 'Nosotros',
      icon: 'people',
      color: '#9C27B0',
      screen: 'CompanyInfo',
    },
  ];

  const handleWhatsApp = () => {
    const phone = data.company.contact.whatsapp;
    const message = 'Hola, estoy interesado en los servicios de ERRAR';
    Linking.openURL(`whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`);
  };

  const stats = [
    { icon: 'cube', value: data.equipment.length, label: 'Equipos', color: '#FF9800' },
    { icon: 'checkmark-circle', value: data.successStories.length, label: 'Casos', color: '#4CAF50' },
    { icon: 'briefcase', value: data.portfolio.length, label: 'Proyectos', color: '#2196F3' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={['#1a237e', '#303f9f']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Bienvenido a</Text>
          <Text style={styles.logo}>ERRAR</Text>
          <Text style={styles.tagline}>{data.company.tagline}</Text>
          <View style={styles.userBadge}>
            <Icon name="person" size={14} color="#FF9800" />
            <Text style={styles.userName}>{user?.name}</Text>
            <TouchableOpacity 
              style={styles.logoutButton}
              onPress={logout}
            >
              <Icon name="log-out-outline" size={16} color="#FF9800" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* WhatsApp Button */}
      <TouchableOpacity
        style={styles.whatsappButton}
        onPress={handleWhatsApp}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#25D366', '#4ADE80']}
          style={styles.whatsappGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Icon name="logo-whatsapp" size={22} color="#fff" />
          <Text style={styles.whatsappButtonText}>Contáctanos por WhatsApp</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accesos Rápidos</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickActionCard}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.85}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: action.color + '20' }]}>
                <Icon name={action.icon} size={28} color={action.color} />
              </View>
              <Text style={styles.quickActionTitle}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Stats */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumen</Text>
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: stat.color + '20' }]}>
                <Icon name={stat.icon} size={24} color={stat.color} />
              </View>
              <Text style={styles.statNumber}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Contact Card */}
      <LinearGradient
        colors={['#1a237e', '#303f9f']}
        style={styles.contactCardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.contactTitle}>¿Necesitas ayuda?</Text>
        <Text style={styles.contactSubtitle}>Contáctanos directamente</Text>

        <View style={styles.contactInfo}>
          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL(`tel:${data.company.contact.phone}`)}
          >
            <View style={[styles.contactIconContainer, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Icon name="call" size={18} color="#FF9800" />
            </View>
            <Text style={styles.contactText}>{data.company.contact.phone}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL(`mailto:${data.company.contact.email}`)}
          >
            <View style={[styles.contactIconContainer, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Icon name="mail" size={18} color="#FF9800" />
            </View>
            <Text style={styles.contactText}>{data.company.contact.email}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactItem}
            onPress={() => Linking.openURL(`geo:${data.company.contact.address}`)}
          >
            <View style={[styles.contactIconContainer, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Icon name="location" size={18} color="#FF9800" />
            </View>
            <Text style={styles.contactText}>{data.company.contact.address}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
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
  headerGradient: {
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerContent: {
    alignItems: 'center',
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  logo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 4,
  },
  tagline: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
    textAlign: 'center',
  },
  userBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 16,
  },
  userName: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 6,
    fontWeight: '500',
  },
  logoutButton: {
    marginLeft: 12,
    padding: 4,
  },
  whatsappButton: {
    marginHorizontal: 20,
    marginTop: -20,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  whatsappGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  whatsappButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: (width - 60) / 2,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: '31%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  statLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
    textAlign: 'center',
  },
  contactCardGradient: {
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 16,
  },
  contactInfo: {},
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  contactIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    marginLeft: 12,
    flex: 1,
  },
});

export default UserHomeScreen;
