import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import Icon from '@expo/vector-icons/Ionicons';

import TechnicianDashboard from '../screens/technician/TechnicianDashboard';
import RentedAssetsScreen from '../screens/technician/RentedAssetsScreen';
import SupportTicketsScreen from '../screens/technician/SupportTicketsScreen';
import AssetDetailScreen from '../screens/technician/AssetDetailScreen';
import CreateSupportTicketScreen from '../screens/technician/CreateSupportTicketScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TechnicianTabs = () => {
  const { logout } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Equipos') iconName = focused ? 'cube' : 'cube-outline';
          else if (route.name === 'Tickets') iconName = focused ? 'receipt' : 'receipt-outline';
          
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: 'gray',
        headerRight: () => (
          <Icon 
            name="log-out-outline" 
            size={24} 
            color="#4CAF50" 
            style={{ marginRight: 16 }}
            onPress={logout}
          />
        ),
      })}
    >
      <Tab.Screen name="Dashboard" component={TechnicianDashboard} options={{ title: 'Panel' }} />
      <Tab.Screen name="Equipos" component={RentedAssetsStack} options={{ headerShown: false }} />
      <Tab.Screen name="Tickets" component={SupportTicketsScreen} options={{ title: 'Tickets' }} />
    </Tab.Navigator>
  );
};

const RentedAssetsStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="RentedAssetsList" component={RentedAssetsScreen} options={{ title: 'Equipos Rentados' }} />
      <Stack.Screen name="AssetDetail" component={AssetDetailScreen} options={{ title: 'Detalle' }} />
      <Stack.Screen name="CreateTicket" component={CreateSupportTicketScreen} options={{ title: 'Crear Ticket' }} />
    </Stack.Navigator>
  );
};

const TechnicianNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TechnicianTabs" component={TechnicianTabs} />
    </Stack.Navigator>
  );
};

export default TechnicianNavigator;
