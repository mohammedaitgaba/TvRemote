import React from 'react';
import { View, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface DirectionalPadProps {
  onUp: () => void;
  onDown: () => void;
  onLeft: () => void;
  onRight: () => void;
  onEnter: () => void;
  onBack?: () => void;
  onHome?: () => void;
  onMenu?: () => void;
  size?: number;
}

const DirectionalPad: React.FC<DirectionalPadProps> = ({
  onUp,
  onDown,
  onLeft,
  onRight,
  onEnter,
  onBack,
  onHome,
  onMenu,
  size = 220,
}) => {
  const { settings } = useApp();

  const handlePress = (callback: () => void) => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    callback();
  };

  const buttonSize = size * 0.35;
  const centerSize = size * 0.4;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* D-Pad Background */}
      <View style={[styles.dpadBackground, { width: size, height: size, borderRadius: size / 2 }]}>
        {/* Up Button */}
        <TouchableOpacity
          style={[styles.directionButton, styles.upButton, { width: buttonSize, height: buttonSize }]}
          onPress={() => handlePress(onUp)}
          activeOpacity={0.7}
        >
          <Icon name="chevron-up" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Down Button */}
        <TouchableOpacity
          style={[styles.directionButton, styles.downButton, { width: buttonSize, height: buttonSize }]}
          onPress={() => handlePress(onDown)}
          activeOpacity={0.7}
        >
          <Icon name="chevron-down" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Left Button */}
        <TouchableOpacity
          style={[styles.directionButton, styles.leftButton, { width: buttonSize, height: buttonSize }]}
          onPress={() => handlePress(onLeft)}
          activeOpacity={0.7}
        >
          <Icon name="chevron-left" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Right Button */}
        <TouchableOpacity
          style={[styles.directionButton, styles.rightButton, { width: buttonSize, height: buttonSize }]}
          onPress={() => handlePress(onRight)}
          activeOpacity={0.7}
        >
          <Icon name="chevron-right" size={28} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Center/OK Button */}
        <TouchableOpacity
          style={[styles.centerButton, { width: centerSize, height: centerSize, borderRadius: centerSize / 2 }]}
          onPress={() => handlePress(onEnter)}
          activeOpacity={0.8}
        >
          <Icon name="check" size={32} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Action Buttons Row */}
      {(onBack || onHome || onMenu) && (
        <View style={styles.actionRow}>
          {onBack && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handlePress(onBack)}
              activeOpacity={0.7}
            >
              <Icon name="arrow-left" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          {onHome && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handlePress(onHome)}
              activeOpacity={0.7}
            >
              <Icon name="home" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          {onMenu && (
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handlePress(onMenu)}
              activeOpacity={0.7}
            >
              <Icon name="menu" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dpadBackground: {
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
  },
  directionButton: {
    position: 'absolute',
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  upButton: {
    top: 8,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  downButton: {
    bottom: 8,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  leftButton: {
    left: 8,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
  rightButton: {
    right: 8,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  centerButton: {
    backgroundColor: '#4A90D9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4A90D9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  actionButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2A2A2A',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default DirectionalPad;
