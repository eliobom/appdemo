import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Linking,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const CompanyInfoScreen = () => {
  const { data } = useData();
  const company = data.company;

  const handleWhatsApp = () => {
    Linking.openURL(`whatsapp://send?phone=${company.contact.whatsapp}`);
  };

  const handlePhone = () => {
    Linking.openURL(`tel:${company.contact.phone}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${company.contact.email}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={['#1a237e', '#303f9f']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.logoContainer}>
          <LinearGradient
            colors={['#FF9800', '#FFB74D']}
            style={styles.logoGradient}
          >
            <Text style={styles.logoText}>E</Text>
          </LinearGradient>
        </View>
        <Text style={styles.companyName}>ERRAR</Text>
        <Text style={styles.tagline}>{company.tagline}</Text>
        <Text style={styles.description}>{company.description}</Text>
      </LinearGradient>

      {/* Mission */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Misión</Text>
        <View style={styles.missionCard}>
          <Text style={styles.missionText}>{company.mission}</Text>
        </View>
      </View>

      {/* Vision */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Visión</Text>
        <View style={styles.visionCard}>
          <Text style={styles.visionText}>{company.vision}</Text>
        </View>
      </View>

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contáctanos</Text>
        <View style={styles.contactCard}>
          <TouchableOpacity style={styles.contactItem} onPress={handlePhone} activeOpacity={0.7}>
            <View style={[styles.contactIcon, { backgroundColor: '#e3f2fd' }]}>
              <Icon name="call" size={22} color="#2196F3" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Teléfono</Text>
              <Text style={styles.contactValue}>{company.contact.phone}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem} onPress={handleWhatsApp} activeOpacity={0.7}>
            <View style={[styles.contactIcon, { backgroundColor: '#e8f5e9' }]}>
              <Icon name="logo-whatsapp" size={22} color="#4CAF50" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>WhatsApp</Text>
              <Text style={styles.contactValue}>{company.contact.whatsapp}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem} onPress={handleEmail} activeOpacity={0.7}>
            <View style={[styles.contactIcon, { backgroundColor: '#fff3e0' }]}>
              <Icon name="mail" size={22} color="#FF9800" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Correo</Text>
              <Text style={styles.contactValue}>{company.contact.email}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.contactItem, styles.lastItem]} activeOpacity={0.7}>
            <View style={[styles.contactIcon, { backgroundColor: '#fce4ec' }]}>
              <Icon name="location" size={22} color="#e91e63" />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Dirección</Text>
              <Text style={styles.contactValue}>{company.contact.address}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Social */}
      <View style={styles.socialSection}>
        <Text style={styles.socialTitle}>Síguenos</Text>
        <View style={styles.socialIcons}>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => Linking.openURL(company.socialMedia.facebook)}
          >
            <LinearGradient
              colors={['#1877F2', '#42a5f5']}
              style={styles.socialIconGradient}
            >
              <Icon name="logo-facebook" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => Linking.openURL(company.socialMedia.instagram)}
          >
            <LinearGradient
              colors={['#E4405F', '#f583a4']}
              style={styles.socialIconGradient}
            >
              <Icon name="logo-instagram" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.socialIcon}
            onPress={() => Linking.openURL(company.socialMedia.linkedin)}
          >
            <LinearGradient
              colors={['#0A66C2', '#2d8bc9']}
              style={styles.socialIconGradient}
            >
              <Icon name="logo-linkedin" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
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
  logoContainer: {
    marginBottom: 16,
  },
  logoGradient: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  companyName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 4,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 12,
  },
  missionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  missionText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
  },
  visionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  visionText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
  },
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 14,
  },
  contactLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  socialSection: {
    marginTop: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  socialTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialIcon: {
    marginHorizontal: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  socialIconGradient: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CompanyInfoScreen;
