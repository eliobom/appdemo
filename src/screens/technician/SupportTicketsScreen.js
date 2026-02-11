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

const SupportTicketsScreen = ({ navigation }) => {
  const { data, createSupportTicket } = useData();
  const tickets = data.tickets.support;

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#4CAF50';
      case 'in_progress': return '#FF9800';
      case 'resolved': return '#2196F3';
      default: return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'open': return 'Abierto';
      case 'in_progress': return 'En Progreso';
      case 'resolved': return 'Resuelto';
      default: return status;
    }
  };

  const handleUpdateStatus = (ticketId, newStatus) => {
    Alert.alert(
      'Actualizar Ticket',
      `¿Desea cambiar el estado a "${getStatusText(newStatus)}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Actualizar', 
          onPress: () => Alert.alert('Éxito', 'Estado actualizado correctamente') 
        },
      ]
    );
  };

  const handleCreateTicket = () => {
    navigation.navigate('CreateTicket', { type: 'support' });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Tickets de Soporte</Text>
        <Text style={styles.subtitle}>{tickets.length} tickets registrados</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {tickets.filter(t => t.status === 'open').length}
          </Text>
          <Text style={styles.statLabel}>Abiertos</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#FF9800' }]}>
            {tickets.filter(t => t.status === 'in_progress').length}
          </Text>
          <Text style={styles.statLabel}>En Progreso</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: '#2196F3' }]}>
            {tickets.filter(t => t.status === 'resolved').length}
          </Text>
          <Text style={styles.statLabel}>Resueltos</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleCreateTicket}>
        <Icon name="add" size={24} color="#fff" />
        <Text style={styles.addButtonText}>Crear Nuevo Ticket</Text>
      </TouchableOpacity>

      {tickets.map((ticket, index) => (
        <View key={ticket.id} style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <View style={styles.ticketIcon}>
              <Icon name="ticket" size={24} color="#FF9800" />
            </View>
            <View style={styles.ticketInfo}>
              <Text style={styles.ticketId}>#{ticket.id}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(ticket.status) + '20' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(ticket.status) }]}>
                  {getStatusText(ticket.status)}
                </Text>
              </View>
            </View>
          </View>

          <Text style={styles.ticketEquipment}>{ticket.equipment}</Text>
          <Text style={styles.ticketIssue}>{ticket.issue}</Text>
          <Text style={styles.ticketDescription}>{ticket.description}</Text>

          <View style={styles.ticketDetails}>
            <View style={styles.detailRow}>
              <Icon name="person" size={14} color="#999" />
              <Text style={styles.detailText}>Reportado por: {ticket.reportedBy}</Text>
            </View>
            <View style={styles.detailRow}>
              <Icon name="calendar" size={14} color="#999" />
              <Text style={styles.detailText}>{ticket.createdDate}</Text>
            </View>
          </View>

          {ticket.resolution && (
            <View style={styles.resolutionSection}>
              <Text style={styles.resolutionLabel}>Resolución:</Text>
              <Text style={styles.resolutionText}>{ticket.resolution}</Text>
            </View>
          )}

          <View style={styles.ticketActions}>
            {ticket.status !== 'resolved' && (
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUpdateStatus(ticket.id, 'in_progress')}
              >
                <Icon name="time" size={18} color="#FF9800" />
                <Text style={styles.actionButtonText}>En Progreso</Text>
              </TouchableOpacity>
            )}
            {ticket.status !== 'resolved' && (
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleUpdateStatus(ticket.id, 'resolved')}
              >
                <Icon name="checkmark-circle" size={18} color="#4CAF50" />
                <Text style={styles.actionButtonText}>Resolver</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="create" size={18} color="#2196F3" />
              <Text style={styles.actionButtonText}>Editar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {tickets.length === 0 && (
        <View style={styles.emptyState}>
          <Icon name="ticket" size={48} color="#ddd" />
          <Text style={styles.emptyText}>No hay tickets de soporte</Text>
        </View>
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '30%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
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
    marginBottom: 12,
  },
  ticketIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#fff3e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ticketInfo: {
    flex: 1,
    marginLeft: 12,
  },
  ticketId: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  ticketEquipment: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  ticketIssue: {
    fontSize: 14,
    color: '#FF9800',
    marginTop: 4,
  },
  ticketDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  ticketDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
  },
  resolutionSection: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#e8f5e9',
    borderRadius: 8,
  },
  resolutionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 4,
  },
  resolutionText: {
    fontSize: 14,
    color: '#333',
  },
  ticketActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 12,
  },
});

export default SupportTicketsScreen;
