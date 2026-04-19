export type ResourceCategory = 'shelter' | 'food' | 'medical' | 'water' | 'power' | 'transport';

export type ResourceStatus = 'open' | 'limited' | 'closed' | 'full';

export interface Resource {
  id: string;
  name: string;
  category: ResourceCategory;
  status: ResourceStatus;
  address: string;
  city: string;
  distance: string;
  capacity?: number;
  currentOccupancy?: number;
  phone?: string;
  hours: string;
  description: string;
  lat: number;
  lng: number;
  services: string[];
  lastUpdated: string;
  verifiedBy?: string;
}

export interface EmergencyAlert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  issuedAt: string;
  affectedAreas: string[];
}

export const EMERGENCY_ALERT: EmergencyAlert = {
  id: 'alert-001',
  level: 'critical',
  title: 'ACTIVE EMERGENCY: Mass Displacement — Kinshasa East',
  message:
    'Population movement underway across Kimbanseke, Masina, and Ndjili communes. Elevated cholera risk. Roads RN1 (km 20–35) and Boulevard Lumumba partially blocked. Avoid tension zones. Follow OCHA guidance.',
  issuedAt: '2026-04-18T09:15:00Z',
  affectedAreas: ['Kimbanseke', 'Masina', 'Ndjili', 'Lemba'],
};

export const RESOURCES: Resource[] = [
  {
    id: 'r-001',
    name: 'École Primaire Kimbanseke — Reception Centre',
    category: 'shelter',
    status: 'open',
    address: 'Avenue de la Paix, Kimbanseke',
    city: 'Kinshasa, Kimbanseke',
    distance: '0.4 km',
    capacity: 650,
    currentOccupancy: 391,
    phone: '+243 81 234 5678',
    hours: '24/7',
    description:
      'Emergency shelter established in school classrooms. Displaced families given priority. UNHCR registration on-site. Dedicated safe space for women and children.',
    lat: -4.4412,
    lng: 15.4023,
    services: ['Bedding', 'Hot Meals', 'UNHCR Registration', 'Women & Children Space', 'Latrines'],
    lastUpdated: '12 min ago',
    verifiedBy: 'UNHCR',
  },
  {
    id: 'r-002',
    name: 'WFP Distribution Point — Masina Market',
    category: 'food',
    status: 'open',
    address: 'Avenue Commerciale, Marché Central de Masina',
    city: 'Kinshasa, Masina',
    distance: '1.3 km',
    phone: '+243 99 876 5432',
    hours: '07:00 – 17:00',
    description:
      'World Food Programme emergency food distribution. 7-day household ration per visit. Priority for families with children under 5 and elderly. No documentation required.',
    lat: -4.3901,
    lng: 15.4312,
    services: ['Dry Rations', 'Ready Meals', 'Therapeutic Nutrition', 'Infant Formula'],
    lastUpdated: '38 min ago',
    verifiedBy: 'WFP',
  },
  {
    id: 'r-003',
    name: 'MSF Mobile Clinic — Ndjili',
    category: 'medical',
    status: 'limited',
    address: 'Route de Ndjili, opposite bus terminal',
    city: 'Kinshasa, Ndjili',
    distance: '2.1 km',
    phone: '+243 81 555 0033',
    hours: '24/7',
    description:
      'MSF medical unit treating trauma, cholera, and acute illness. Estimated wait: 50–75 min. Critical cases redirected to Hôpital Général de Référence. Cholera vaccination available.',
    lat: -4.3788,
    lng: 15.3512,
    services: ['Emergency Care', 'Cholera Treatment', 'Vaccination', 'Mental Health', 'Maternity'],
    lastUpdated: '6 min ago',
    verifiedBy: 'MSF',
  },
  {
    id: 'r-004',
    name: 'UNICEF Water Point — Kimbanseke North',
    category: 'water',
    status: 'open',
    address: 'Carrefour Kimbanseke-Nord, near the church',
    city: 'Kinshasa, Kimbanseke',
    distance: '0.9 km',
    hours: '06:00 – 18:00',
    description:
      'Treated drinking water and hygiene kit distribution. Limit 20 litres per person per day. Purification tablets available free of charge. Temporary UNICEF/WASH standpipe.',
    lat: -4.4515,
    lng: 15.4089,
    services: ['Drinking Water', 'Hygiene Kits', 'Purification Tablets', 'Soap'],
    lastUpdated: '1 hr ago',
    verifiedBy: 'UNICEF / WASH',
  },
  {
    id: 'r-005',
    name: 'École Officielle Bumbu — Secondary Shelter',
    category: 'shelter',
    status: 'limited',
    address: 'Boulevard Kasa-Vubu, Bumbu',
    city: 'Kinshasa, Bumbu',
    distance: '2.7 km',
    capacity: 300,
    currentOccupancy: 274,
    phone: '+243 82 110 9900',
    hours: '24/7',
    description:
      'Secondary shelter nearing capacity. Verify availability before travelling. Overflow may be redirected to the Kimbanseke Reception Centre.',
    lat: -4.3721,
    lng: 15.2698,
    services: ['Bedding', 'Basic Meals', 'Device Charging'],
    lastUpdated: '25 min ago',
    verifiedBy: 'DRC Governorate',
  },
  {
    id: 'r-006',
    name: 'Charging Station — Mission Catholique Matete',
    category: 'power',
    status: 'open',
    address: 'Avenue de l\'Église, Matete',
    city: 'Kinshasa, Matete',
    distance: '1.6 km',
    hours: '07:00 – 21:00',
    description:
      'Free mobile device charging on mission generator. Universal, USB-A and USB-C sockets available. Bring your own cables. Humanitarian WiFi hotspot active.',
    lat: -4.3542,
    lng: 15.3701,
    services: ['USB-A / USB-C', '220V Outlets', 'Humanitarian WiFi'],
    lastUpdated: '4 min ago',
  },
  {
    id: 'r-007',
    name: 'OCHA Evacuation Convoy — Eastern Corridor',
    category: 'transport',
    status: 'open',
    address: 'Multiple pick-up points — see OCHA bulletin',
    city: 'Kinshasa, East Zone',
    distance: 'Varies',
    hours: '24/7 — departures every 2 hrs',
    description:
      'Secured humanitarian convoys evacuating affected areas to reception centres. Vulnerable persons board first. No charge.',
    lat: -4.3950,
    lng: 15.3850,
    services: ['Free Evacuation', 'Accessible Vehicles', 'Security Escort'],
    lastUpdated: '18 min ago',
    verifiedBy: 'OCHA',
  },
  {
    id: 'r-008',
    name: 'Centre de Santé — Lemba (Full)',
    category: 'medical',
    status: 'full',
    address: 'Avenue Kasa-Vubu 142, Lemba',
    city: 'Kinshasa, Lemba',
    distance: '3.2 km',
    phone: '+243 81 778 4455',
    hours: '08:00 – 18:00',
    description:
      'At capacity. Please proceed to the MSF Clinic in Ndjili or call the OCHA emergency line for medical referral.',
    lat: -4.4031,
    lng: 15.3489,
    services: ['Basic Care', 'Referrals'],
    lastUpdated: '45 min ago',
  },
];

export const FILTER_CATEGORIES: { id: ResourceCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all',       label: 'All',          emoji: '◉' },
  { id: 'shelter',   label: 'Shelter',      emoji: '⬡' },
  { id: 'food',      label: 'Restaurants',  emoji: '◈' },
  { id: 'medical',   label: 'Medical',      emoji: '✚' },
  { id: 'water',     label: 'Water',        emoji: '◇' },
  { id: 'power',     label: 'Power',        emoji: '◎' },
  { id: 'transport', label: 'Transport',    emoji: '▷' },
];

export const CATEGORY_COLORS: Record<ResourceCategory, string> = {
  shelter:   '#4F87FF',
  food:      '#F5A524',
  medical:   '#F05252',
  water:     '#22C4E8',
  power:     '#A78BFA',
  transport: '#34D399',
};

export const STATUS_COLORS: Record<ResourceStatus, string> = {
  open:    '#34D399',
  limited: '#F5A524',
  closed:  '#6B7280',
  full:    '#F05252',
};

export const STATUS_LABELS: Record<ResourceStatus, string> = {
  open:    'Open',
  limited: 'Limited',
  closed:  'Closed',
  full:    'At Capacity',
};
