import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
  Modal,
  TextInput,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';
import { TVDevice, TVType } from '../types';

const DevicesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const {
    devices,
    currentDevice,
    discoveredDevices,
    isScanning,
    irBlasterAvailable,
    connectToDevice,
    disconnectDevice,
    addDevice,
    removeDevice,
    startDiscovery,
    stopDiscovery,
    refreshDevices,
    sendIRCommand,
  } = useApp();

  const [refreshing, setRefreshing] = useState(false);
  const [manualAddVisible, setManualAddVisible] = useState(false);
  const [manualDeviceName, setManualDeviceName] = useState('');
  const [manualDeviceIp, setManualDeviceIp] = useState('');
  const [manualDevicePort, setManualDevicePort] = useState('8080');
  const [manualDeviceType, setManualDeviceType] = useState<TVType>(TVType.SAMSUNG);

  useEffect(() => {
    startDiscovery();
    return () => stopDiscovery();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshDevices();
    startDiscovery();
    setRefreshing(false);
  };

  const handleConnect = async (device: TVDevice) => {
    if (currentDevice?.id === device.id) {
      // Already connected, disconnect
      disconnectDevice();
    } else {
      const success = await connectToDevice(device);
      if (success) {
        navigation.goBack();
      }
    }
  };

  const handleRemove = (device: TVDevice) => {
    Alert.alert(
      'Remove Device',
      `Are you sure you want to remove ${device.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeDevice(device.id),
        },
      ]
    );
  };

  const handleManualAdd = () => {
    // Validate inputs
    if (!manualDeviceName.trim()) {
      Alert.alert('Error', 'Please enter a device name');
      return;
    }
    if (!manualDeviceIp.trim()) {
      Alert.alert('Error', 'Please enter an IP address');
      return;
    }
    // Basic IP validation
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(manualDeviceIp.trim())) {
      Alert.alert('Error', 'Please enter a valid IP address (e.g., 192.168.1.100)');
      return;
    }
    const port = parseInt(manualDevicePort, 10);
    if (isNaN(port) || port < 1 || port > 65535) {
      Alert.alert('Error', 'Please enter a valid port number (1-65535)');
      return;
    }

    const newDevice: TVDevice = {
      id: `manual-${Date.now()}`,
      name: manualDeviceName.trim(),
      ip: manualDeviceIp.trim(),
      port: port,
      type: manualDeviceType,
      isConnected: false,
    };

    addDevice(newDevice);
    
    // Reset form
    setManualDeviceName('');
    setManualDeviceIp('');
    setManualDevicePort('8080');
    setManualDeviceType(TVType.SAMSUNG);
    setManualAddVisible(false);
    
    Alert.alert('Success', `Device "${newDevice.name}" added successfully`);
  };

  const tvTypeOptions = Object.values(TVType).filter(v => typeof v === 'string') as TVType[];

  const handleIRTest = async () => {
    if (irBlasterAvailable) {
      Alert.alert(
        'IR Blaster Test',
        'Point your phone at the TV and press a button to test',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Power', onPress: () => sendIRCommand('POWER') },
          { text: 'Vol+', onPress: () => sendIRCommand('VOL_UP') },
        ]
      );
    } else {
      Alert.alert('IR Blaster Not Available', 'Your device does not have an IR emitter');
    }
  };

  const getTVIcon = (type: TVType): string => {
    switch (type) {
      case TVType.SAMSUNG:
        return 'television';
      case TVType.LG:
        return 'television-classic';
      case TVType.ROKU:
        return 'set-top-box';
      case TVType.ANDROID_TV:
        return 'android';
      case TVType.SONY:
        return 'television';
      default:
        return 'television-box';
    }
  };

  const getTVColor = (type: TVType): string => {
    switch (type) {
      case TVType.SAMSUNG:
        return '#1428A0';
      case TVType.LG:
        return '#A50034';
      case TVType.ROKU:
        return '#6F2585';
      case TVType.ANDROID_TV:
        return '#3DDC84';
      case TVType.SONY:
        return '#000000';
      default:
        return '#666666';
    }
  };

  const renderDevice = ({ item }: { item: TVDevice }) => {
    const isConnected = currentDevice?.id === item.id;
    const isDiscovering = discoveredDevices.some(d => d.id === item.id);

    return (
      <TouchableOpacity
        style={[styles.deviceCard, isConnected && styles.connectedCard]}
        onPress={() => handleConnect(item)}
        onLongPress={() => handleRemove(item)}
        activeOpacity={0.8}
      >
        <View style={[styles.iconContainer, { backgroundColor: getTVColor(item.type) + '20' }]}>
          <Icon name={getTVIcon(item.type)} size={32} color={getTVColor(item.type)} />
        </View>
        
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{item.name}</Text>
          <Text style={styles.deviceType}>
            {item.type.replace('_', ' ').toUpperCase()} • {item.ip}
          </Text>
          {isDiscovering && (
            <View style={styles.discoveredBadge}>
              <Text style={styles.discoveredText}>Found on network</Text>
            </View>
          )}
        </View>

        <View style={styles.statusContainer}>
          {isConnected ? (
            <View style={styles.connectedBadge}>
              <Icon name="check-circle" size={20} color="#4CAF50" />
              <Text style={styles.connectedText}>Connected</Text>
            </View>
          ) : (
            <Icon name="chevron-right" size={24} color="#888888" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  const renderDiscoveredDevice = ({ item }: { item: TVDevice }) => {
    const isAlreadySaved = devices.some(d => d.id === item.id);
    if (isAlreadySaved) return null;

    return (
      <TouchableOpacity
        style={styles.discoveredCard}
        onPress={() => addDevice(item)}
        activeOpacity={0.8}
      >
        <View style={[styles.iconContainer, { backgroundColor: getTVColor(item.type) + '20' }]}>
          <Icon name={getTVIcon(item.type)} size={28} color={getTVColor(item.type)} />
        </View>
        
        <View style={styles.deviceInfo}>
          <Text style={styles.deviceName}>{item.name}</Text>
          <Text style={styles.deviceType}>{item.type.replace('_', ' ').toUpperCase()}</Text>
        </View>

        <View style={styles.addButton}>
          <Icon name="plus-circle" size={28} color="#4A90D9" />
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Devices</Text>
        <TouchableOpacity onPress={isScanning ? stopDiscovery : startDiscovery}>
          <Icon name={isScanning ? 'stop' : 'refresh'} size={28} color="#4A90D9" />
        </TouchableOpacity>
      </View>

      {/* Scanning Indicator */}
      {isScanning && (
        <View style={styles.scanningBanner}>
          <ActivityIndicator size="small" color="#4A90D9" />
          <Text style={styles.scanningText}>Scanning for TVs...</Text>
        </View>
      )}

      {/* Saved Devices */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saved Devices</Text>
        <FlatList
          data={devices}
          renderItem={renderDevice}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#4A90D9" />
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Icon name="television-off" size={48} color="#444444" />
              <Text style={styles.emptyText}>No saved devices</Text>
              <Text style={styles.emptySubtext}>Pull down to scan for TVs</Text>
            </View>
          }
        />
      </View>

      {/* Discovered Devices */}
      {discoveredDevices.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Discovered on Network</Text>
          <FlatList
            data={discoveredDevices}
            renderItem={renderDiscoveredDevice}
            keyExtractor={(item) => `discovered-${item.id}`}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.discoveredList}
          />
        </View>
      )}

      {/* IR Blaster Button (if available) */}
      {irBlasterAvailable && (
        <TouchableOpacity style={styles.irButton} onPress={handleIRTest}>
          <Icon name="remote" size={20} color="#FFFFFF" />
          <Text style={styles.irButtonText}>Test IR Blaster</Text>
        </TouchableOpacity>
      )}

      {/* Manual Add Button */}
      <TouchableOpacity style={styles.manualAddButton} onPress={() => setManualAddVisible(true)}>
        <Icon name="plus" size={20} color="#FFFFFF" />
        <Text style={styles.manualAddText}>Add Device Manually</Text>
      </TouchableOpacity>

      {/* Manual Add Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={manualAddVisible}
        onRequestClose={() => setManualAddVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Device Manually</Text>
              <TouchableOpacity onPress={() => setManualAddVisible(false)}>
                <Icon name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Device Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Living Room TV"
                  placeholderTextColor="#666666"
                  value={manualDeviceName}
                  onChangeText={setManualDeviceName}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>IP Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 192.168.1.100"
                  placeholderTextColor="#666666"
                  value={manualDeviceIp}
                  onChangeText={setManualDeviceIp}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Port</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 8080"
                  placeholderTextColor="#666666"
                  value={manualDevicePort}
                  onChangeText={setManualDevicePort}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>TV Type</Text>
                <View style={styles.typeGrid}>
                  {tvTypeOptions.map((type) => (
                    <TouchableOpacity
                      key={type}
                      style={[
                        styles.typeButton,
                        manualDeviceType === type && styles.typeButtonActive,
                      ]}
                      onPress={() => setManualDeviceType(type)}
                    >
                      <Icon
                        name={getTVIcon(type)}
                        size={20}
                        color={manualDeviceType === type ? '#FFFFFF' : '#888888'}
                      />
                      <Text
                        style={[
                          styles.typeButtonText,
                          manualDeviceType === type && styles.typeButtonTextActive,
                        ]}
                      >
                        {type.replace('_', ' ').toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity style={styles.addButton} onPress={handleManualAdd}>
                <Icon name="check" size={20} color="#FFFFFF" />
                <Text style={styles.addButtonText}>Add Device</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  scanningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1A1A',
    paddingVertical: 12,
    gap: 8,
  },
  scanningText: {
    color: '#4A90D9',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  connectedCard: {
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  discoveredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
    width: 250,
  },
  discoveredList: {
    paddingRight: 16,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deviceInfo: {
    flex: 1,
    marginLeft: 16,
  },
  deviceName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  deviceType: {
    color: '#888888',
    fontSize: 12,
    marginTop: 2,
  },
  discoveredBadge: {
    backgroundColor: '#4A90D920',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  discoveredText: {
    color: '#4A90D9',
    fontSize: 10,
    fontWeight: '500',
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF5020',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  connectedText: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
  },
  emptySubtext: {
    color: '#444444',
    fontSize: 14,
    marginTop: 8,
  },
  manualAddButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A2A2A',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  manualAddText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  irButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4A90D9',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  irButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#FFFFFF',
    fontSize: 16,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
    minWidth: '30%',
  },
  typeButtonActive: {
    backgroundColor: '#4A90D9',
  },
  typeButtonText: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '600',
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 10,
    marginBottom: 20,
    padding: 8,

  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DevicesScreen;
