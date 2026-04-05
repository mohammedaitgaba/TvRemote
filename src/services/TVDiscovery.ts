import { TVDevice, TVType } from '../types';
import { NetworkInfo } from 'react-native-network-info';

class TVDiscovery {
  private discoveredDevices: Map<string, TVDevice> = new Map();
  private listeners: ((devices: TVDevice[]) => void)[] = [];
  private isScanning = false;

  // Common TV ports and endpoints to check
  private readonly TV_PORTS = [
    { port: 8001, type: TVType.SAMSUNG, path: '/api/v2/' },
    { port: 8002, type: TVType.SAMSUNG, path: '/api/v2/' },
    { port: 8080, type: TVType.LG, path: '/hdcp/api/data' },
    { port: 3000, type: TVType.ROKU, path: '/query/device-info' },
    { port: 8060, type: TVType.ROKU, path: '/query/device-info' },
    { port: 6466, type: TVType.ANDROID_TV, path: '/apps' },
    { port: 8008, type: TVType.ANDROID_TV, path: '/apps' },
    { port: 8009, type: TVType.ANDROID_TV, path: '/apps' },
    { port: 1925, type: TVType.PHILIPS, path: '/1/system' },
    { port: 1926, type: TVType.PHILIPS, path: '/6/system' },
    { port: 56789, type: TVType.TOSHIBA, path: '/v2/system' },
    { port: 10001, type: TVType.HISENSE, path: '/remote' },
    { port: 80, type: TVType.SONY, path: '/sony/system' },
    { port: 10000, type: TVType.PANASONIC, path: '/nrc/control_0' },
    { port: 55000, type: TVType.SHARP, path: '/command.cgi' },
    { port: 55178, type: TVType.TCL, path: '/system' },
    { port: 8082, type: TVType.VIZIO, path: '/menu_native/dynamic/tv_settings' },
    { port: 9000, type: TVType.VIZIO, path: '/pairing/start' },
    { port: 6095, type: TVType.HISENSE, path: '/remote' },
    { port: 1986, type: TVType.HISENSE, path: '/remote' },
  ];

  // SSDP multicast addresses
  private readonly SSDP_ADDRESSES = [
    '239.255.255.250', // Standard SSDP
  ];

  private readonly SSDP_PORT = 1900;

  async startDiscovery(): Promise<void> {
    if (this.isScanning) return;
    
    this.isScanning = true;
    this.discoveredDevices.clear();
    
    // Start multiple discovery methods
    this.discoverViaSSDP();
    this.discoverViaCommonIPs();
    
    // Notify listeners periodically
    this.startNotificationInterval();
  }

  stopDiscovery(): void {
    this.isScanning = false;
  }

  private startNotificationInterval(): void {
    const interval = setInterval(() => {
      if (!this.isScanning) {
        clearInterval(interval);
        return;
      }
      this.notifyListeners();
    }, 2000);
  }

  private async discoverViaSSDP(): Promise<void> {
    const ssdpMessages = [
      // Samsung Smart TV
      'M-SEARCH * HTTP/1.1\r\n' +
      'HOST: 239.255.255.250:1900\r\n' +
      'MAN: "ssdp:discover"\r\n' +
      'MX: 3\r\n' +
      'ST: urn:samsung.com:device:RemoteControlReceiver:1\r\n\r\n',
      
      // LG Smart TV
      'M-SEARCH * HTTP/1.1\r\n' +
      'HOST: 239.255.255.250:1900\r\n' +
      'MAN: "ssdp:discover"\r\n' +
      'MX: 3\r\n' +
      'ST: urn:lge-com:service:webos-second-screen:1\r\n\r\n',
      
      // Roku
      'M-SEARCH * HTTP/1.1\r\n' +
      'HOST: 239.255.255.250:1900\r\n' +
      'MAN: "ssdp:discover"\r\n' +
      'MX: 3\r\n' +
      'ST: roku:ecp\r\n\r\n',
      
      // Generic Media Renderer
      'M-SEARCH * HTTP/1.1\r\n' +
      'HOST: 239.255.255.250:1900\r\n' +
      'MAN: "ssdp:discover"\r\n' +
      'MX: 3\r\n' +
      'ST: urn:schemas-upnp-org:device:MediaRenderer:1\r\n\r\n',
      
      // All devices
      'M-SEARCH * HTTP/1.1\r\n' +
      'HOST: 239.255.255.250:1900\r\n' +
      'MAN: "ssdp:discover"\r\n' +
      'MX: 3\r\n' +
      'ST: ssdp:all\r\n\r\n',
    ];

    // Since we can't use UDP directly in React Native without native modules,
    // we'll simulate discovery by checking common local network IPs
    console.log('SSDP discovery would be initiated here');
  }

  private async discoverViaCommonIPs(): Promise<void> {
    // Get local network info
    const localIP = await this.getLocalIP();
    if (!localIP) return;

    const subnet = localIP.substring(0, localIP.lastIndexOf('.') + 1);
    
    // Scan common IP ranges
    const promises: Promise<void>[] = [];
    
    for (let i = 1; i < 255; i++) {
      const ip = `${subnet}${i}`;
      promises.push(this.checkIPForTV(ip));
      
      // Batch requests to avoid overwhelming
      if (promises.length >= 50) {
        await Promise.all(promises);
        promises.length = 0;
      }
    }
    
    if (promises.length > 0) {
      await Promise.all(promises);
    }
  }

  private async checkIPForTV(ip: string): Promise<void> {
    for (const { port, type, path } of this.TV_PORTS) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2000);
        
        const response = await fetch(`http://${ip}:${port}${path}`, {
          method: 'GET',
          signal: controller.signal,
        });
        
        clearTimeout(timeout);
        
        if (response.ok || response.status === 401 || response.status === 403) {
          const device: TVDevice = {
            id: `${ip}:${port}`,
            name: await this.getDeviceName(ip, port, type),
            ip,
            port,
            type,
            isConnected: false,
          };
          
          this.discoveredDevices.set(device.id, device);
          break;
        }
      } catch {
        // Device not found on this port, continue
      }
    }
  }

  private async getDeviceName(ip: string, port: number, type: TVType): Promise<string> {
    try {
      switch (type) {
        case TVType.SAMSUNG:
          const samsungResponse = await fetch(`http://${ip}:${port}/api/v2/`, { timeout: 1000 } as any);
          const samsungData = await samsungResponse.json();
          return samsungData.device?.name || `Samsung TV (${ip})`;
          
        case TVType.ROKU:
          const rokuResponse = await fetch(`http://${ip}:${port}/query/device-info`, { timeout: 1000 } as any);
          const rokuText = await rokuResponse.text();
          const friendlyName = rokuText.match(/<friendly-name>(.+?)<\/friendly-name>/);
          return friendlyName ? friendlyName[1] : `Roku (${ip})`;
          
        case TVType.LG:
          return `LG WebOS TV (${ip})`;
          
        case TVType.ANDROID_TV:
          return `Android TV (${ip})`;
          
        case TVType.SONY:
          const sonyResponse = await fetch(`http://${ip}:${port}/sony/system`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ method: 'getSystemInformation', params: [], id: 1, version: '1.0' }),
          } as any);
          const sonyData = await sonyResponse.json();
          return sonyData.result?.[0]?.name || `Sony Bravia (${ip})`;
          
        case TVType.PHILIPS:
          const philipsResponse = await fetch(`http://${ip}:${port}/1/system`, { timeout: 1000 } as any);
          const philipsData = await philipsResponse.json();
          return philipsData.name || `Philips TV (${ip})`;
          
        case TVType.PANASONIC:
          return `Panasonic Viera (${ip})`;
          
        case TVType.SHARP:
          return `Sharp Aquos (${ip})`;
          
        case TVType.TCL:
          return `TCL Roku TV (${ip})`;
          
        case TVType.VIZIO:
          return `VIZIO SmartCast (${ip})`;
          
        case TVType.HISENSE:
          return `Hisense VIDAA (${ip})`;
          
        case TVType.TOSHIBA:
          return `Toshiba Fire TV (${ip})`;
          
        default:
          return `${type} TV (${ip})`;
      }
    } catch {
      return `${type} TV (${ip})`;
    }
  }

  private async getLocalIP(): Promise<string | null> {
    try {
      // Get the actual local IP address
      const ip = await NetworkInfo.getIPV4Address();
      if (ip && ip !== '0.0.0.0') {
        console.log('Local IP detected:', ip);
        return ip;
      }
      
      // Fallback: try to get from WiFi
      const wifiIP = await NetworkInfo.getWIFIIPV4Address();
      if (wifiIP && wifiIP !== '0.0.0.0') {
        console.log('WiFi IP detected:', wifiIP);
        return wifiIP;
      }
      
      console.warn('Could not detect local IP, using fallback');
      return null;
    } catch (error) {
      console.error('Error getting local IP:', error);
      return null;
    }
  }

  addListener(callback: (devices: TVDevice[]) => void): () => void {
    this.listeners.push(callback);
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  private notifyListeners(): void {
    const devices = Array.from(this.discoveredDevices.values());
    this.listeners.forEach(callback => callback(devices));
  }

  getDiscoveredDevices(): TVDevice[] {
    return Array.from(this.discoveredDevices.values());
  }
}

export const tvDiscovery = new TVDiscovery();
