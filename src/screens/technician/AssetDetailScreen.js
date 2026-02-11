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

const AssetDetailScreen = ({ route, navigation }) => {
  const { asset } = route.params;
  const { data, updateRentedAssetStatus } = useData();
  const [newStatus, setNewStatus] = useState(asset.status);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'completed': return '#2196F3';
      case 'maintenance': return '#FF9800';
      default: return '#999';
    }
  };

  const handleUpdateStatus = () => {
    updateRentedAssetStatus(asset.id, newStatus, {
      date: new Date().toISOString().split('T')[0],
      type: 'status_update',
      description: `Estado actualizado a ${newStatus}`,
      technician: asset.assignedTechnician,
      cost: 0,
    });
    Alert.alert('Éxito', 'Estado actualizado correctamente');
  };

  const assetLogs = data.maintenanceLogs.filter(
    log => log.equipmentId === asset.equipmentId
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.assetIcon}>
          <Icon name="cube" size={48} color="#4CAF50" />
        </View>
        <Text style={styles.assetName}>{asset.equipmentName}</Text>
        <Text style={styles.assetClient}>{asset.client}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(asset.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(asset.status) }]}>
            {asset.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información del Alquiler</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fecha Inicio</Text>
          <Text style={styles.infoValue}>{asset.rentalStart}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fecha Fin</Text>
          <Text style={styles.infoValue}>{asset.rentalEnd}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Técnico Asignado</Text>
          <Text style={styles.infoValue}>{asset.assignedTechnician}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tarifa Diaria</Text>
          <Text style={styles.infoValue}>${asset.dailyRate}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Valor Total</Text>
          <Text style={[styles.infoValue, styles.highlight]}>${asset.totalValue.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actualizar Estado</Text>
        <View style={styles.statusContainer}>
          {['active', 'maintenance', 'completed'].map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.statusButton,
                newStatus === status && styles.statusButtonActive,
              ]}
              onPress={() => setNewStatus(status)}
            >
              <Text
                style={[
                  styles.statusButtonText,
                  newStatus === status && styles.statusButtonTextActive,
                ]}
              >
                {status === 'active' ? 'Activo' : status === 'maintenance' ? 'Mantenimiento' : 'Completado'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.updateButton} onPress={handleUpdateStatus}>
          <Text style={styles.updateButtonText}>Actualizar Estado</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.ticketButton}
        onPress={() => navigation.navigate('CreateTicket', { asset })}
      >
        <Icon name="construct" size={24} color="#fff" />
        <Text style={styles.ticketButtonText}>Crear Ticket de Soporte</Text>
      </TouchableOpacity>

      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>Historial de Mantenimiento</Text>
        {assetLogs.length > 0 ? (
          assetLogs.map((log, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyType}>{log.type}</Text>
                <Text style={styles.historyDate}>{log.date}</Text>
              </View>
              <Text style={styles.historyDescription}>{log.description}</Text>
              <Text style={styles.historyTechnician}>Técnico: {log.technician}</Text>
              <Text style={styles.historyCost}>Costo: ${log.cost}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noHistory}>No hay historial de mantenimiento</Text>
        )}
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
    alignItems: 'center',
    marginBottom: 24,
  },
  assetIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  assetName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  assetClient: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  highlight: {
    color: '#4CAF50',
    fontSize: 16,
  },
  statusContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  statusButtonActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  statusButtonText: {
    fontSize: 12,
    color: '#666',
  },
  statusButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  updateButton: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  ticketButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF9800',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 16,
  },
  ticketButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  historySection: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  historyCard: {
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  historyType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4CAF50',
    textTransform: 'capitalize',
  },
  historyDate: {
    fontSize: 12,
    color: '#999',
  },
  historyDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  historyTechnician: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  historyCost: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
  },
  noHistory: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 16,
  },
});

export default AssetDetailScreen;
