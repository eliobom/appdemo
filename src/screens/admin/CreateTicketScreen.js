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

const CreateTicketScreen = ({ route, navigation }) => {
  const { asset, type } = route.params || {};
  const { createMaintenanceTicket, createAssemblyTicket, data } = useData();
  
  const [formData, setFormData] = useState({
    equipment: asset?.name || '',
    type: '',
    priority: 'media',
    description: '',
    assignedTo: '',
    client: '',
    team: '',
  });

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!formData.equipment || !formData.description) {
      Alert.alert('Error', 'Por favor complete todos los campos requeridos');
      return;
    }

    setLoading(true);

    try {
      if (type === 'assembly') {
        createAssemblyTicket({
          ...formData,
          status: 'pending',
          createdDate: new Date().toISOString().split('T')[0],
        });
      } else {
        createMaintenanceTicket({
          ...formData,
          status: 'open',
          createdDate: new Date().toISOString().split('T')[0],
        });
      }

      Alert.alert(
        'Éxito',
        'Ticket creado correctamente',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo crear el ticket');
    } finally {
      setLoading(false);
    }
  };

  const isAssembly = type === 'assembly';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Icon name={isAssembly ? 'build' : 'construct'} size={48} color="#2196F3" />
        <Text style={styles.title}>
          {isAssembly ? 'Crear Ticket de Montaje' : 'Crear Ticket de Mantenimiento'}
        </Text>
        {asset && <Text style={styles.assetName}>{asset.name}</Text>}
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            {isAssembly ? 'Proyecto/Servicio' : 'Equipo'} <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            value={formData.equipment}
            onChangeText={(text) => setFormData({ ...formData, equipment: text })}
            placeholder={isAssembly ? 'Nombre del proyecto' : 'Nombre del equipo'}
          />
        </View>

        {isAssembly ? (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Cliente</Text>
            <TextInput
              style={styles.input}
              value={formData.client}
              onChangeText={(text) => setFormData({ ...formData, client: text })}
              placeholder="Nombre del cliente"
            />
          </View>
        ) : (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Tipo de Mantenimiento</Text>
            <TextInput
              style={styles.input}
              value={formData.type}
              onChangeText={(text) => setFormData({ ...formData, type: text })}
              placeholder="Preventivo, Correctivo, etc."
            />
          </View>
        )}

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Prioridad</Text>
          <View style={styles.priorityContainer}>
            {['baja', 'media', 'alta'].map((priority) => (
              <TouchableOpacity
                key={priority}
                style={[
                  styles.priorityButton,
                  formData.priority === priority && styles.priorityButtonActive,
                ]}
                onPress={() => setFormData({ ...formData, priority })}
              >
                <Text
                  style={[
                    styles.priorityButtonText,
                    formData.priority === priority && styles.priorityButtonTextActive,
                  ]}
                >
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>
            Descripción <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(text) => setFormData({ ...formData, description: text })}
            placeholder="Describa el problema o trabajo a realizar"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {isAssembly ? (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Equipo Encargado</Text>
            <TextInput
              style={styles.input}
              value={formData.team}
              onChangeText={(text) => setFormData({ ...formData, team: text })}
              placeholder="Equipo de montaje asignado"
            />
          </View>
        ) : (
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Asignar Técnico</Text>
            <TextInput
              style={styles.input}
              value={formData.assignedTo}
              onChangeText={(text) => setFormData({ ...formData, assignedTo: text })}
              placeholder="Nombre del técnico responsable"
            />
          </View>
        )}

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
    color: '#2196F3',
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
  priorityContainer: {
    flexDirection: 'row',
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  priorityButtonActive: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  priorityButtonText: {
    fontSize: 14,
    color: '#666',
  },
  priorityButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#2196F3',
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

export default CreateTicketScreen;
