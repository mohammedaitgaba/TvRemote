import { TVDevice, TVType, TVCommand } from '../types';

// Samsung Smart TV Key Codes
const SAMSUNG_KEYS: Record<string, string> = {
  POWER: 'KEY_POWER',
  HOME: 'KEY_HOME',
  BACK: 'KEY_BACK',
  UP: 'KEY_UP',
  DOWN: 'KEY_DOWN',
  LEFT: 'KEY_LEFT',
  RIGHT: 'KEY_RIGHT',
  ENTER: 'KEY_ENTER',
  MENU: 'KEY_MENU',
  GUIDE: 'KEY_GUIDE',
  INFO: 'KEY_INFO',
  TOOLS: 'KEY_TOOLS',
  SOURCE: 'KEY_SOURCE',
  VOL_UP: 'KEY_VOLUP',
  VOL_DOWN: 'KEY_VOLDOWN',
  MUTE: 'KEY_MUTE',
  CH_UP: 'KEY_CHUP',
  CH_DOWN: 'KEY_CHDOWN',
  NUM_0: 'KEY_0',
  NUM_1: 'KEY_1',
  NUM_2: 'KEY_2',
  NUM_3: 'KEY_3',
  NUM_4: 'KEY_4',
  NUM_5: 'KEY_5',
  NUM_6: 'KEY_6',
  NUM_7: 'KEY_7',
  NUM_8: 'KEY_8',
  NUM_9: 'KEY_9',
  RED: 'KEY_RED',
  GREEN: 'KEY_GREEN',
  YELLOW: 'KEY_YELLOW',
  BLUE: 'KEY_BLUE',
  PLAY: 'KEY_PLAY',
  PAUSE: 'KEY_PAUSE',
  STOP: 'KEY_STOP',
  REWIND: 'KEY_REWIND',
  FAST_FWD: 'KEY_FF',
  NETFLIX: 'KEY_NETFLIX',
  YOUTUBE: 'KEY_YOUTUBE',
  PRIME_VIDEO: 'KEY_AMAZON',
  DISNEY_PLUS: 'KEY_DISNEY_PLUS',
};

// LG WebOS Key Codes
const LG_KEYS: Record<string, string> = {
  POWER: 'POWER',
  HOME: 'HOME',
  BACK: 'BACK',
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  ENTER: 'ENTER',
  MENU: 'MENU',
  GUIDE: 'GUIDE',
  INFO: 'INFO',
  SOURCE: 'INPUT',
  VOL_UP: 'VOLUMEUP',
  VOL_DOWN: 'VOLUMEDOWN',
  MUTE: 'MUTE',
  CH_UP: 'CHANNELUP',
  CH_DOWN: 'CHANNELDOWN',
  NUM_0: '0',
  NUM_1: '1',
  NUM_2: '2',
  NUM_3: '3',
  NUM_4: '4',
  NUM_5: '5',
  NUM_6: '6',
  NUM_7: '7',
  NUM_8: '8',
  NUM_9: '9',
  RED: 'RED',
  GREEN: 'GREEN',
  YELLOW: 'YELLOW',
  BLUE: 'BLUE',
  PLAY: 'PLAY',
  PAUSE: 'PAUSE',
  STOP: 'STOP',
  REWIND: 'REWIND',
  FAST_FWD: 'FASTFORWARD',
  NETFLIX: 'NETFLIX',
  YOUTUBE: 'YOUTUBE',
  PRIME_VIDEO: 'AMAZON',
};

// Roku Key Codes
const ROKU_KEYS: Record<string, string> = {
  POWER: 'Power',
  HOME: 'Home',
  BACK: 'Back',
  UP: 'Up',
  DOWN: 'Down',
  LEFT: 'Left',
  RIGHT: 'Right',
  ENTER: 'Select',
  MENU: 'Info',
  GUIDE: 'Guide',
  INFO: 'Info',
  SOURCE: 'InputSource',
  VOL_UP: 'VolumeUp',
  VOL_DOWN: 'VolumeDown',
  MUTE: 'VolumeMute',
  PLAY: 'Play',
  PAUSE: 'Play',
  STOP: 'Play',
  REWIND: 'Rev',
  FAST_FWD: 'Fwd',
  BACKSPACE: 'Backspace',
  SEARCH: 'Search',
  NETFLIX: 'launch/12',
  YOUTUBE: 'launch/837',
  PRIME_VIDEO: 'launch/13',
  DISNEY_PLUS: 'launch/291097',
};

// Android TV / Google TV Key Codes
const ANDROID_TV_KEYS: Record<string, string> = {
  POWER: 'POWER',
  HOME: 'HOME',
  BACK: 'BACK',
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  ENTER: 'CENTER',
  MENU: 'MENU',
  GUIDE: 'GUIDE',
  INFO: 'INFO',
  SOURCE: 'TV_INPUT',
  VOL_UP: 'VOLUME_UP',
  VOL_DOWN: 'VOLUME_DOWN',
  MUTE: 'MUTE',
  CH_UP: 'CHANNEL_UP',
  CH_DOWN: 'CHANNEL_DOWN',
  NUM_0: '0',
  NUM_1: '1',
  NUM_2: '2',
  NUM_3: '3',
  NUM_4: '4',
  NUM_5: '5',
  NUM_6: '6',
  NUM_7: '7',
  NUM_8: '8',
  NUM_9: '9',
  PLAY: 'MEDIA_PLAY',
  PAUSE: 'MEDIA_PAUSE',
  STOP: 'MEDIA_STOP',
  REWIND: 'MEDIA_REWIND',
  FAST_FWD: 'MEDIA_FAST_FORWARD',
  NETFLIX: 'netflix',
  YOUTUBE: 'youtube',
  PRIME_VIDEO: 'prime_video',
};

// Sony Bravia Key Codes (REST API)
const SONY_KEYS: Record<string, string> = {
  POWER: 'Power',
  HOME: 'Home',
  BACK: 'Return',
  UP: 'Up',
  DOWN: 'Down',
  LEFT: 'Left',
  RIGHT: 'Right',
  ENTER: 'Enter',
  MENU: 'ActionMenu',
  GUIDE: 'Guide',
  INFO: 'Display',
  SOURCE: 'Input',
  VOL_UP: 'VolumeUp',
  VOL_DOWN: 'VolumeDown',
  MUTE: 'Mute',
  CH_UP: 'ChannelUp',
  CH_DOWN: 'ChannelDown',
  NUM_0: 'Num0',
  NUM_1: 'Num1',
  NUM_2: 'Num2',
  NUM_3: 'Num3',
  NUM_4: 'Num4',
  NUM_5: 'Num5',
  NUM_6: 'Num6',
  NUM_7: 'Num7',
  NUM_8: 'Num8',
  NUM_9: 'Num9',
  PLAY: 'Play',
  PAUSE: 'Pause',
  STOP: 'Stop',
  REWIND: 'Rewind',
  FAST_FWD: 'FastForward',
  NETFLIX: 'Netflix',
  YOUTUBE: 'YouTube',
  PRIME_VIDEO: 'Amazon',
};

// Panasonic Key Codes
const PANASONIC_KEYS: Record<string, string> = {
  POWER: 'POWER',
  HOME: 'HOME',
  BACK: 'BACK',
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  ENTER: 'ENTER',
  MENU: 'MENU',
  GUIDE: 'EPG',
  INFO: 'INFO',
  SOURCE: 'INPUT',
  VOL_UP: 'VOLUP',
  VOL_DOWN: 'VOLDOWN',
  MUTE: 'MUTE',
  CH_UP: 'CHUP',
  CH_DOWN: 'CHDOWN',
  NUM_0: '0',
  NUM_1: '1',
  NUM_2: '2',
  NUM_3: '3',
  NUM_4: '4',
  NUM_5: '5',
  NUM_6: '6',
  NUM_7: '7',
  NUM_8: '8',
  NUM_9: '9',
  PLAY: 'PLAY',
  PAUSE: 'PAUSE',
  STOP: 'STOP',
  REWIND: 'REWIND',
  FAST_FWD: 'FASTFORWARD',
};

// Philips Key Codes (JointSpace API)
const PHILIPS_KEYS: Record<string, string> = {
  POWER: 'Standby',
  HOME: 'Home',
  BACK: 'Back',
  UP: 'CursorUp',
  DOWN: 'CursorDown',
  LEFT: 'CursorLeft',
  RIGHT: 'CursorRight',
  ENTER: 'Confirm',
  MENU: 'Options',
  GUIDE: 'Guide',
  INFO: 'Info',
  SOURCE: 'Source',
  VOL_UP: 'VolumeUp',
  VOL_DOWN: 'VolumeDown',
  MUTE: 'Mute',
  CH_UP: 'ChannelStepUp',
  CH_DOWN: 'ChannelStepDown',
  NUM_0: '0',
  NUM_1: '1',
  NUM_2: '2',
  NUM_3: '3',
  NUM_4: '4',
  NUM_5: '5',
  NUM_6: '6',
  NUM_7: '7',
  NUM_8: '8',
  NUM_9: '9',
  PLAY: 'Play',
  PAUSE: 'Pause',
  STOP: 'Stop',
  REWIND: 'Rewind',
  FAST_FWD: 'FastForward',
};

// Sharp Key Codes
const SHARP_KEYS: Record<string, string> = {
  POWER: 'POWER',
  HOME: 'HOME',
  BACK: 'RETURN',
  UP: 'UP',
  DOWN: 'DOWN',
  LEFT: 'LEFT',
  RIGHT: 'RIGHT',
  ENTER: 'ENTER',
  MENU: 'MENU',
  GUIDE: 'GUIDE',
  INFO: 'DISPLAY',
  SOURCE: 'INPUT',
  VOL_UP: 'VOLUME_UP',
  VOL_DOWN: 'VOLUME_DOWN',
  MUTE: 'MUTE',
  CH_UP: 'CHANNEL_UP',
  CH_DOWN: 'CHANNEL_DOWN',
  NUM_0: '0',
  NUM_1: '1',
  NUM_2: '2',
  NUM_3: '3',
  NUM_4: '4',
  NUM_5: '5',
  NUM_6: '6',
  NUM_7: '7',
  NUM_8: '8',
  NUM_9: '9',
  PLAY: 'PLAY',
  PAUSE: 'PAUSE',
  STOP: 'STOP',
  REWIND: 'REWIND',
  FAST_FWD: 'FAST_FORWARD',
};

class TVController {
  private device: TVDevice | null = null;
  private sessionToken: string | null = null;
  private webSocket: WebSocket | null = null;

  async connect(device: TVDevice): Promise<boolean> {
    this.device = device;
    
    switch (device.type) {
      case TVType.SAMSUNG:
        return this.connectSamsung();
      case TVType.LG:
        return this.connectLG();
      case TVType.ROKU:
        return this.connectRoku();
      case TVType.ANDROID_TV:
        return this.connectAndroidTV();
      case TVType.SONY:
        return this.connectSony();
      case TVType.PANASONIC:
        return this.connectPanasonic();
      case TVType.PHILIPS:
        return this.connectPhilips();
      case TVType.SHARP:
        return this.connectSharp();
      default:
        return this.connectGeneric();
    }
  }

  disconnect(): void {
    if (this.webSocket) {
      this.webSocket.close();
      this.webSocket = null;
    }
    this.device = null;
    this.sessionToken = null;
  }

  async sendCommand(command: string): Promise<boolean> {
    if (!this.device) return false;

    switch (this.device.type) {
      case TVType.SAMSUNG:
        return this.sendSamsungCommand(command);
      case TVType.LG:
        return this.sendLGCommand(command);
      case TVType.ROKU:
        return this.sendRokuCommand(command);
      case TVType.ANDROID_TV:
        return this.sendAndroidTVCommand(command);
      case TVType.SONY:
        return this.sendSonyCommand(command);
      case TVType.PANASONIC:
        return this.sendPanasonicCommand(command);
      case TVType.PHILIPS:
        return this.sendPhilipsCommand(command);
      case TVType.SHARP:
        return this.sendSharpCommand(command);
      default:
        return this.sendGenericCommand(command);
    }
  }

  private async connectSamsung(): Promise<boolean> {
    if (!this.device) return false;
    
    try {
      // Samsung uses WebSocket for remote control
      const wsUrl = `wss://${this.device.ip}:${this.device.port}/api/v2/channels/samsung.remote.control`;
      
      return new Promise((resolve) => {
        this.webSocket = new WebSocket(wsUrl);
        
        this.webSocket.onopen = () => {
          const authMessage = {
            method: 'ms.remote.control',
            params: {
              ClientName: 'TVRemoteController',
              Token: this.sessionToken || '',
            },
          };
          this.webSocket?.send(JSON.stringify(authMessage));
        };
        
        this.webSocket.onmessage = (event) => {
          const data = JSON.parse(event.data);
          if (data.event === 'ms.channel.connect') {
            this.sessionToken = data.data?.token;
            resolve(true);
          }
        };
        
        this.webSocket.onerror = () => resolve(false);
        this.webSocket.onclose = () => resolve(false);
        
        setTimeout(() => resolve(false), 5000);
      });
    } catch {
      return false;
    }
  }

  private async connectLG(): Promise<boolean> {
    if (!this.device) return false;
    
    try {
      // LG WebOS uses WebSocket
      const wsUrl = `ws://${this.device.ip}:${this.device.port}/`;
      
      return new Promise((resolve) => {
        this.webSocket = new WebSocket(wsUrl);
        
        this.webSocket.onopen = () => {
          const registerMessage = {
            type: 'register',
            payload: {
              forcePairing: false,
              pairingType: 'PROMPT',
              manifest: {
                manifestVersion: 1,
                appVersion: '1.0',
                signed: {
                  created: Date.now().toString(),
                  appId: 'com.tvremote.controller',
                  vendorId: 'com.tvremote',
                  localizedAppNames: {},
                  localizedVendorNames: {},
                  permissions: ['LAUNCH', 'LAUNCH_WEBAPP', 'APP_TO_APP', 'CONTROL_AUDIO', 'CONTROL_INPUT_MEDIA_PLAYBACK', 'CONTROL_POWER', 'READ_INSTALLED_APPS', 'READ_LGE_SDX', 'READ_NOTIFICATIONS', 'SEARCH', 'WRITE_SETTINGS', 'WRITE_NOTIFICATION_ALERT', 'CONTROL_INPUT_TV', 'CONTROL_TV_WAKE_ON_LAN'],
                },
              },
            },
          };
          this.webSocket?.send(JSON.stringify(registerMessage));
        };
        
        this.webSocket.onmessage = (event) => {
          const data = JSON.parse(event.data);
          if (data.type === 'registered') {
            this.sessionToken = data.payload['client-key'];
            resolve(true);
          }
        };
        
        this.webSocket.onerror = () => resolve(false);
        setTimeout(() => resolve(false), 5000);
      });
    } catch {
      return false;
    }
  }

  private async connectRoku(): Promise<boolean> {
    // Roku uses HTTP POST for commands, no persistent connection needed
    return true;
  }

  private async connectAndroidTV(): Promise<boolean> {
    // Android TV uses ADB or specific protocols
    // For now, we'll use a simplified approach
    return true;
  }

  private async connectGeneric(): Promise<boolean> {
    return true;
  }

  private async connectSony(): Promise<boolean> {
    // Sony uses HTTP REST API with pre-shared key or OAuth
    // Try to verify connection by getting system info
    try {
      const response = await fetch(`http://${this.device?.ip}:${this.device?.port}/sony/system`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Auth-PSK': '0000', // Default pre-shared key
        },
        body: JSON.stringify({
          method: 'getSystemInformation',
          params: [],
          id: 1,
          version: '1.0',
        }),
      });
      return response.ok;
    } catch {
      // If auth fails, still return true - we'll try without auth for commands
      return true;
    }
  }

  private async connectPanasonic(): Promise<boolean> {
    // Panasonic uses HTTP API
    return true;
  }

  private async connectPhilips(): Promise<boolean> {
    // Philips uses JointSpace API (similar to HTTP)
    return true;
  }

  private async connectSharp(): Promise<boolean> {
    // Sharp uses IP Control
    return true;
  }

  private async sendSamsungCommand(command: string): Promise<boolean> {
    if (!this.webSocket || !this.device) return false;
    
    const keyCode = SAMSUNG_KEYS[command] || command;
    
    const message = {
      method: 'ms.remote.control',
      params: {
        Cmd: 'Click',
        DataOfCmd: keyCode,
        Option: 'false',
        TypeOfRemote: 'SendRemoteKey',
      },
    };
    
    try {
      this.webSocket.send(JSON.stringify(message));
      return true;
    } catch {
      return false;
    }
  }

  private async sendLGCommand(command: string): Promise<boolean> {
    if (!this.webSocket || !this.device) return false;
    
    const keyCode = LG_KEYS[command] || command;
    
    const message = {
      type: 'request',
      uri: `ssap://system/launcher/launch`,
      payload: {
        name: keyCode,
      },
    };
    
    // For button commands
    if (['UP', 'DOWN', 'LEFT', 'RIGHT', 'ENTER', 'BACK', 'HOME'].includes(command)) {
      const buttonMessage = {
        type: 'request',
        uri: `ssap://com.webos.service.networkinput/button`,
        payload: {
          name: keyCode,
        },
      };
      
      try {
        this.webSocket.send(JSON.stringify(buttonMessage));
        return true;
      } catch {
        return false;
      }
    }
    
    try {
      this.webSocket.send(JSON.stringify(message));
      return true;
    } catch {
      return false;
    }
  }

  private async sendRokuCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = ROKU_KEYS[command] || command;
    
    try {
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/keypress/${keyCode}`, {
        method: 'POST',
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private async sendAndroidTVCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = ANDROID_TV_KEYS[command] || command;
    
    try {
      // Try to send via HTTP if the TV supports it
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/input/key`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ key: keyCode }),
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private async sendGenericCommand(command: string): Promise<boolean> {
    // Fallback implementation
    console.log(`Sending generic command: ${command}`);
    return true;
  }

  private async sendSonyCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = SONY_KEYS[command] || command;
    
    try {
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/sony/ircc`, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/xml; charset=UTF-8',
          'SOAPACTION': '"urn:schemas-sony-com:service:IRCC:1#X_SendIRCC"',
          'X-Auth-PSK': '0000', // Default PSK, user should configure
        },
        body: `<?xml version="1.0"?>
          <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
            <s:Body>
              <u:X_SendIRCC xmlns:u="urn:schemas-sony-com:service:IRCC:1">
                <IRCCCode>${keyCode}</IRCCCode>
              </u:X_SendIRCC>
            </s:Body>
          </s:Envelope>`,
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private async sendPanasonicCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = PANASONIC_KEYS[command] || command;
    
    try {
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/nrc/control_0`, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/xml; charset=utf-8',
          'SOAPACTION': '"urn:panasonic-com:service:p00NetworkControl:1#X_SendKey"',
        },
        body: `<?xml version="1.0" encoding="utf-8"?>
          <s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">
            <s:Body>
              <u:X_SendKey xmlns:u="urn:panasonic-com:service:p00NetworkControl:1">
                <X_KeyEvent>${keyCode}</X_KeyEvent>
              </u:X_SendKey>
            </s:Body>
          </s:Envelope>`,
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  private async sendPhilipsCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = PHILIPS_KEYS[command] || command;
    
    try {
      // Philips JointSpace API v6
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/6/input/key`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ key: keyCode }),
      });
      
      if (!response.ok) {
        // Try v5 API
        const v5Response = await fetch(`http://${this.device.ip}:${this.device.port}/5/input/key`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ key: keyCode }),
        });
        return v5Response.ok;
      }
      
      return true;
    } catch {
      return false;
    }
  }

  private async sendSharpCommand(command: string): Promise<boolean> {
    if (!this.device) return false;
    
    const keyCode = SHARP_KEYS[command] || command;
    
    try {
      // Sharp IP Control uses simple HTTP GET with auth
      const response = await fetch(`http://${this.device.ip}:${this.device.port}/command.cgi?Command=${keyCode}`, {
        method: 'GET',
        headers: {
          'Authorization': 'Basic ' + btoa('admin:password'), // Default credentials
        },
      });
      return response.ok;
    } catch {
      return false;
    }
  }

  getDevice(): TVDevice | null {
    return this.device;
  }

  isConnected(): boolean {
    return this.device !== null && 
           (this.device.type === TVType.ROKU || 
            this.device.type === TVType.ANDROID_TV ||
            (this.webSocket !== null && this.webSocket.readyState === WebSocket.OPEN));
  }
}

export const tvController = new TVController();
export { SAMSUNG_KEYS, LG_KEYS, ROKU_KEYS, ANDROID_TV_KEYS, SONY_KEYS, PANASONIC_KEYS, PHILIPS_KEYS, SHARP_KEYS };
