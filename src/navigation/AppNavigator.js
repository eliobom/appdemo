import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import AdminNavigator from './AdminNavigator';
import TechnicianNavigator from './TechnicianNavigator';
import UserNavigator from './UserNavigator';

const AppNavigator = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      {!user ? (
        <AuthStack />
      ) : user.role === 'admin' ? (
        <AdminNavigator />
      ) : user.role === 'technician' ? (
        <TechnicianNavigator />
      ) : (
        <UserNavigator />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
