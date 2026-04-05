import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Vibration } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

interface AppShortcut {
  id: string;
  name: string;
  icon: string;
  color: string;
  command: string;
}

const DEFAULT_APPS: AppShortcut[] = [
  { id: 'netflix', name: 'Netflix', icon: 'movie-open', color: '#E50914', command: 'NETFLIX' },
  { id: 'youtube', name: 'YouTube', icon: 'youtube', color: '#FF0000', command: 'YOUTUBE' },
  { id: 'prime', name: 'Prime', icon: 'prime', color: '#00A8E1', command: 'PRIME_VIDEO' },
  { id: 'disney', name: 'Disney+', icon: 'disney', color: '#113CCF', command: 'DISNEY_PLUS' },
  { id: 'hulu', name: 'Hulu', icon: 'hulu', color: '#1CE783', command: 'HULU' },
  { id: 'hbo', name: 'HBO', icon: 'hbo', color: '#9900FF', command: 'HBO_MAX' },
];

interface AppShortcutsProps {
  onAppPress: (command: string) => void;
  apps?: AppShortcut[];
}

const AppShortcuts: React.FC<AppShortcutsProps> = ({ 
  onAppPress, 
  apps = DEFAULT_APPS 
}) => {
  const { settings } = useApp();

  const handlePress = (command: string) => {
    if (settings.hapticFeedback) {
      Vibration.vibrate(20);
    }
    onAppPress(command);
  };

  const getIconName = (icon: string): string => {
    const iconMap: Record<string, string> = {
      'movie-open': 'movie-open',
      'youtube': 'youtube',
      'prime': 'amazon',
      'disney': 'castle',
      'hulu': 'play-circle',
      'hbo': 'filmstrip',
    };
    return iconMap[icon] || 'play-circle';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Apps</Text>
      <View style={styles.grid}>
        {apps.map((app) => (
          <TouchableOpacity
            key={app.id}
            style={[styles.appButton, { backgroundColor: app.color }]}
            onPress={() => handlePress(app.command)}
            activeOpacity={0.8}
          >
            <Icon name={getIconName(app.icon)} size={28} color="#FFFFFF" />
            <Text style={styles.appName}>{app.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
  title: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  appButton: {
    width: 70,
    height: 70,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
});

export default AppShortcuts;
