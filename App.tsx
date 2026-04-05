import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'react-native';
import Toast from 'react-native-toast-message';

import { AppProvider } from './src/context/AppContext';
import { RemoteScreen, DevicesScreen, SettingsScreen } from './src/screens';

const Stack = createStackNavigator();

const App: React.FC = () => {
  return (
    <AppProvider>
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
        <Stack.Navigator
          initialRouteName="Remote"
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#0A0A0A' },
          }}
        >
          <Stack.Screen name="Remote" component={RemoteScreen} />
          <Stack.Screen 
            name="Devices" 
            component={DevicesScreen}
            options={{
              presentation: 'modal',
            }}
          />
          <Stack.Screen 
            name="Settings" 
            component={SettingsScreen}
            options={{
              presentation: 'modal',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </AppProvider>
  );
};

export default App;
