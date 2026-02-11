import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '@expo/vector-icons/Ionicons';
import { useAuth } from '../../context/AuthContext';

const ReservationsScreen = () => {
  const { logout } = useAuth();
  
  // Datos de ejemplo para reservaciones
  const reservations = [
    { id: 1, equipment: 'Excavadora CAT 320', date: '15/02/2026', days: 5, status: 'Activa', total: 250000 },
    { id: 2, equipment: 'Retroexcavadora', date: '10/02/2026', days: 3, status: 'Completada', total: 150000 },
    { id: 3, equipment: 'Compactador', date: '20/02/2026', days: 7, status: 'Pendiente', total: 180000 },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1a237e', '#3949ab']} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Mis Reservaciones</Text>
            <Text style={styles.headerSubtitle}>Gestiona tus alquileres</Text>
          </View>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <LinearGradient colors={['#FF9800', '#FFB74D']} style={styles.logoutGradient}>
              <Icon name="log-out-outline" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        {reservations.map((reservation) => (
          <TouchableOpacity key={reservation.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Icon name="cube-outline" size={24} color="#1a237e" />
              <View style={styles.statusBadge}>
                <Text style={[styles.statusText, { color: reservation.status === 'Activa' ? '#4CAF50' : reservation.status === 'Pendiente' ? '#FF9800' : '#9e9e9e' }]}>
                  {reservation.status}
                </Text>
              </View>
            </View>
            <Text style={styles.equipmentName}>{reservation.equipment}</Text>
            <View style={styles.cardDetails}>
              <View style={styles.detailRow}>
                <Icon name="calendar-outline" size={16} color="#666" />
                <Text style={styles.detailText}> {reservation.date}</Text>
              </View>
              <View style={styles.detailRow}>
                <Icon name="time-outline" size={16} color="#666" />
                <Text style={styles.detailText}> {reservation.days} días</Text>
              </View>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.totalLabel}>Total:</Text>
              <Text style={styles.totalAmount}>${reservation.total.toLocaleString()}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.newReservationButton}>
          <LinearGradient colors={['#FF9800', '#FFB74D']} style={styles.newReservationGradient}>
            <Icon name="add-circle-outline" size={24} color="#fff" />
            <Text style={styles.newReservationText}>Nueva Reservación</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 24,
    paddingTop: 48,
    paddingBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
    marginTop: -20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  equipmentName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a237e',
    marginBottom: 8,
  },
  cardDetails: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalLabel: {
    fontSize: 14,
    color: '#666',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  newReservationButton: {
    marginTop: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  newReservationGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  newReservationText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  logoutButton: {
    marginLeft: 12,
  },
  logoutGradient: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ReservationsScreen;
