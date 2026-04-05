import { NativeModules, Platform } from 'react-native';

const { IRBlaster } = NativeModules;

// Common IR protocols timing patterns (in microseconds)
const IR_PATTERNS = {
  // NEC Protocol (most common)
  NEC: {
    header: [9000, 4500],  // Header pulse and space
    bit0: [560, 560],      // Logical 0
    bit1: [560, 1690],     // Logical 1
    footer: [560],         // End pulse
    frequency: 38000,      // 38kHz carrier
  },
  // Samsung Protocol
  SAMSUNG: {
    header: [4500, 4500],
    bit0: [550, 550],
    bit1: [550, 1650],
    footer: [550],
    frequency: 38000,
  },
  // Sony Protocol
  SONY: {
    header: [2400, 600],
    bit0: [600, 600],
    bit1: [1200, 600],
    footer: [],
    frequency: 40000,
  },
  // LG Protocol
  LG: {
    header: [8000, 4000],
    bit0: [600, 600],
    bit1: [600, 1600],
    footer: [600],
    frequency: 38000,
  },
  // Panasonic Protocol
  PANASONIC: {
    header: [3700, 1800],
    bit0: [400, 1300],
    bit1: [400, 400],
    footer: [400],
    frequency: 37000,
  },
  // Philips RC-5 Protocol
  PHILIPS: {
    header: [],  // No header, starts with data
    bit0: [889, 889],
    bit1: [889, 889],
    footer: [],
    frequency: 36000,
  },
  // Sharp Protocol
  SHARP: {
    header: [320, 1680],
    bit0: [320, 680],
    bit1: [320, 1680],
    footer: [320],
    frequency: 38000,
  },
};

// Common TV IR codes (NEC protocol examples)
const TV_CODES: Record<string, Record<string, number>> = {
  GENERIC: {
    POWER: 0xFF00FF,
    VOL_UP: 0xFF40BF,
    VOL_DOWN: 0xFFC03F,
    CH_UP: 0xFF20DF,
    CH_DOWN: 0xFFA05F,
    MUTE: 0xFF906F,
    SOURCE: 0xFF50AF,
    UP: 0xFF629D,
    DOWN: 0xFFA857,
    LEFT: 0xFF22DD,
    RIGHT: 0xFFC23D,
    ENTER: 0xFF02FD,
    BACK: 0xFFE01F,
    MENU: 0xFF9867,
    HOME: 0xFFB04F,
    NUM_0: 0xFF6897,
    NUM_1: 0xFF30CF,
    NUM_2: 0xFF18E7,
    NUM_3: 0xFF7A85,
    NUM_4: 0xFF10EF,
    NUM_5: 0xFF38C7,
    NUM_6: 0xFF5AA5,
    NUM_7: 0xFF42BD,
    NUM_8: 0xFF4AB5,
    NUM_9: 0xFF52AD,
  },
};

class IRBlasterService {
  private isAvailable: boolean | null = null;

  async checkAvailability(): Promise<boolean> {
    if (Platform.OS !== 'android') {
      return false;
    }
    if (this.isAvailable !== null) {
      return this.isAvailable;
    }
    try {
      this.isAvailable = await IRBlaster.hasIrEmitter();
      return this.isAvailable;
    } catch {
      return false;
    }
  }

  async getCarrierFrequencies(): Promise<Array<{ min: number; max: number }> | null> {
    if (!(await this.checkAvailability())) {
      return null;
    }
    try {
      return await IRBlaster.getCarrierFrequencies();
    } catch {
      return null;
    }
  }

  // Convert hex code to binary array
  private hexToBinary(hex: number, bits: number = 32): number[] {
    const binary: number[] = [];
    for (let i = bits - 1; i >= 0; i--) {
      binary.push((hex >> i) & 1);
    }
    return binary;
  }

  // Build IR pattern from binary data
  private buildPattern(
    binaryData: number[],
    protocol: keyof typeof IR_PATTERNS
  ): number[] {
    const pattern = IR_PATTERNS[protocol];
    const result: number[] = [...pattern.header];

    for (const bit of binaryData) {
      if (bit === 0) {
        result.push(...pattern.bit0);
      } else {
        result.push(...pattern.bit1);
      }
    }

    result.push(...pattern.footer);
    return result;
  }

  async sendCommand(
    command: string,
    brand: string = 'GENERIC',
    protocol: keyof typeof IR_PATTERNS = 'NEC'
  ): Promise<boolean> {
    if (!(await this.checkAvailability())) {
      console.warn('IR Blaster not available on this device');
      return false;
    }

    const codes = TV_CODES[brand] || TV_CODES.GENERIC;
    const code = codes[command];

    if (!code) {
      console.warn(`Unknown command: ${command}`);
      return false;
    }

    try {
      const binaryData = this.hexToBinary(code);
      const pattern = this.buildPattern(binaryData, protocol);
      const frequency = IR_PATTERNS[protocol].frequency;

      await IRBlaster.transmit(frequency, pattern);
      return true;
    } catch (error) {
      console.error('IR transmit error:', error);
      return false;
    }
  }

  // Send raw IR pattern
  async sendRaw(frequency: number, pattern: number[]): Promise<boolean> {
    if (!(await this.checkAvailability())) {
      return false;
    }
    try {
      await IRBlaster.transmit(frequency, pattern);
      return true;
    } catch {
      return false;
    }
  }

  // Learn IR code (placeholder - would need receiver hardware)
  async learnCommand(): Promise<{ frequency: number; pattern: number[] } | null> {
    // This would require an IR receiver, which most phones don't have
    console.warn('IR learning not supported on this device');
    return null;
  }
}

export const irBlaster = new IRBlasterService();
export { IR_PATTERNS, TV_CODES };
