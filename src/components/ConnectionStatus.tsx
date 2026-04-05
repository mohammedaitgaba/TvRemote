import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { TVDevice } from '../types';

interface ConnectionStatusProps {
  device: TVDevice | null;
  onPress: () => void;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ device, onPress }) => {
  const getStatusColor = () => {
    if (!device) return '#888888';
    return device.isConnected ? '#4CAF50' : '#FF9800';
  };

  const getStatusText = () => {
    if (!device) return 'Not Connected';
    return device.isConnected ? 'Connected' : 'Connecting...';
  };

  const getTVIcon = () => {
    if (!device) return 'television-off';
    switch (device.type) {
      case 'samsung':
        return 'television';
      case 'lg':
        return 'television-classic';
      case 'roku':
        return 'set-top-box';
      case 'android_tv':
        return 'android';
      default:
        return 'television';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={[styles.iconContainer, { backgroundColor: getStatusColor() + '20' }]}>
        <Icon name={getTVIcon()} size={28} color={getStatusColor()} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.deviceName}>{device?.name || 'Select TV'}</Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {getStatusText()}
          </Text>
        </View>
      </View>
      <Icon name="chevron-right" size={24} color="#888888" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  deviceName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

export default ConnectionStatus;
