import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useData } from '../../context/DataContext';
import Icon from '@expo/vector-icons/Ionicons';

const EquipmentCatalogScreen = ({ navigation }) => {
  const { data } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(data.equipment.map(eq => eq.category))];

  const filteredEquipment = useMemo(() => {
    return data.equipment.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [data.equipment, searchQuery, selectedCategory]);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Maquinaria Pesada': return '#f44336';
      case 'Equipos de Acceso': return '#4CAF50';
      case 'Energía': return '#FF9800';
      case 'Movimiento de Carga': return '#2196F3';
      default: return '#9C27B0';
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#1a237e', '#303f9f']}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.title}>Catálogo de Equipos</Text>
        <Text style={styles.subtitle}>{filteredEquipment.length} equipos disponibles</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color="#999" style={{ marginRight: 12 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar equipo..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Icon name="close-circle" size={20} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const categoryColor = category === 'all' ? '#1a237e' : getCategoryColor(category);
          
          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                isSelected && { backgroundColor: categoryColor, borderColor: categoryColor },
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  isSelected && { color: '#fff', fontWeight: '600' },
                ]}
              >
                {category === 'all' ? 'Todos' : category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Equipment List */}
      <ScrollView
        style={styles.equipmentList}
        contentContainerStyle={styles.equipmentListContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredEquipment.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.equipmentCard}
            onPress={() => navigation.navigate('EquipmentDetail', { equipment: item })}
            activeOpacity={0.85}
          >
            <View style={[
              styles.equipmentIcon,
              { backgroundColor: getCategoryColor(item.category) + '20' }
            ]}>
              <Icon name="cube" size={28} color={getCategoryColor(item.category)} />
            </View>

            <View style={styles.equipmentInfo}>
              <Text style={styles.equipmentName}>{item.name}</Text>
              <View style={styles.badgesRow}>
                <View style={[
                  styles.categoryBadge,
                  { backgroundColor: getCategoryColor(item.category) + '20' }
                ]}>
                  <Text style={[styles.categoryText, { color: getCategoryColor(item.category) }]}>
                    {item.category}
                  </Text>
                </View>
                <View style={styles.availabilityBadge}>
                  <Icon
                    name={item.available ? "checkmark-circle" : "close-circle"}
                    size={12}
                    color={item.available ? "#4CAF50" : "#f44336"}
                  />
                  <Text style={[
                    styles.availabilityText,
                    { color: item.available ? "#4CAF50" : "#f44336" }
                  ]}>
                    {item.available ? 'Disponible' : 'No'}
                  </Text>
                </View>
              </View>
              <Text style={styles.equipmentDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>

            <View style={styles.equipmentPricing}>
              <Text style={styles.priceLabel}>Desde</Text>
              <Text style={styles.priceValue}>${item.dailyRate}</Text>
              <Text style={styles.pricePeriod}>/día</Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredEquipment.length === 0 && (
          <View style={styles.emptyState}>
            <Icon name="cube" size={48} color="#ddd" />
            <Text style={styles.emptyText}>No se encontraron equipos</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  categoriesContainer: {
    marginTop: 16,
  },
  categoriesContent: {
    paddingHorizontal: 20,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#fff',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#666',
  },
  equipmentList: {
    flex: 1,
    marginTop: 16,
  },
  equipmentListContent: {
    padding: 20,
    paddingTop: 0,
  },
  equipmentCard: {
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
  equipmentIcon: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  equipmentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  equipmentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 6,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
  },
  availabilityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availabilityText: {
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 4,
  },
  equipmentDescription: {
    fontSize: 12,
    color: '#888',
    lineHeight: 18,
  },
  equipmentPricing: {
    alignItems: 'flex-end',
    minWidth: 60,
  },
  priceLabel: {
    fontSize: 10,
    color: '#888',
    textTransform: 'uppercase',
  },
  priceValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  pricePeriod: {
    fontSize: 12,
    color: '#888',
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

export default EquipmentCatalogScreen;
