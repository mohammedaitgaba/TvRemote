import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface NumpadProps {
  onNumberPress: (num: string) => void;
  onBackspace?: () => void;
  onEnter?: () => void;
  visible?: boolean;
  onToggle?: () => void;
}

const Numpad: React.FC<NumpadProps> = ({
  onNumberPress,
  onBackspace,
  onEnter,
  visible = false,
  onToggle,
}) => {
  const { settings } = useApp();
  const [input, setInput] = useState('');

  const handleNumberPress = (num: string) => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    setInput(prev => prev + num);
    onNumberPress(num);
  };

  const handleBackspace = () => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    setInput(prev => prev.slice(0, -1));
    onBackspace?.();
  };

  const handleEnter = () => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(30);
    }
    setInput('');
    onEnter?.();
  };

  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'enter'];

  if (!visible) {
    return (
      <TouchableOpacity style={styles.toggleButton} onPress={onToggle} activeOpacity={0.7}>
        <Icon name="dialpad" size={24} color="#FFFFFF" />
        <Text style={styles.toggleText}>NUMPAD</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.inputDisplay}>{input || 'Enter channel...'}</Text>
        <TouchableOpacity onPress={onToggle} style={styles.closeButton}>
          <Icon name="chevron-down" size={24} color="#888888" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.grid}>
        {numbers.map((num) => (
          <TouchableOpacity
            key={num}
            style={[
              styles.button,
              num === 'enter' && styles.enterButton,
            ]}
            onPress={() => {
              if (num === 'enter') {
                handleEnter();
              } else if (num === '.') {
                handleNumberPress('.');
              } else {
                handleNumberPress(num);
              }
            }}
            activeOpacity={0.7}
          >
            {num === 'enter' ? (
              <Icon name="check" size={24} color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>{num}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
      
      {onBackspace && (
        <TouchableOpacity style={styles.backspaceButton} onPress={handleBackspace}>
          <Icon name="backspace" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  inputDisplay: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
  },
  closeButton: {
    padding: 8,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A2A2A',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'center',
    gap: 8,
  },
  toggleText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  button: {
    width: 70,
    height: 55,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  enterButton: {
    backgroundColor: '#4A90D9',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  backspaceButton: {
    position: 'absolute',
    right: 28,
    bottom: 28,
    width: 70,
    height: 55,
    backgroundColor: '#3A3A3A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Numpad;
