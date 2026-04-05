import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Vibration,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface RemoteButtonProps {
  label?: string;
  icon?: string;
  onPress: () => void;
  onLongPress?: () => void;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  shape?: 'circle' | 'square' | 'rectangle' | 'round';
  color?: string;
  backgroundColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const RemoteButton: React.FC<RemoteButtonProps> = ({
  label,
  icon,
  onPress,
  onLongPress,
  size = 'medium',
  shape = 'circle',
  color = '#FFFFFF',
  backgroundColor = '#2A2A2A',
  style,
  textStyle,
  disabled = false,
}) => {
  const { settings } = useApp();

  const handlePress = () => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    onPress();
  };

  const handleLongPress = () => {
    if (onLongPress) {
      if (settings.hapticFeedback) {
        Vibration.vibrate(50);
      }
      onLongPress();
    }
  };

  const getSize = (): { width: number; height: number } => {
    switch (size) {
      case 'small':
        return { width: 45, height: 45 };
      case 'medium':
        return { width: 60, height: 60 };
      case 'large':
        return { width: 75, height: 75 };
      case 'xlarge':
        return { width: 100, height: 60 };
      default:
        return { width: 60, height: 60 };
    }
  };

  const getBorderRadius = (): number => {
    switch (shape) {
      case 'circle':
        return getSize().width / 2;
      case 'square':
        return 8;
      case 'rectangle':
        return 12;
      case 'round':
        return 30;
      default:
        return 8;
    }
  };

  const { width, height } = getSize();
  const borderRadius = getBorderRadius();

  return (
    <TouchableOpacity
      onPress={handlePress}
      onLongPress={handleLongPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.button,
        {
          width,
          height,
          borderRadius,
          backgroundColor,
        },
        style,
      ]}
    >
      {icon ? (
        <Icon name={icon} size={size === 'small' ? 20 : size === 'large' ? 32 : 24} color={color} />
      ) : (
        <Text style={[styles.text, { color }, textStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RemoteButton;
