import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const TechnicianDashboard = ({ navigation }) => {
  const { user } = useAuth();
  const { data } = useData();
  const rentedAssets = data.rentedAssets.filter(a => a.status === 'active');
  const supportTickets = data.tickets.support;

  const stats = [
    {
      title: 'Equipos Asignados',
      value: rentedAssets.length,
      icon: 'cube',
      color: '#4CAF50',
    },
    {
      title: 'Tickets Activos',
      value: supportTickets.filter(t => t.status !== 'resolved').length,
      icon: 'receipt',
      color: '#FF9800',
    },
    {
      title: 'En Progreso',
      value: supportTickets.filter(t => t.status === 'in_progress').length,
      icon: 'time',
      color: '#2196F3',
    },
    {
      title: 'Resueltos',
      value: supportTickets.filter(t => t.status === 'resolved').length,
      icon: 'checkmark-circle',
      color: '#9C27B0',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <Text style={styles.roleBadge}>Técnico</Text>
      </View>

      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View key={index} style={[styles.statCard, { width: (width - 60) / 2 }]}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
              <Icon name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statTitle}>{stat.title}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Equipos Asignados Recientemente</Text>
      {rentedAssets.slice(0, 3).map((asset, index) => (
        <TouchableOpacity
          key={asset.id}
          style={styles.assetCard}
          onPress={() => navigation.navigate('Equipos', { screen: 'AssetDetail', params: { asset } })}
        >
          <View style={styles.assetIcon}>
            <Icon name="cube" size={28} color="#4CAF50" />
          </View>
          <View style={styles.assetInfo}>
            <Text style={styles.assetName}>{asset.equipmentName}</Text>
            <Text style={styles.assetClient}>{asset.client}</Text>
            <Text style={styles.assetDates}>
              {asset.rentalStart} - {asset.rentalEnd}
            </Text>
          </View>
          <View style={styles.assetStatus}>
            <Text style={styles.statusText}>Activo</Text>
          </View>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Tickets Recientes</Text>
      {supportTickets.slice(0, 3).map((ticket, index) => (
        <TouchableOpacity
          key={ticket.id}
          style={styles.ticketCard}
          onPress={() => navigation.navigate('Tickets')}
        >
          <View style={styles.ticketHeader}>
            <Icon name="receipt" size={20} color="#FF9800" />
            <Text style={styles.ticketId}>#{ticket.id}</Text>
          </View>
          <Text style={styles.ticketEquipment}>{ticket.equipment}</Text>
          <Text style={styles.ticketIssue}>{ticket.issue}</Text>
          <View style={styles.ticketFooter}>
            <Text style={styles.ticketReportedBy}>Reportado por: {ticket.reportedBy}</Text>
            <Text style={[styles.ticketStatus, { color: ticket.status === 'in_progress' ? '#4CAF50' : '#FF9800' }]}>
              {ticket.status === 'in_progress' ? 'En progreso' : 'Abierto'}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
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
    backgroundColor: '#4CAF50',
    color: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  assetCard: {
    flexDirection: 'row',
    alignItems: 'center',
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
  assetIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  assetInfo: {
    flex: 1,
    marginLeft: 16,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  assetClient: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  assetDates: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  assetStatus: {
    backgroundColor: '#e8f5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  ticketCard: {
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
  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ticketId: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
  },
  ticketEquipment: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ticketIssue: {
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
  ticketReportedBy: {
    fontSize: 12,
    color: '#999',
  },
  ticketStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
});

export default TechnicianDashboard;
