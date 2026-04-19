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
  title: 'ACTIVE EMERGENCY: Severe Flooding — Bay Area',
  message: 'Flash flood warning in effect until 11:59 PM. Evacuations ordered in zones A & B. Roads closed: I-80 E at Carlson Blvd, San Pablo Ave between Richmond and El Cerrito.',
  issuedAt: '2026-04-18T14:30:00Z',
  affectedAreas: ['Richmond', 'El Cerrito', 'San Pablo', 'Albany'],
};

export const RESOURCES: Resource[] = [
  {
    id: 'r-001',
    name: 'Richmond Civic Center Shelter',
    category: 'shelter',
    status: 'open',
    address: '450 Civic Center Plaza',
    city: 'Richmond, CA',
    distance: '0.3 mi',
    capacity: 400,
    currentOccupancy: 218,
    phone: '(510) 620-6512',
    hours: '24/7',
    description: 'Large emergency shelter with cots, blankets, and basic amenities. Pet-friendly area available. ADA accessible.',
    lat: 37.9358,
    lng: -122.3477,
    services: ['Cots & Bedding', 'Hot Meals', 'Showers', 'WiFi', 'Pet Friendly', 'ADA Access'],
    lastUpdated: '15 min ago',
    verifiedBy: 'Red Cross',
  },
  {
    id: 'r-002',
    name: 'El Cerrito Community Food Hub',
    category: 'food',
    status: 'open',
    address: '11180 San Pablo Ave',
    city: 'El Cerrito, CA',
    distance: '1.1 mi',
    phone: '(510) 215-4380',
    hours: '8:00 AM – 8:00 PM',
    description: 'Emergency food distribution center. Families may receive a 3-day supply per visit. No ID required.',
    lat: 37.9023,
    lng: -122.3117,
    services: ['Hot Meals', 'Grocery Packages', 'Baby Formula', 'Dietary Options'],
    lastUpdated: '42 min ago',
    verifiedBy: 'Alameda County OES',
  },
  {
    id: 'r-003',
    name: 'Highland Hospital Field Clinic',
    category: 'medical',
    status: 'limited',
    address: '1411 East 31st St',
    city: 'Oakland, CA',
    distance: '2.4 mi',
    phone: '(510) 437-4800',
    hours: '24/7',
    description: 'Overflow medical clinic for non-critical injuries and illnesses. Estimated wait: 45–60 min. Critical cases still go to ER.',
    lat: 37.8069,
    lng: -122.2568,
    services: ['First Aid', 'Prescriptions', 'Mental Health', 'Tetanus Shots'],
    lastUpdated: '8 min ago',
    verifiedBy: 'UCSF Health',
  },
  {
    id: 'r-004',
    name: 'San Pablo Water Distribution',
    category: 'water',
    status: 'open',
    address: 'Giant Road & Market Ave',
    city: 'San Pablo, CA',
    distance: '0.8 mi',
    hours: '7:00 AM – 7:00 PM',
    description: 'Free bottled water distribution. Limit 2 cases per household. Bring your own containers for bulk water fill.',
    lat: 37.9615,
    lng: -122.3449,
    services: ['Bottled Water', 'Bulk Water Fill', 'Sanitation Kits'],
    lastUpdated: '1 hr ago',
    verifiedBy: 'EBMUD',
  },
  {
    id: 'r-005',
    name: 'Albany Community Center',
    category: 'shelter',
    status: 'limited',
    address: '1249 Marin Ave',
    city: 'Albany, CA',
    distance: '1.9 mi',
    capacity: 150,
    currentOccupancy: 138,
    phone: '(510) 524-9283',
    hours: '24/7',
    description: 'Secondary shelter reaching capacity. Check in at front desk. Overflow may be directed to nearby schools.',
    lat: 37.8904,
    lng: -122.2977,
    services: ['Cots & Bedding', 'Basic Meals', 'Charging Stations'],
    lastUpdated: '22 min ago',
    verifiedBy: 'City of Albany',
  },
  {
    id: 'r-006',
    name: 'BART Emergency Charging Station',
    category: 'power',
    status: 'open',
    address: '2600 MacDonald Ave',
    city: 'Richmond, CA',
    distance: '0.5 mi',
    hours: '6:00 AM – 10:00 PM',
    description: 'Free device charging using BART backup generators. USB-A, USB-C, and 120V outlets available. Bring your own cables.',
    lat: 37.9368,
    lng: -122.3531,
    services: ['USB Charging', 'AC Outlets', 'WiFi Hotspot'],
    lastUpdated: '5 min ago',
  },
  {
    id: 'r-007',
    name: 'AC Transit Emergency Bus Routes',
    category: 'transport',
    status: 'open',
    address: 'Multiple pickup points',
    city: 'Contra Costa County',
    distance: 'Varies',
    hours: '24/7',
    description: 'Free emergency transit running every 30 min between affected zones and shelters. No fare required. Show of ID optional.',
    lat: 37.9200,
    lng: -122.3200,
    services: ['Free Rides', 'Accessible Vehicles', 'Evacuation Routes'],
    lastUpdated: '12 min ago',
    verifiedBy: 'AC Transit',
  },
  {
    id: 'r-008',
    name: 'North Richmond Health Tent',
    category: 'medical',
    status: 'full',
    address: '500 Chesley Ave',
    city: 'Richmond, CA',
    distance: '1.3 mi',
    phone: '(510) 412-9810',
    hours: '8:00 AM – 6:00 PM',
    description: 'At capacity. Please proceed to Highland Hospital Field Clinic or call 211 for referral.',
    lat: 37.9461,
    lng: -122.3628,
    services: ['First Aid', 'Referrals'],
    lastUpdated: '30 min ago',
  },
];

export const FILTER_CATEGORIES: { id: ResourceCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'All', emoji: '🗺️' },
  { id: 'shelter', label: 'Shelter', emoji: '🏠' },
  { id: 'food', label: 'Food', emoji: '🍽️' },
  { id: 'medical', label: 'Medical', emoji: '🏥' },
  { id: 'water', label: 'Water', emoji: '💧' },
  { id: 'power', label: 'Power', emoji: '⚡' },
  { id: 'transport', label: 'Transport', emoji: '🚌' },
];

export const CATEGORY_COLORS: Record<ResourceCategory, string> = {
  shelter: '#3B82F6',
  food: '#F59E0B',
  medical: '#EF4444',
  water: '#06B6D4',
  power: '#8B5CF6',
  transport: '#10B981',
};

export const STATUS_COLORS: Record<ResourceStatus, string> = {
  open: '#10B981',
  limited: '#F59E0B',
  closed: '#6B7280',
  full: '#EF4444',
};

export const STATUS_LABELS: Record<ResourceStatus, string> = {
  open: 'Open',
  limited: 'Limited',
  closed: 'Closed',
  full: 'At Capacity',
};
