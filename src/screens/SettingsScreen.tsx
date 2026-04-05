import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';

const SettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { settings, updateSettings, disconnectDevice, devices } = useApp();

  const renderSettingItem = (
    icon: string,
    title: string,
    subtitle: string,
    value: boolean,
    onToggle: (value: boolean) => void
  ) => (
    <View style={styles.settingItem}>
      <View style={styles.settingIcon}>
        <Icon name={icon} size={24} color="#4A90D9" />
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#3A3A3A', true: '#4A90D9' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={28} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          {renderSettingItem(
            'vibrate',
            'Haptic Feedback',
            'Vibrate when pressing buttons',
            settings.hapticFeedback,
            (value) => updateSettings({ hapticFeedback: value })
          )}
          
          {renderSettingItem(
            'volume-high',
            'Sound Effects',
            'Play sound when pressing buttons',
            settings.soundEffects,
            (value) => updateSettings({ soundEffects: value })
          )}
          
          {renderSettingItem(
            'theme-light-dark',
            'Dark Mode',
            'Use dark theme throughout the app',
            settings.darkMode,
            (value) => updateSettings({ darkMode: value })
          )}
          
          {renderSettingItem(
            'connection',
            'Auto Connect',
            'Automatically connect to last TV',
            settings.autoConnect,
            (value) => updateSettings({ autoConnect: value })
          )}
        </View>

        {/* Connection Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connection</Text>
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate('Devices')}
          >
            <View style={styles.settingIcon}>
              <Icon name="television" size={24} color="#4A90D9" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Manage Devices</Text>
              <Text style={styles.settingSubtitle}>{devices.length} device(s) saved</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#888888" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={disconnectDevice}
          >
            <View style={[styles.settingIcon, { backgroundColor: '#FF444420' }]}>
              <Icon name="lan-disconnect" size={24} color="#FF4444" />
            </View>
            <View style={styles.settingText}>
              <Text style={[styles.settingTitle, { color: '#FF4444' }]}>
                Disconnect Current TV
              </Text>
            </View>
            <Icon name="chevron-right" size={24} color="#888888" />
          </TouchableOpacity>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => Linking.openURL('https://github.com')}
          >
            <View style={styles.settingIcon}>
              <Icon name="help-circle" size={24} color="#4A90D9" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Help & Support</Text>
              <Text style={styles.settingSubtitle}>Get help with using the app</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#888888" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => Linking.openURL('https://github.com')}
          >
            <View style={styles.settingIcon}>
              <Icon name="information" size={24} color="#4A90D9" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>About</Text>
              <Text style={styles.settingSubtitle}>Version 1.0.0</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#888888" />
          </TouchableOpacity>
        </View>

        {/* Supported TVs Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Supported TV Brands</Text>
          <View style={styles.brandsContainer}>
            {['Samsung', 'LG', 'Sony', 'Roku', 'Android TV', 'TCL', 'Hisense', 'Philips', 'Panasonic', 'Vizio'].map((brand) => (
              <View key={brand} style={styles.brandBadge}>
                <Text style={styles.brandText}>{brand}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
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
  section: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  sectionTitle: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#4A90D920',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    flex: 1,
    marginLeft: 16,
  },
  settingTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  settingSubtitle: {
    color: '#888888',
    fontSize: 13,
    marginTop: 2,
  },
  brandsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandBadge: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  brandText: {
    color: '#AAAAAA',
    fontSize: 13,
    fontWeight: '500',
  },
  bottomPadding: {
    height: 40,
  },
});

export default SettingsScreen;
