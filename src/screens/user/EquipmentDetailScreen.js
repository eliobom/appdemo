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

const EquipmentDetailScreen = ({ route }) => {
  const { equipment } = route.params;
  const { data } = useData();

  const handleContact = () => {
    const phone = data.company.contact.phone;
    Linking.openURL(`tel:${phone}`);
  };

  const handleWhatsApp = () => {
    const phone = data.company.contact.whatsapp;
    const message = `Hola, estoy interesado en el equipo ${equipment.name}`;
    Linking.openURL(`whatsapp://send?phone=${phone}&text=${encodeURIComponent(message)}`);
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Maquinaria Pesada': return '#f44336';
      case 'Equipos de Acceso': return '#4CAF50';
      case 'Energía': return '#FF9800';
      case 'Movimiento de Carga': return '#2196F3';
      default: return '#9C27B0';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <LinearGradient
        colors={[getCategoryColor(equipment.category) + '20', '#fff']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <View style={[
          styles.equipmentIcon,
          { backgroundColor: getCategoryColor(equipment.category) + '20' }
        ]}>
          <LinearGradient
            colors={[getCategoryColor(equipment.category), getCategoryColor(equipment.category)]}
            style={styles.equipmentIconGradient}
          >
            <Icon name="cube" size={48} color="#fff" />
          </LinearGradient>
        </View>

        <View style={[
          styles.categoryBadge,
          { backgroundColor: getCategoryColor(equipment.category) + '20' }
        ]}>
          <Text style={[styles.categoryText, { color: getCategoryColor(equipment.category) }]}>
            {equipment.category}
          </Text>
        </View>

        <Text style={styles.equipmentName}>{equipment.name}</Text>

        <View style={styles.availabilityBadge}>
          <Icon
            name={equipment.available ? "checkmark-circle" : "close-circle"}
            size={16}
            color={equipment.available ? "#4CAF50" : "#f44336"}
          />
          <Text style={[styles.availabilityText, { color: equipment.available ? "#4CAF50" : "#f44336" }]}>
            {equipment.available ? 'Disponible para alquiler' : 'No disponible'}
          </Text>
        </View>
      </LinearGradient>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Descripción</Text>
        <Text style={styles.description}>{equipment.description}</Text>
      </View>

      {/* Specifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Especificaciones</Text>
        <View style={styles.specificationsCard}>
          {Object.entries(equipment.specifications || {}).map(([key, value], index) => (
            <View
              key={key}
              style={[
                styles.specificationRow,
                index === Object.keys(equipment.specifications).length - 1 && styles.lastRow,
              ]}
            >
              <Text style={styles.specificationLabel}>
                {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
              </Text>
              <Text style={styles.specificationValue}>{value}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Pricing */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tarifas de Alquiler</Text>
        <View style={styles.pricingRow}>
          <View style={styles.pricingCard}>
            <LinearGradient
              colors={['#FF9800', '#FFB74D']}
              style={styles.pricingCardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.pricingPeriod}>Tarifa Diaria</Text>
              <Text style={styles.pricingValueLarge}>${equipment.dailyRate}</Text>
              <Text style={styles.pricingPer}>por día</Text>
            </LinearGradient>
          </View>
          <View style={styles.pricingCard}>
            <LinearGradient
              colors={['#4CAF50', '#81C784']}
              style={styles.pricingCardGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.pricingPeriod}>Tarifa Semanal</Text>
              <Text style={styles.pricingValueLarge}>${equipment.weeklyRate}</Text>
              <Text style={styles.pricingPer}>por semana</Text>
            </LinearGradient>
          </View>
        </View>
        <View style={styles.pricingCardFull}>
          <LinearGradient
            colors={['#1a237e', '#3949ab']}
            style={styles.pricingCardGradientFull}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.bestValueBadge}>Mejor precio</Text>
            <Text style={[styles.pricingPeriod, { color: 'rgba(255,255,255,0.8)' }]}>Tarifa Mensual</Text>
            <Text style={[styles.pricingValueLarge, { color: '#fff' }]}>${equipment.monthlyRate}</Text>
            <Text style={[styles.pricingPer, { color: 'rgba(255,255,255,0.7)' }]}>por mes</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Contact */}
      <LinearGradient
        colors={['#1a237e', '#303f9f']}
        style={styles.contactGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.contactTitle}>¿Interesado en este equipo?</Text>
        <Text style={styles.contactSubtitle}>Contáctanos para más información</Text>

        <TouchableOpacity style={styles.contactButton} onPress={handleContact} activeOpacity={0.85}>
          <LinearGradient
            colors={['#2196F3', '#64B5F6']}
            style={styles.contactButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Icon name="call" size={22} color="#fff" />
            <Text style={styles.contactButtonText}>Llamar Ahora</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsApp} activeOpacity={0.85}>
          <LinearGradient
            colors={['#25D366', '#4ADE80']}
            style={styles.whatsappButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Icon name="logo-whatsapp" size={22} color="#fff" />
            <Text style={styles.whatsappButtonText}>WhatsApp</Text>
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
  headerGradient: {
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: 'center',
  },
  equipmentIcon: {
    width: 140,
    height: 140,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  equipmentIconGradient: {
    width: 120,
    height: 120,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  equipmentName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
    textAlign: 'center',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  section: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 24,
  },
  specificationsCard: {
    backgroundColor: '#fafafa',
    borderRadius: 12,
    padding: 16,
  },
  specificationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  specificationLabel: {
    fontSize: 14,
    color: '#666',
  },
  specificationValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  pricingCard: {
    width: '48%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  pricingCardGradient: {
    padding: 16,
    alignItems: 'center',
  },
  pricingPeriod: {
    fontSize: 12,
    color: '#666',
    textTransform: 'uppercase',
  },
  pricingValueLarge: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 8,
  },
  pricingPer: {
    fontSize: 12,
    color: '#666',
  },
  pricingCardFull: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  pricingCardGradientFull: {
    padding: 20,
    alignItems: 'center',
    borderRadius: 12,
  },
  bestValueBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
  },
  contactGradient: {
    margin: 20,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  contactTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 4,
  },
  contactSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    marginBottom: 20,
  },
  contactButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 12,
  },
  contactButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  whatsappButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
  },
  whatsappButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  whatsappButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});

export default EquipmentDetailScreen;
