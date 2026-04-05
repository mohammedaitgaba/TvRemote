import React from 'react';
import { View, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface VolumeControlProps {
  onVolUp: () => void;
  onVolDown: () => void;
  onMute: () => void;
  onChUp?: () => void;
  onChDown?: () => void;
  showChannel?: boolean;
}

const VolumeControl: React.FC<VolumeControlProps> = ({
  onVolUp,
  onVolDown,
  onMute,
  onChUp,
  onChDown,
  showChannel = true,
}) => {
  const { settings } = useApp();

  const handlePress = (callback: () => void) => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    callback();
  };

  return (
    <View style={styles.container}>
      {/* Volume Controls */}
      <View style={styles.controlGroup}>
        <TouchableOpacity
          style={[styles.button, styles.topButton]}
          onPress={() => handlePress(onVolUp)}
          activeOpacity={0.7}
        >
          <Icon name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.muteButton}
          onPress={() => handlePress(onMute)}
          activeOpacity={0.7}
        >
          <Icon name="volume-off" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.bottomButton]}
          onPress={() => handlePress(onVolDown)}
          activeOpacity={0.7}
        >
          <Icon name="minus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <View style={styles.labelContainer}>
          <Icon name="volume-high" size={14} color="#888888" />
        </View>
      </View>

      {/* Channel Controls */}
      {showChannel && onChUp && onChDown && (
        <View style={styles.controlGroup}>
          <TouchableOpacity
            style={[styles.button, styles.topButton]}
            onPress={() => handlePress(onChUp)}
            activeOpacity={0.7}
          >
            <Icon name="chevron-up" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.channelPlaceholder} />
          
          <TouchableOpacity
            style={[styles.button, styles.bottomButton]}
            onPress={() => handlePress(onChDown)}
            activeOpacity={0.7}
          >
            <Icon name="chevron-down" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <View style={styles.labelContainer}>
            <Icon name="television" size={14} color="#888888" />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 30,
  },
  controlGroup: {
    alignItems: 'center',
  },
  button: {
    width: 55,
    height: 55,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  topButton: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  bottomButton: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
  },
  muteButton: {
    width: 55,
    height: 55,
    backgroundColor: '#3A3A3A',
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#1A1A1A',
  },
  channelPlaceholder: {
    width: 55,
    height: 55,
    backgroundColor: '#2A2A2A',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#1A1A1A',
  },
  labelContainer: {
    marginTop: 8,
  },
});

export default VolumeControl;
