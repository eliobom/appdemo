import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const RentedAssetsScreen = ({ navigation }) => {
  const { data } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  const rentedAssets = data.rentedAssets.filter(asset =>
    asset.equipmentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    asset.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#4CAF50';
      case 'completed': return '#2196F3';
      case 'maintenance': return '#FF9800';
      default: return '#999';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Equipos Rentados</Text>
        <Text style={styles.subtitle}>{rentedAssets.length} equipos asignados</Text>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar equipo o cliente..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {rentedAssets.map((asset, index) => (
        <TouchableOpacity
          key={asset.id}
          style={styles.assetCard}
          onPress={() => navigation.navigate('AssetDetail', { asset })}
        >
          <View style={styles.assetHeader}>
            <View style={styles.assetIcon}>
              <Icon name="cube" size={28} color="#4CAF50" />
            </View>
            <View style={styles.assetInfo}>
              <Text style={styles.assetName}>{asset.equipmentName}</Text>
              <Text style={styles.assetClient}>{asset.client}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(asset.status) + '20' }]}>
              <Text style={[styles.statusText, { color: getStatusColor(asset.status) }]}>
                {asset.status === 'active' ? 'Activo' : asset.status}
              </Text>
            </View>
          </View>

          <View style={styles.assetDetails}>
            <View style={styles.detailRow}>
              <Icon name="calendar" size={16} color="#999" />
              <Text style={styles.detailText}>
                {asset.rentalStart} - {asset.rentalEnd}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Icon name="person" size={16} color="#999" />
              <Text style={styles.detailText}>Técnico: {asset.assignedTechnician}</Text>
            </View>
          </View>

          <View style={styles.assetFooter}>
            <View style={styles.rateInfo}>
              <Text style={styles.rateLabel}>Tarifa Diaria</Text>
              <Text style={styles.rateValue}>${asset.dailyRate}</Text>
            </View>
            <View style={styles.totalInfo}>
              <Text style={styles.totalLabel}>Valor Total</Text>
              <Text style={styles.totalValue}>${asset.totalValue.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.assetActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('CreateTicket', { asset })}
            >
              <Icon name="construct" size={18} color="#FF9800" />
              <Text style={styles.actionButtonText}>Ticket Soporte</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="refresh-circle" size={18} color="#2196F3" />
              <Text style={styles.actionButtonText}>Actualizar Estado</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}

      {rentedAssets.length === 0 && (
        <View style={styles.emptyState}>
          <Icon name="cube" size={48} color="#ddd" />
          <Text style={styles.emptyText}>No hay equipos rentados</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
  },
  assetCard: {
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
  assetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
    marginLeft: 12,
  },
  assetName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  assetClient: {
    fontSize: 14,
    color: '#666',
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
  assetDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  assetFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginBottom: 12,
  },
  rateInfo: {
    flex: 1,
  },
  rateLabel: {
    fontSize: 12,
    color: '#999',
  },
  rateValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
  },
  totalInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  totalLabel: {
    fontSize: 12,
    color: '#999',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
  },
  assetActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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

export default RentedAssetsScreen;
