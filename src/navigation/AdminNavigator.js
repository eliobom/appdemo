import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import Icon from '@expo/vector-icons/Ionicons';

import AdminDashboard from '../screens/admin/AdminDashboard';
import AssetsScreen from '../screens/admin/AssetsScreen';
import AssetDetailScreen from '../screens/admin/AssetDetailScreen';
import MaintenanceScreen from '../screens/admin/MaintenanceScreen';
import AssemblyScreen from '../screens/admin/AssemblyScreen';
import PurchaseOrdersScreen from '../screens/admin/PurchaseOrdersScreen';
import CreateTicketScreen from '../screens/admin/CreateTicketScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AdminTabs = () => {
  const { logout } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Activos') iconName = focused ? 'cube' : 'cube-outline';
          else if (route.name === 'Mantenimiento') iconName = focused ? 'construct' : 'construct-outline';
          else if (route.name === 'Montaje') iconName = focused ? 'build' : 'build-outline';
          else if (route.name === 'Órdenes') iconName = focused ? 'document-text' : 'document-text-outline';
          
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: 'gray',
        headerRight: () => (
          <Icon 
            name="log-out-outline" 
            size={24} 
            color="#2196F3" 
            style={{ marginRight: 16 }}
            onPress={logout}
          />
        ),
      })}
    >
      <Tab.Screen name="Dashboard" component={AdminDashboard} options={{ title: 'Panel' }} />
      <Tab.Screen name="Activos" component={AssetsStack} options={{ headerShown: false }} />
      <Tab.Screen name="Mantenimiento" component={MaintenanceScreen} options={{ title: 'Mantenimiento' }} />
      <Tab.Screen name="Montaje" component={AssemblyScreen} options={{ title: 'Montaje' }} />
      <Tab.Screen name="Órdenes" component={PurchaseOrdersScreen} options={{ title: 'Órdenes' }} />
    </Tab.Navigator>
  );
};

const AssetsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="AssetsList" component={AssetsScreen} options={{ title: 'Activos' }} />
      <Stack.Screen name="AssetDetail" component={AssetDetailScreen} options={{ title: 'Detalle' }} />
      <Stack.Screen name="CreateTicket" component={CreateTicketScreen} options={{ title: 'Crear Ticket' }} />
    </Stack.Navigator>
  );
};

const AdminNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AdminTabs" component={AdminTabs} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
