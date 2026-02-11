import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const MaintenanceScreen = ({ navigation }) => {
  const { data, createMaintenanceTicket } = useData();
  const [activeTab, setActiveTab] = useState('contracts');

  const contracts = data.maintenanceContracts;
  const tickets = data.tickets.maintenance;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'expired': return '#f44336';
      default: return '#999';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'alta': return '#f44336';
      case 'media': return '#FF9800';
      case 'baja': return '#4CAF50';
      default: return '#999';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestión de Mantenimiento</Text>
        <Text style={styles.subtitle}>Contratos y Tickets</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'contracts' && styles.activeTab]}
          onPress={() => setActiveTab('contracts')}
        >
          <Text style={[styles.tabText, activeTab === 'contracts' && styles.activeTabText]}>
            Contratos
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'tickets' && styles.activeTab]}
          onPress={() => setActiveTab('tickets')}
        >
          <Text style={[styles.tabText, activeTab === 'tickets' && styles.activeTabText]}>
            Tickets ({tickets.filter(t => t.status === 'open').length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'contracts' ? (
        <>
          <Text style={styles.sectionTitle}>Contratos de Mantenimiento</Text>
          {contracts.map((contract, index) => (
            <View key={contract.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}>
                  <Icon name="document-text" size={24} color="#2196F3" />
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{contract.equipment}</Text>
                  <Text style={styles.cardSubtitle}>{contract.provider}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(contract.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(contract.status) }]}>
                    {contract.status}
                  </Text>
                </View>
              </View>
              
              <View style={styles.cardDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Tipo</Text>
                  <Text style={styles.detailValue}>{contract.type}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Vigencia</Text>
                  <Text style={styles.detailValue}>{contract.startDate} - {contract.endDate}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Costo Anual</Text>
                  <Text style={[styles.detailValue, styles.highlight]}>${contract.cost.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          ))}
        </>
      ) : (
        <>
          <View style={styles.headerRow}>
            <Text style={styles.sectionTitle}>Tickets de Mantenimiento</Text>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => navigation.navigate('CreateTicket', { type: 'maintenance' })}
            >
              <Icon name="add" size={20} color="#fff" />
              <Text style={styles.addButtonText}>Nuevo Ticket</Text>
            </TouchableOpacity>
          </View>
          
          {tickets.map((ticket, index) => (
            <View key={ticket.id} style={styles.ticketCard}>
              <View style={styles.ticketHeader}>
                <Text style={styles.ticketId}>#{ticket.id}</Text>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(ticket.priority) + '20' }]}>
                  <Text style={[styles.priorityText, { color: getPriorityColor(ticket.priority) }]}>
                    {ticket.priority}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.ticketEquipment}>{ticket.equipment}</Text>
              <Text style={styles.ticketType}>{ticket.type}</Text>
              <Text style={styles.ticketDescription}>{ticket.description}</Text>
              
              <View style={styles.ticketFooter}>
                <View style={styles.ticketInfo}>
                  <Icon name="person" size={14} color="#999" />
                  <Text style={styles.ticketInfoText}>{ticket.assignedTo}</Text>
                </View>
                <Text style={styles.ticketDate}>{ticket.createdDate}</Text>
              </View>
              
              <View style={styles.ticketActions}>
                <TouchableOpacity style={styles.ticketAction}>
                  <Icon name="eye" size={18} color="#2196F3" />
                  <Text style={styles.actionText}>Ver</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.ticketAction}>
                  <Icon name="create" size={18} color="#4CAF50" />
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.ticketAction}>
                  <Icon name="checkmark-circle" size={18} color="#FF9800" />
                  <Text style={styles.actionText}>Resolver</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </>
      )}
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
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#2196F3',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  card: {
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  cardDetails: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  highlight: {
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ticketId: {
    fontSize: 12,
    color: '#999',
  },
  priorityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  ticketEquipment: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ticketType: {
    fontSize: 14,
    color: '#2196F3',
    marginTop: 4,
  },
  ticketDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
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
  ticketInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ticketInfoText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  ticketDate: {
    fontSize: 12,
    color: '#999',
  },
  ticketActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  ticketAction: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
});

export default MaintenanceScreen;
