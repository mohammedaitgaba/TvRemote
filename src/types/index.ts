export interface TVDevice {
  id: string;
  name: string;
  ip: string;
  port: number;
  type: TVType;
  model?: string;
  manufacturer?: string;
  isConnected: boolean;
  lastConnected?: Date;
}

export enum TVType {
  SAMSUNG = 'samsung',
  LG = 'lg',
  ROKU = 'roku',
  ANDROID_TV = 'android_tv',
  SONY = 'sony',
  TOSHIBA = 'toshiba',
  PHILIPS = 'philips',
  HISENSE = 'hisense',
  TCL = 'tcl',
  VIZIO = 'vizio',
  PANASONIC = 'panasonic',
  SHARP = 'sharp',
  UNKNOWN = 'unknown',
}

export interface TVCommand {
  name: string;
  code: string;
  type: 'key' | 'app' | 'input';
}

export interface RemoteLayout {
  id: string;
  name: string;
  tvType: TVType;
  buttons: RemoteButton[];
}

export interface RemoteButton {
  id: string;
  label: string;
  icon?: string;
  command: string;
  position: { row: number; col: number };
  size: 'small' | 'medium' | 'large';
  color?: string;
  shape: 'circle' | 'square' | 'rectangle' | 'round';
}

export interface AppSettings {
  hapticFeedback: boolean;
  soundEffects: boolean;
  autoConnect: boolean;
  darkMode: boolean;
  defaultTV?: string;
}
