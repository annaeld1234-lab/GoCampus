import { Bus, LocationData } from '../types';

const STORAGE_KEY = 'campus_connect_buses_v9';

// Initial dummy data with Driver Details and Schedule Stops
const INITIAL_BUSES: Bus[] = [
  { 
    id: 'bus-101', 
    name: 'Bus 101', 
    route: 'Aluva -> Campus', 
    status: 'active',
    driver: {
      name: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      experience: '15 Years'
    },
    stops: [
      { id: 's1', name: 'Aluva', arrivalTime: '07:30 AM' },
      { id: 's2', name: 'Perumbavoor', arrivalTime: '07:55 AM' },
      { id: 's3', name: 'Kuruppampady', arrivalTime: '08:10 AM' },
      { id: 's4', name: 'Kothamangalam', arrivalTime: '08:35 AM' },
      { id: 's5', name: 'Campus', arrivalTime: '08:50 AM' }
    ]
  },
  { 
    id: 'bus-102', 
    name: 'Bus 102', 
    route: 'Muthalakodam -> Campus', 
    status: 'active',
    driver: {
      name: 'Suresh Babu',
      phone: '+91 98765 43211',
      experience: '8 Years'
    },
    stops: [
      { id: 's1', name: 'Muthalakodam', arrivalTime: '07:40 AM' },
      { id: 's2', name: 'Thodupuzha', arrivalTime: '07:55 AM' },
      { id: 's3', name: 'Chittor', arrivalTime: '08:15 AM' },
      { id: 's4', name: 'Vazhakulam', arrivalTime: '08:30 AM' },
      { id: 's5', name: 'Campus', arrivalTime: '08:50 AM' }
    ]
  },
  { 
    id: 'bus-103', 
    name: 'Bus 103', 
    route: 'Ernakulam -> Campus', 
    status: 'active',
    driver: {
      name: 'Mani K',
      phone: '+91 98765 43212',
      experience: '12 Years'
    },
    stops: [
      { id: 's1', name: 'Ernakulam', arrivalTime: '07:15 AM' },
      { id: 's2', name: 'Aluva', arrivalTime: '07:50 AM' },
      { id: 's3', name: 'Perumbavoor', arrivalTime: '08:15 AM' },
      { id: 's4', name: 'Vazhakulam', arrivalTime: '08:35 AM' },
      { id: 's5', name: 'Campus', arrivalTime: '08:50 AM' }
    ]
  },
  { 
    id: 'bus-104', 
    name: 'Bus 104', 
    route: 'Kuthattukulam -> Campus', 
    status: 'active',
    driver: {
      name: 'Babu Joseph',
      phone: '+91 98765 43213',
      experience: '10 Years'
    },
    stops: [
      { id: 's1', name: 'Kuthattukulam', arrivalTime: '07:20 AM' },
      { id: 's2', name: 'Kolencherry', arrivalTime: '07:50 AM' },
      { id: 's3', name: 'Muvattupuzha', arrivalTime: '08:15 AM' },
      { id: 's4', name: 'Vazhakulam', arrivalTime: '08:35 AM' },
      { id: 's5', name: 'Campus', arrivalTime: '08:50 AM' }
    ]
  },
  { 
    id: 'bus-105', 
    name: 'Bus 105', 
    route: 'Piravom -> Campus', 
    status: 'active',
    driver: {
      name: 'Jose Mathew',
      phone: '+91 98765 43214',
      experience: '14 Years'
    },
    stops: [
      { id: 's1', name: 'Piravom', arrivalTime: '07:30 AM' },
      { id: 's2', name: 'Muvattupuzha', arrivalTime: '08:15 AM' },
      { id: 's3', name: 'Vazhakulam', arrivalTime: '08:35 AM' },
      { id: 's4', name: 'Campus', arrivalTime: '08:50 AM' }
    ]
  },
];

export const getBuses = (): Bus[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BUSES));
    return INITIAL_BUSES;
  }
  return JSON.parse(stored);
};

export const updateBusLocation = (busId: string, location: LocationData): void => {
  const buses = getBuses();
  const updatedBuses = buses.map(bus => {
    if (bus.id === busId) {
      return { ...bus, lastLocation: location, status: 'active' as const };
    }
    return bus;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBuses));
};

export const getBusById = (busId: string): Bus | undefined => {
  const buses = getBuses();
  return buses.find(b => b.id === busId);
};
