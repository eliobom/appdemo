import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const AssetDetailScreen = ({ route, navigation }) => {
  const { asset } = route.params;
  const { updateAsset } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [location, setLocation] = useState(asset.location);
  const [responsiblePerson, setResponsiblePerson] = useState(asset.responsiblePerson);

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return '#4CAF50';
      case 'rented': return '#2196F3';
      case 'maintenance': return '#FF9800';
      default: return '#999';
    }
  };

  const handleSave = () => {
    updateAsset(asset.id, { location, responsiblePerson });
    Alert.alert('Éxito', 'Información actualizada correctamente');
    setIsEditing(false);
  };

  const handleCreateTicket = () => {
    navigation.navigate('CreateTicket', { asset });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.assetIcon}>
          <Icon name="cube" size={48} color="#2196F3" />
        </View>
        <Text style={styles.assetName}>{asset.name}</Text>
        <Text style={styles.assetSerial}>{asset.serialNumber}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(asset.status) + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor(asset.status) }]}>
            {asset.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Información General</Text>
          <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
            <Icon name={isEditing ? 'close' : 'create'} size={20} color="#2196F3" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Fecha de Compra</Text>
          <Text style={styles.infoValue}>{asset.purchaseDate}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Valor Actual</Text>
          <Text style={[styles.infoValue, styles.highlight]}>${asset.value.toLocaleString()}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Condición</Text>
          <Text style={styles.infoValue}>{asset.condition}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ubicación y Responsable</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Ubicación</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={location}
              onChangeText={setLocation}
            />
          ) : (
            <Text style={styles.infoValue}>{location}</Text>
          )}
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Responsable</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={responsiblePerson}
              onChangeText={setResponsiblePerson}
            />
          ) : (
            <Text style={styles.infoValue}>{responsiblePerson}</Text>
          )}
        </View>

        {isEditing && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Guardar Cambios</Text>
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.ticketButton} onPress={handleCreateTicket}>
        <Icon name="add-circle" size={24} color="#fff" />
        <Text style={styles.ticketButtonText}>Crear Ticket de Mantenimiento</Text>
      </TouchableOpacity>

      <View style={styles.historySection}>
        <Text style={styles.sectionTitle}>Historial de Mantenimiento</Text>
        {data.maintenanceLogs
          .filter(log => log.equipmentId === asset.id)
          .map((log, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyType}>{log.type}</Text>
                <Text style={styles.historyDate}>{log.date}</Text>
              </View>
              <Text style={styles.historyDescription}>{log.description}</Text>
              <Text style={styles.historyTechnician}>Técnico: {log.technician}</Text>
              <Text style={styles.historyCost}>Costo: ${log.cost}</Text>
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
    alignItems: 'center',
    marginBottom: 24,
  },
  assetIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  assetName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  assetSerial: {
    fontSize: 14,
    color: '#999',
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#2196F3',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  ticketButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2196F3',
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
    color: '#2196F3',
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
    color: '#4CAF50',
  },
});

export default AssetDetailScreen;
