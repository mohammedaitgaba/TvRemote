import React from 'react';
import { View, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface MediaControlsProps {
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onRewind: () => void;
  onFastForward: () => void;
  onRecord?: () => void;
  onSkipBack?: () => void;
  onSkipForward?: () => void;
}

const MediaControls: React.FC<MediaControlsProps> = ({
  onPlay,
  onPause,
  onStop,
  onRewind,
  onFastForward,
  onRecord,
  onSkipBack,
  onSkipForward,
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
      {/* Top Row - Secondary Controls */}
      {(onSkipBack || onSkipForward || onRecord) && (
        <View style={styles.topRow}>
          {onSkipBack && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => handlePress(onSkipBack)}
              activeOpacity={0.7}
            >
              <Icon name="skip-previous" size={22} color="#AAAAAA" />
            </TouchableOpacity>
          )}
          
          {onRecord && (
            <TouchableOpacity
              style={[styles.secondaryButton, styles.recordButton]}
              onPress={() => handlePress(onRecord)}
              activeOpacity={0.7}
            >
              <Icon name="record-circle" size={22} color="#FF4444" />
            </TouchableOpacity>
          )}
          
          {onSkipForward && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => handlePress(onSkipForward)}
              activeOpacity={0.7}
            >
              <Icon name="skip-next" size={22} color="#AAAAAA" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Main Controls */}
      <View style={styles.mainRow}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => handlePress(onRewind)}
          activeOpacity={0.7}
        >
          <Icon name="rewind" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlButton, styles.playButton]}
          onPress={() => handlePress(onPlay)}
          activeOpacity={0.7}
        >
          <Icon name="play" size={32} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => handlePress(onPause)}
          activeOpacity={0.7}
        >
          <Icon name="pause" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => handlePress(onStop)}
          activeOpacity={0.7}
        >
          <Icon name="stop" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => handlePress(onFastForward)}
          activeOpacity={0.7}
        >
          <Icon name="fast-forward" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  topRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 20,
  },
  secondaryButton: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recordButton: {
    backgroundColor: '#3A2A2A',
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  controlButton: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  playButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#4A90D9',
    shadowColor: '#4A90D9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default MediaControls;
