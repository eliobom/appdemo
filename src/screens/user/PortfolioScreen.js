import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const PortfolioScreen = () => {
  const { data } = useData();
  const portfolio = data.portfolio;

  const handleContact = () => {
    const phone = data.company.contact.whatsapp;
    Linking.openURL(`whatsapp://send?phone=${phone}`);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={['#2196F3', '#64B5F6']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Icon name="briefcase" size={40} color="#fff" />
        <Text style={styles.title}>Portafolio de Clientes</Text>
        <Text style={styles.subtitle}>Empresas que confían en nosotros</Text>
      </LinearGradient>

      {/* Portfolio Cards */}
      {portfolio.map((item) => (
        <View key={item.id} style={styles.portfolioCard}>
          <View style={styles.cardHeader}>
            <View style={styles.clientInfo}>
              <View style={styles.clientBadge}>
                <Icon name="business" size={16} color="#2196F3" />
              </View>
              <View style={styles.clientTextInfo}>
                <Text style={styles.clientName}>{item.client}</Text>
                <Text style={styles.projectName}>{item.project}</Text>
              </View>
            </View>
            <LinearGradient
              colors={['#e3f2fd', '#bbdefb']}
              style={styles.yearBadge}
            >
              <Text style={styles.yearText}>{item.year}</Text>
            </LinearGradient>
          </View>

          <View style={styles.servicesSection}>
            <Text style={styles.servicesTitle}>Servicios Prestados:</Text>
            <View style={styles.servicesList}>
              {item.services.map((service, idx) => (
                <View key={idx} style={styles.serviceTag}>
                  <LinearGradient
                    colors={['#e8f5e9', '#c8e6c9']}
                    style={styles.serviceTagGradient}
                  >
                    <Icon name="checkmark" size={12} color="#4CAF50" />
                    <Text style={styles.serviceText}>{service}</Text>
                  </LinearGradient>
                </View>
              ))}
            </View>
          </View>
        </View>
      ))}

      {/* CTA */}
      <LinearGradient
        colors={['#1a237e', '#3949ab']}
        style={styles.ctaSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.ctaTitle}>¿Quieres ser parte de nuestro portafolio?</Text>
        <Text style={styles.ctaText}>Contáctanos y descubre cómo podemos ayudarte</Text>
        <TouchableOpacity style={styles.ctaButton} onPress={handleContact} activeOpacity={0.85}>
          <LinearGradient
            colors={['#FF9800', '#FFB74D']}
            style={styles.ctaButtonGradient}
          >
            <Icon name="logo-whatsapp" size={20} color="#fff" />
            <Text style={styles.ctaButtonText}>Contáctanos</Text>
          </LinearGradient>
        </TouchableOpacity>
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
  portfolioCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  clientInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  clientBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  clientTextInfo: {
    flex: 1,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  projectName: {
    fontSize: 14,
    color: '#2196F3',
    marginTop: 2,
    fontWeight: '500',
  },
  yearBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  yearText: {
    fontSize: 12,
    color: '#2196F3',
    fontWeight: '600',
  },
  servicesSection: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
  },
  servicesTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  serviceTag: {
    marginRight: 8,
    marginBottom: 8,
    borderRadius: 20,
    overflow: 'hidden',
  },
  serviceTagGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  serviceText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
    marginLeft: 6,
  },
  ctaSection: {
    marginHorizontal: 20,
    marginTop: 24,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  ctaText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  ctaButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  ctaButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});

export default PortfolioScreen;
