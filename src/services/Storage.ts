import AsyncStorage from '@react-native-async-storage/async-storage';
import { TVDevice, AppSettings } from '../types';

const STORAGE_KEYS = {
  DEVICES: '@tv_remote_devices',
  SETTINGS: '@tv_remote_settings',
  LAST_CONNECTED: '@tv_remote_last_connected',
};

class Storage {
  async saveDevices(devices: TVDevice[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(devices));
    } catch (error) {
      console.error('Error saving devices:', error);
    }
  }

  async getDevices(): Promise<TVDevice[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.DEVICES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting devices:', error);
      return [];
    }
  }

  async addDevice(device: TVDevice): Promise<void> {
    const devices = await this.getDevices();
    const existingIndex = devices.findIndex(d => d.id === device.id);
    
    if (existingIndex >= 0) {
      devices[existingIndex] = device;
    } else {
      devices.push(device);
    }
    
    await this.saveDevices(devices);
  }

  async removeDevice(deviceId: string): Promise<void> {
    const devices = await this.getDevices();
    const filtered = devices.filter(d => d.id !== deviceId);
    await this.saveDevices(filtered);
  }

  async saveSettings(settings: AppSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }

  async getSettings(): Promise<AppSettings> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error getting settings:', error);
    }
    
    // Default settings
    return {
      hapticFeedback: true,
      soundEffects: true,
      autoConnect: true,
      darkMode: true,
    };
  }

  async setLastConnected(deviceId: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_CONNECTED, deviceId);
    } catch (error) {
      console.error('Error saving last connected:', error);
    }
  }

  async getLastConnected(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.LAST_CONNECTED);
    } catch (error) {
      console.error('Error getting last connected:', error);
      return null;
    }
  }

  async clearAll(): Promise<void> {
    try {
      const keys = Object.values(STORAGE_KEYS);
      for (const key of keys) {
        await AsyncStorage.removeItem(key);
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}

export const storage = new Storage();
