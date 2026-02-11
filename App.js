import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppRegistry } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import { DataProvider } from './src/context/DataContext';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppNavigator />
        <StatusBar style="auto" />
      </DataProvider>
    </AuthProvider>
  );
}

AppRegistry.registerComponent('main', () => App);

export default App;
