import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const AdminDashboard = ({ navigation }) => {
  const { user } = useAuth();
  const { data } = useData();
  const { kpis } = data;

  const kpiCards = [
    {
      title: 'Total Activos',
      value: kpis.totalAssets,
      icon: 'cube',
      color: '#2196F3',
      subtitle: `${kpis.availableAssets} disponibles`,
    },
    {
      title: 'Activos Rentados',
      value: kpis.rentedAssets,
      icon: 'rocket',
      color: '#4CAF50',
      subtitle: `${kpis.activeRentals} activas`,
    },
    {
      title: 'En Mantenimiento',
      value: kpis.maintenanceAssets,
      icon: 'construct',
      color: '#FF9800',
      subtitle: 'En taller',
    },
    {
      title: 'Ingresos Totales',
      value: `$${kpis.totalRevenue.toLocaleString()}`,
      icon: 'cash',
      color: '#9C27B0',
      subtitle: 'Este mes',
    },
  ];

  const statsData = [
    { label: 'Tickets Abiertos', value: kpis.pendingTickets, color: '#f44336' },
    { label: 'Contratos Activos', value: data.maintenanceContracts.length, color: '#2196F3' },
    { label: 'Servicios Montaje', value: data.assemblyServices.length, color: '#4CAF50' },
    { label: 'Órdenes Pendientes', value: data.purchaseOrders.filter(po => po.status === 'pending').length, color: '#FF9800' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <Text style={styles.roleBadge}>Administrador</Text>
      </View>

      <View style={styles.kpiGrid}>
        {kpiCards.map((card, index) => (
          <View key={index} style={[styles.kpiCard, { width: (width - 60) / 2 }]}>
            <View style={[styles.kpiIcon, { backgroundColor: card.color + '20' }]}>
              <Icon name={card.icon} size={24} color={card.color} />
            </View>
            <Text style={styles.kpiValue}>{card.value}</Text>
            <Text style={styles.kpiTitle}>{card.title}</Text>
            <Text style={styles.kpiSubtitle}>{card.subtitle}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Estadísticas Rápidas</Text>
      <View style={styles.statsContainer}>
        {statsData.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
      <View style={styles.actionsGrid}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Activos')}
        >
          <Icon name="cube" size={32} color="#2196F3" />
          <Text style={styles.actionText}>Ver Activos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Mantenimiento')}
        >
          <Icon name="construct" size={32} color="#4CAF50" />
          <Text style={styles.actionText}>Mantenimiento</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Montaje')}
        >
          <Icon name="build" size={32} color="#FF9800" />
          <Text style={styles.actionText}>Montaje</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Órdenes')}
        >
          <Icon name="document-text" size={32} color="#9C27B0" />
          <Text style={styles.actionText}>Órdenes</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Tickets Recientes</Text>
      <View style={styles.ticketsContainer}>
        {data.tickets.maintenance.slice(0, 2).map((ticket, index) => (
          <View key={index} style={styles.ticketCard}>
            <View style={styles.ticketHeader}>
              <Icon name="ticket" size={20} color="#2196F3" />
              <Text style={styles.ticketId}>#{ticket.id}</Text>
            </View>
            <Text style={styles.ticketTitle}>{ticket.equipment}</Text>
            <Text style={styles.ticketDescription}>{ticket.description}</Text>
            <View style={styles.ticketFooter}>
              <Text style={[styles.ticketStatus, { color: ticket.status === 'open' ? '#4CAF50' : '#FF9800' }]}>
                {ticket.status === 'open' ? 'Abierto' : 'En proceso'}
              </Text>
              <Text style={styles.ticketDate}>{ticket.createdDate}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    color: '#666',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  roleBadge: {
    backgroundColor: '#2196F3',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '600',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  kpiCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  kpiIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  kpiTitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  kpiSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: (width - 60) / 2,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: (width - 60) / 2,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
  },
  ticketsContainer: {
    marginBottom: 24,
  },
  ticketCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ticketId: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
  ticketTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ticketDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  ticketStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  ticketDate: {
    fontSize: 12,
    color: '#999',
  },
});

export default AdminDashboard;
