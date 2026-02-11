import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import sampleData from '../data/sampleData.json';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(sampleData);
  const [loading, setLoading] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const { user } = useAuth();

  // Update data when user role changes
  useEffect(() => {
    if (user) {
      setLoading(true);
      // Simulate loading from local storage or API
      setTimeout(() => {
        setData(sampleData);
        setLoading(false);
      }, 500);
    }
  }, [user]);

  const updateAsset = (assetId, updates) => {
    setData(prev => ({
      ...prev,
      assets: prev.assets.map(asset =>
        asset.id === assetId ? { ...asset, ...updates } : asset
      )
    }));
  };

  const createMaintenanceTicket = (ticket) => {
    setData(prev => ({
      ...prev,
      tickets: {
        ...prev.tickets,
        maintenance: [...prev.tickets.maintenance, { ...ticket, id: `tm-${Date.now()}` }]
      }
    }));
  };

  const createAssemblyTicket = (ticket) => {
    setData(prev => ({
      ...prev,
      tickets: {
        ...prev.tickets,
        assembly: [...prev.tickets.assembly, { ...ticket, id: `ta-${Date.now()}` }]
      }
    }));
  };

  const createSupportTicket = (ticket) => {
    setData(prev => ({
      ...prev,
      tickets: {
        ...prev.tickets,
        support: [...prev.tickets.support, { ...ticket, id: `ts-${Date.now()}` }]
      }
    }));
  };

  const updateRentedAssetStatus = (assetId, status, log) => {
    setData(prev => ({
      ...prev,
      rentedAssets: prev.rentedAssets.map(asset =>
        asset.id === assetId ? { ...asset, status } : asset
      ),
      maintenanceLogs: [...prev.maintenanceLogs, { ...log, id: `ml-${Date.now()}` }]
    }));
  };

  const searchEquipment = (query) => {
    if (!query) return data.equipment;
    return data.equipment.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filterEquipment = (category) => {
    if (!category || category === 'all') return data.equipment;
    return data.equipment.filter(item => item.category === category);
  };

  const value = {
    data,
    loading,
    offlineMode,
    setOfflineMode,
    updateAsset,
    createMaintenanceTicket,
    createAssemblyTicket,
    createSupportTicket,
    updateRentedAssetStatus,
    searchEquipment,
    filterEquipment,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
