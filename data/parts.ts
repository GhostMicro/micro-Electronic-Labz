export interface ComponentPart {
    type: string;
    category: string;
    pins: string;
    specs: string;
}

export interface SmdMarking {
    type: string;
    partNumber: string;
    specs: string;
}

export const SMD_CODE_DATABASE: Record<string, SmdMarking> = {
    'A7': { type: 'Damping Diode', partNumber: 'BAV99', specs: 'Switching Diode, Dual, SOT-23' },
    'Y1': { type: 'Zener Diode', partNumber: 'BZX84-C12', specs: '12V, 250mW, SOT-23' },
    'L4': { type: 'Schottky Diode', partNumber: 'BAT54', specs: '30V, 200mA, SOT-23' },
    'J3': { type: 'NPN Transistor', partNumber: 'S8050', specs: 'Ic=500mA, SOT-23' },
    'J3Y': { type: 'NPN Transistor', partNumber: 'S8050', specs: 'High current, Ic=500mA, SOT-23' },
    'J6': { type: 'NPN Transistor', partNumber: 'S9014', specs: 'Low Noise, SOT-23' },
    'M7': { type: 'Rectifier Diode', partNumber: '1N4007 SMD', specs: '1A, 1000V, SMA (DO-214AC)' },
    'A2': { type: 'Switching Diode', partNumber: '1N4148 SMD', specs: 'Fast Switching, SOD-123' },
};

export const PART_DATABASE: Record<string, ComponentPart> = {
    'AMS1117': { type: 'LDO Voltage Regulator', category: 'LDO', pins: 'Gnd-Out-In (Tab=Out)', specs: 'Available in 1.2V, 1.8V, 2.5V, 3.3V, 5V, or Adj. Max current 1A.' },
    'LM1117': { type: 'LDO Voltage Regulator', category: 'LDO', pins: 'Gnd-Out-In', specs: 'Similar to AMS1117, high efficiency dropout.' },
    '2N2222': { type: 'NPN Transistor', category: 'BJT', pins: 'E-B-C', specs: 'Ic=800mA, Vceo=40V, hFE=100-300' },
    'BC547': { type: 'NPN Transistor', category: 'BJT', pins: 'C-B-E', specs: 'Ic=100mA, Vceo=45V, Low Noise' },
    'BC557': { type: 'PNP Transistor', category: 'BJT', pins: 'C-B-E', specs: 'Ic=100mA, Vceo=45V, Complementary to BC547' },
    'IRFZ44N': { type: 'N-Channel MOSFET', category: 'MOSFET', pins: 'G-D-S', specs: 'Ids=49A, Vdss=55V, Rds(on)=17.5mΩ' },
    'IRF540': { type: 'N-Channel MOSFET', category: 'MOSFET', pins: 'G-D-S', specs: 'Ids=28A, Vdss=100V' },
    'LM7805': { type: 'Linear Regulator', category: 'IC', pins: 'In-Gnd-Out', specs: 'Fixed 5V Output, Ic=1.5A' },
    'NE555': { type: 'Timer IC', category: 'IC', pins: '8-DIP', specs: 'Operating Voltage: 4.5V to 15V' },
    'TL072': { type: 'Dual Op-Amp', category: 'IC', pins: '8-DIP', specs: 'JFET Input, Low Noise' },
    'LM358': { type: 'Dual Op-Amp', category: 'IC', pins: '8-DIP', specs: 'Single Supply Support' },
    '1N4007': { type: 'Rectifier Diode', category: 'Diode', pins: 'Anode-Cathode', specs: 'If=1A, Vrrm=1000V' },
    '1N4148': { type: 'Signal Diode', category: 'Diode', pins: 'Anode-Cathode', specs: 'Fast Switching, Trr=4ns' },
    'ESP32': { type: 'Microcontroller', category: 'MCU', pins: 'Module/SOC', specs: 'Dual-core, Wi-Fi & Bluetooth' },
    'ATmega328P': { type: 'Microcontroller', category: 'MCU', pins: '28-DIP / TQFP', specs: 'Arduino Uno core' },
};
