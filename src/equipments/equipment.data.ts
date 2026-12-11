export const EQUIPMENT_TYPES = [
  'camera',
  'laptop',
  'sensor',
  'projector',
] as const;
export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];

export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 Kit', type: 'camera', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 2, name: 'Epson EB-X51 Projector', type: 'projector', status: 'repair', pricePerDay: 0, year: 2564 },
  { id: 3, name: 'DHT22 Temp Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2567 },
  { id: 4, name: 'Sony Alpha A6400', type: 'camera', status: 'borrowed', pricePerDay: 500, year: 2565 },
  { id: 5, name: 'ThinkPad X1 Carbon', type: 'laptop', status: 'available', pricePerDay: 400, year: 2567 },
  { id: 6, name: 'Ultrasonic HC-SR04 Pack', type: 'sensor', status: 'borrowed', pricePerDay: 40, year: 2566 },
  { id: 7, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'available', pricePerDay: 650, year: 2567 },
  { id: 8, name: 'BenQ TH585P Projector', type: 'projector', status: 'available', pricePerDay: 350, year: 2565 },
  { id: 9, name: 'Dell Latitude 7440', type: 'laptop', status: 'repair', pricePerDay: 0, year: 2566 },
  { id: 10, name: 'LiDAR Range Sensor', type: 'sensor', status: 'available', pricePerDay: 250, year: 2568 },
];
