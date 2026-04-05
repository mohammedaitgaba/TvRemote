import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useApp } from '../context/AppContext';
import ConnectionStatus from '../components/ConnectionStatus';
import DirectionalPad from '../components/DirectionalPad';
import VolumeControl from '../components/VolumeControl';
import AppShortcuts from '../components/AppShortcuts';
import Numpad from '../components/Numpad';
import MediaControls from '../components/MediaControls';
import RemoteButton from '../components/RemoteButton';

const RemoteScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { currentDevice, sendCommand } = useApp();
  const [showNumpad, setShowNumpad] = useState(false);
  const [showMedia, setShowMedia] = useState(false);

  const handleCommand = async (command: string) => {
    await sendCommand(command);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>TV Remote</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Icon name="cog" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Connection Status */}
        <ConnectionStatus
          device={currentDevice}
          onPress={() => navigation.navigate('Devices')}
        />

        {/* Power & Source Row */}
        <View style={styles.powerRow}>
          <RemoteButton
            icon="power"
            onPress={() => handleCommand('POWER')}
            size="large"
            backgroundColor="#FF4444"
          />
          <RemoteButton
            icon="import"
            label="Source"
            onPress={() => handleCommand('SOURCE')}
            size="large"
            backgroundColor="#2A2A2A"
          />
          <RemoteButton
            icon="information"
            onPress={() => handleCommand('INFO')}
            size="large"
            backgroundColor="#2A2A2A"
          />
          <RemoteButton
            icon="menu"
            onPress={() => handleCommand('MENU')}
            size="large"
            backgroundColor="#2A2A2A"
          />
        </View>

        {/* Main Controls */}
        <View style={styles.mainControls}>
          {/* Volume & Channel */}
          <VolumeControl
            onVolUp={() => handleCommand('VOL_UP')}
            onVolDown={() => handleCommand('VOL_DOWN')}
            onMute={() => handleCommand('MUTE')}
            onChUp={() => handleCommand('CH_UP')}
            onChDown={() => handleCommand('CH_DOWN')}
          />

          {/* Directional Pad */}
          <DirectionalPad
            onUp={() => handleCommand('UP')}
            onDown={() => handleCommand('DOWN')}
            onLeft={() => handleCommand('LEFT')}
            onRight={() => handleCommand('RIGHT')}
            onEnter={() => handleCommand('ENTER')}
            onBack={() => handleCommand('BACK')}
            onHome={() => handleCommand('HOME')}
            onMenu={() => handleCommand('MENU')}
          />
        </View>

        {/* App Shortcuts */}
        <View style={styles.section}>
          <AppShortcuts onAppPress={handleCommand} />
        </View>

        {/* Toggle Buttons */}
        <View style={styles.toggleRow}>
          <RemoteButton
            icon={showNumpad ? 'keyboard-close' : 'dialpad'}
            onPress={() => {
              setShowNumpad(!showNumpad);
              setShowMedia(false);
            }}
            size="medium"
            backgroundColor="#3A3A3A"
          />
          <RemoteButton
            icon={showMedia ? 'movie-off' : 'movie'}
            onPress={() => {
              setShowMedia(!showMedia);
              setShowNumpad(false);
            }}
            size="medium"
            backgroundColor="#3A3A3A"
          />
          <RemoteButton
            icon="record-circle"
            onPress={() => handleCommand('GUIDE')}
            size="medium"
            backgroundColor="#3A3A3A"
          />
        </View>

        {/* Numpad */}
        {showNumpad && (
          <View style={styles.section}>
            <Numpad
              onNumberPress={(num) => handleCommand(`NUM_${num}`)}
              onBackspace={() => handleCommand('BACK')}
              onEnter={() => handleCommand('ENTER')}
              visible={true}
              onToggle={() => setShowNumpad(false)}
            />
          </View>
        )}

        {/* Media Controls */}
        {showMedia && (
          <View style={styles.section}>
            <MediaControls
              onPlay={() => handleCommand('PLAY')}
              onPause={() => handleCommand('PAUSE')}
              onStop={() => handleCommand('STOP')}
              onRewind={() => handleCommand('REWIND')}
              onFastForward={() => handleCommand('FAST_FWD')}
              onSkipBack={() => handleCommand('LEFT')}
              onSkipForward={() => handleCommand('RIGHT')}
            />
          </View>
        )}

        {/* Color Buttons */}
        <View style={styles.colorButtons}>
          <RemoteButton
            onPress={() => handleCommand('RED')}
            size="small"
            backgroundColor="#FF0000"
          />
          <RemoteButton
            onPress={() => handleCommand('GREEN')}
            size="small"
            backgroundColor="#00FF00"
          />
          <RemoteButton
            onPress={() => handleCommand('YELLOW')}
            size="small"
            backgroundColor="#FFFF00"
          />
          <RemoteButton
            onPress={() => handleCommand('BLUE')}
            size="small"
            backgroundColor="#0000FF"
          />
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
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
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  powerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 16,
    marginBottom: 24,
  },
  mainControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 24,
  },
  colorButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  bottomPadding: {
    height: 40,
  },
});

export default RemoteScreen;
