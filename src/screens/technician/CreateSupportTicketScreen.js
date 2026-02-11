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

const CreateSupportTicketScreen = ({ route, navigation }) => {
  const { asset } = route.params || {};
  const { createSupportTicket } = useData();
  
  const [formData, setFormData] = useState({
    equipment: asset?.equipmentName || '',
    issue: '',
    description: '',
    reportedBy: '',
  });
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!formData.equipment || !formData.issue || !formData.reportedBy) {
      Alert.alert('Error', 'Por favor complete todos los campos requeridos');
      return;
    }

    setLoading(true);

    try {
      createSupportTicket({
        ...formData,
        status: 'open',
        createdDate: new Date().toISOString().split('T')[0],
      });

      Alert.alert(
        'Éxito',
        'Ticket de soporte creado correctamente',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo crear el ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Icon name="construct" size={48} color="#FF9800" />
        <Text style={styles.title}>Crear Ticket de Soporte Técnico</Text>
        {asset && <Text style={styles.assetName}>{asset.equipmentName}</Text>}
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Equipo <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={formData.equipment}
            onChangeText={(text) => setFormData({ ...formData, equipment: text })}
            placeholder="Nombre del equipo con problema"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Problema <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={formData.issue}
            onChangeText={(text) => setFormData({ ...formData, issue: text })}
            placeholder="Breve descripción del problema"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descripción Detallada</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            placeholder="Proporcione detalles adicionales sobre el problema"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Reportado Por <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={formData.reportedBy}
            onChangeText={(text) => setFormData({ ...formData, reportedBy: text })}
            placeholder="Nombre del técnico que reporta"
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleCreate}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'Creando...' : 'Crear Ticket'}
          </Text>
        </TouchableOpacity>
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
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    textAlign: 'center',
  },
  assetName: {
    fontSize: 14,
    color: '#FF9800',
    marginTop: 8,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#f44336',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    minHeight: 100,
  },
  submitButton: {
    backgroundColor: '#FF9800',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CreateSupportTicketScreen;
