import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TVDevice, AppSettings, TVType } from '../types';
import { storage } from '../services/Storage';
import { tvController } from '../services/TVController';
import { tvDiscovery } from '../services/TVDiscovery';
import { irBlaster } from '../services/IRBlaster';
import Toast from 'react-native-toast-message';

interface AppContextType {
  // Devices
  devices: TVDevice[];
  currentDevice: TVDevice | null;
  discoveredDevices: TVDevice[];
  isScanning: boolean;
  
  // Settings
  settings: AppSettings;
  
  // IR Blaster
  irBlasterAvailable: boolean;
  
  // Actions
  addDevice: (device: TVDevice) => Promise<void>;
  removeDevice: (deviceId: string) => Promise<void>;
  connectToDevice: (device: TVDevice) => Promise<boolean>;
  disconnectDevice: () => void;
  sendCommand: (command: string) => Promise<boolean>;
  sendIRCommand: (command: string, brand?: string) => Promise<boolean>;
  startDiscovery: () => void;
  stopDiscovery: () => void;
  updateSettings: (settings: Partial<AppSettings>) => Promise<void>;
  refreshDevices: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [devices, setDevices] = useState<TVDevice[]>([]);
  const [currentDevice, setCurrentDevice] = useState<TVDevice | null>(null);
  const [discoveredDevices, setDiscoveredDevices] = useState<TVDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    hapticFeedback: true,
    soundEffects: true,
    autoConnect: true,
    darkMode: true,
  });
  const [irBlasterAvailable, setIrBlasterAvailable] = useState(false);

  // Load initial data
  useEffect(() => {
    loadInitialData();
    checkIRBlaster();
  }, []);

  const checkIRBlaster = async () => {
    const available = await irBlaster.checkAvailability();
    setIrBlasterAvailable(available);
  };

  const loadInitialData = async () => {
    const savedDevices = await storage.getDevices();
    const savedSettings = await storage.getSettings();
    const lastConnected = await storage.getLastConnected();
    
    setDevices(savedDevices);
    setSettings(savedSettings);
    
    // Auto-connect to last device if enabled
    if (savedSettings.autoConnect && lastConnected) {
      const device = savedDevices.find(d => d.id === lastConnected);
      if (device) {
        connectToDevice(device);
      }
    }
  };

  // Listen for discovered devices
  useEffect(() => {
    const unsubscribe = tvDiscovery.addListener((devices) => {
      setDiscoveredDevices(devices);
    });
    
    return () => unsubscribe();
  }, []);

  const addDevice = useCallback(async (device: TVDevice) => {
    await storage.addDevice(device);
    setDevices(prev => {
      const exists = prev.find(d => d.id === device.id);
      if (exists) {
        return prev.map(d => d.id === device.id ? device : d);
      }
      return [...prev, device];
    });
  }, []);

  const removeDevice = useCallback(async (deviceId: string) => {
    await storage.removeDevice(deviceId);
    setDevices(prev => prev.filter(d => d.id !== deviceId));
    
    if (currentDevice?.id === deviceId) {
      disconnectDevice();
    }
  }, [currentDevice]);

  const connectToDevice = useCallback(async (device: TVDevice): Promise<boolean> => {
    try {
      Toast.show({
        type: 'info',
        text1: 'Connecting...',
        text2: `Connecting to ${device.name}`,
      });

      const connected = await tvController.connect(device);
      
      if (connected) {
        const updatedDevice = { ...device, isConnected: true, lastConnected: new Date() };
        setCurrentDevice(updatedDevice);
        await storage.addDevice(updatedDevice);
        await storage.setLastConnected(device.id);
        
        Toast.show({
          type: 'success',
          text1: 'Connected',
          text2: `Successfully connected to ${device.name}`,
        });
        
        return true;
      } else {
        Toast.show({
          type: 'error',
          text1: 'Connection Failed',
          text2: `Could not connect to ${device.name}`,
        });
        return false;
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Connection Error',
        text2: 'An error occurred while connecting',
      });
      return false;
    }
  }, []);

  const disconnectDevice = useCallback(() => {
    tvController.disconnect();
    setCurrentDevice(null);
  }, []);

  const sendCommand = useCallback(async (command: string): Promise<boolean> => {
    if (!currentDevice) {
      Toast.show({
        type: 'error',
        text1: 'Not Connected',
        text2: 'Please connect to a TV first',
      });
      return false;
    }

    const success = await tvController.sendCommand(command);
    
    if (!success) {
      Toast.show({
        type: 'error',
        text1: 'Command Failed',
        text2: 'Failed to send command to TV',
      });
    }
    
    return success;
  }, [currentDevice]);

  const sendIRCommand = useCallback(async (command: string, brand?: string): Promise<boolean> => {
    if (!irBlasterAvailable) {
      Toast.show({
        type: 'error',
        text1: 'IR Blaster Not Available',
        text2: 'Your device does not have an IR emitter',
      });
      return false;
    }

    const success = await irBlaster.sendCommand(command, brand);
    
    if (success) {
      Toast.show({
        type: 'success',
        text1: 'IR Signal Sent',
        text2: `Sent ${command} via IR`,
      });
    } else {
      Toast.show({
        type: 'error',
        text1: 'IR Failed',
        text2: 'Failed to send IR signal',
      });
    }
    
    return success;
  }, [irBlasterAvailable]);

  const startDiscovery = useCallback(() => {
    setIsScanning(true);
    setDiscoveredDevices([]);
    tvDiscovery.startDiscovery();
    
    // Stop scanning after 30 seconds
    setTimeout(() => {
      stopDiscovery();
    }, 30000);
  }, []);

  const stopDiscovery = useCallback(() => {
    setIsScanning(false);
    tvDiscovery.stopDiscovery();
  }, []);

  const updateSettings = useCallback(async (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    await storage.saveSettings(updated);
  }, [settings]);

  const refreshDevices = useCallback(async () => {
    const savedDevices = await storage.getDevices();
    setDevices(savedDevices);
  }, []);

  const value: AppContextType = {
    devices,
    currentDevice,
    discoveredDevices,
    isScanning,
    settings,
    irBlasterAvailable,
    addDevice,
    removeDevice,
    connectToDevice,
    disconnectDevice,
    sendCommand,
    sendIRCommand,
    startDiscovery,
    stopDiscovery,
    updateSettings,
    refreshDevices,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
