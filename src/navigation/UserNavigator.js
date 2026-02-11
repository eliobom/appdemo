import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import Icon from '@expo/vector-icons/Ionicons';

import UserHomeScreen from '../screens/user/UserHomeScreen';
import CompanyInfoScreen from '../screens/user/CompanyInfoScreen';
import SuccessStoriesScreen from '../screens/user/SuccessStoriesScreen';
import PortfolioScreen from '../screens/user/PortfolioScreen';
import EquipmentCatalogScreen from '../screens/user/EquipmentCatalogScreen';
import EquipmentDetailScreen from '../screens/user/EquipmentDetailScreen';
import ReservationsScreen from '../screens/user/ReservationsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const UserTabs = () => {
  const { logout } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Inicio') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Catálogo') iconName = focused ? 'list' : 'list-outline';
          else if (route.name === 'Proyectos') iconName = focused ? 'briefcase' : 'briefcase-outline';
          else if (route.name === 'Nosotros') iconName = focused ? 'people' : 'people-outline';
          else if (route.name === 'Reservaciones') iconName = focused ? 'calendar' : 'calendar-outline';
          
          return (
            <View style={[styles.tabIconContainer, focused && styles.tabIconActive]}>
              <Icon name={iconName} size={size} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: '#FF9800',
        tabBarInactiveTintColor: '#9e9e9e',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerRight: () => (
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={logout}
          >
            <LinearGradient
              colors={['#FF9800', '#FFB74D']}
              style={styles.logoutGradient}
            >
              <Icon name="log-out-outline" size={20} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        ),
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
      })}
    >
      <Tab.Screen 
        name="Inicio" 
        component={UserHomeScreen} 
        options={{ title: 'Inicio', headerShown: false }} 
      />
      <Tab.Screen 
        name="Catálogo" 
        component={EquipmentCatalogScreen} 
        options={{ title: 'Catálogo', headerShown: false }} 
      />
      <Tab.Screen 
        name="Proyectos" 
        component={ProjectsStack} 
        options={{ headerShown: false, tabBarLabel: 'Proyectos' }} 
      />
      <Tab.Screen 
        name="Nosotros" 
        component={CompanyInfoStack} 
        options={{ headerShown: false, tabBarLabel: 'Nosotros' }} 
      />
      <Tab.Screen 
        name="Reservaciones" 
        component={ReservationsScreen} 
        options={{ title: 'Reservaciones', headerShown: false }} 
      />
    </Tab.Navigator>
  );
};

import { TouchableOpacity } from 'react-native';

const ProjectsStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: styles.headerStyle,
      headerTitleStyle: styles.headerTitleStyle,
      headerBackTitleVisible: false,
      headerTintColor: '#1a237e',
    }}
  >
    <Stack.Screen 
      name="SuccessStories" 
      component={SuccessStoriesScreen} 
      options={{ title: 'Casos de Éxito' }} 
    />
    <Stack.Screen 
      name="Portfolio" 
      component={PortfolioScreen} 
      options={{ title: 'Portafolio' }} 
    />
  </Stack.Navigator>
);

const CompanyInfoStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: styles.headerStyle,
      headerTitleStyle: styles.headerTitleStyle,
      headerTintColor: '#1a237e',
    }}
  >
    <Stack.Screen 
      name="CompanyInfo" 
      component={CompanyInfoScreen} 
      options={{ title: 'Nosotros' }} 
    />
  </Stack.Navigator>
);

const UserNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="UserTabs" component={UserTabs} />
  </Stack.Navigator>
);

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    backgroundColor: '#fff',
    borderTopWidth: 0,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 4,
  },
  tabIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconActive: {
    backgroundColor: '#FF9800' + '20',
  },
  logoutButton: {
    marginRight: 16,
  },
  logoutGradient: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerStyle: {
    backgroundColor: '#fff',
    elevation: 2,
  },
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a237e',
  },
});

export default UserNavigator;
