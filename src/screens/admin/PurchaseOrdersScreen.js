import React from 'react';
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
import * as Sharing from 'expo-sharing';

const PurchaseOrdersScreen = () => {
  const { data } = useData();
  const purchaseOrders = data.purchaseOrders;

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#4CAF50';
      case 'pending': return '#FF9800';
      case 'rejected': return '#f44336';
      default: return '#999';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'approved': return 'Aprobado';
      case 'pending': return 'Pendiente';
      case 'rejected': return 'Rechazado';
      default: return status;
    }
  };

  const handleDownload = (order) => {
    // In a real app, this would download the actual document
    Alert.alert(
      'Descargar Documento',
      `¿Desea descargar ${order.document}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Descargar', onPress: () => Alert.alert('Éxito', 'Documento descargado correctamente') },
      ]
    );
  };

  const handleViewDetails = (order) => {
    Alert.alert(
      'Detalles de Orden',
      `
      Proveedor: ${order.supplier}
      Fecha: ${order.date}
      Estado: ${getStatusText(order.status)}
      Total: $${order.total.toLocaleString()}
      Items: ${order.items.join(', ')}
      `,
      [{ text: 'Cerrar' }]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Órdenes de Compra</Text>
        <Text style={styles.subtitle}>{purchaseOrders.length} órdenes registradas</Text>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            ${purchaseOrders.filter(po => po.status === 'approved').reduce((acc, po) => acc + po.total, 0).toLocaleString()}
          </Text>
          <Text style={styles.summaryLabel}>Total Aprobado</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            ${purchaseOrders.filter(po => po.status === 'pending').reduce((acc, po) => acc + po.total, 0).toLocaleString()}
          </Text>
          <Text style={styles.summaryLabel}>Pendiente</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Órdenes Registradas</Text>
      
      {purchaseOrders.map((order, index) => (
        <View key={order.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIcon}>
              <Icon name="document-text" size={24} color="#9C27B0" />
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{order.id}</Text>
              <Text style={styles.cardSubtitle}>{order.supplier}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
              <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                {getStatusText(order.status)}
              </Text>
            </View>
          </View>

          <View style={styles.cardDetails}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Icon name="calendar" size={16} color="#999" />
                <Text style={styles.detailText}>{order.date}</Text>
              </View>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Items:</Text>
              <Text style={styles.detailValue}>{order.items.join(', ')}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total</Text>
              <Text style={[styles.detailValue, styles.highlight]}>${order.total.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.cardActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => handleViewDetails(order)}
            >
              <Icon name="eye" size={18} color="#2196F3" />
              <Text style={styles.actionButtonText}>Ver</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => handleDownload(order)}
            >
              <Icon name="download" size={18} color="#4CAF50" />
              <Text style={styles.actionButtonText}>Descargar</Text>
            </TouchableOpacity>
            {order.status === 'pending' && (
              <TouchableOpacity style={styles.actionButton}>
                <Icon name="checkmark-circle" size={18} color="#FF9800" />
                <Text style={styles.actionButtonText}>Aprobar</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      {purchaseOrders.length === 0 && (
        <View style={styles.emptyState}>
          <Icon name="document-text" size={48} color="#ddd" />
          <Text style={styles.emptyText}>No hay órdenes de compra</Text>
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
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#9C27B0',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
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
    backgroundColor: '#f3e5f5',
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
    marginBottom: 12,
  },
  detailRow: {
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  highlight: {
    color: '#4CAF50',
    fontWeight: '600',
    fontSize: 16,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 12,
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

export default PurchaseOrdersScreen;
