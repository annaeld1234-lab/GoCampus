export interface LocationData {
  latitude: number;
  longitude: number;
  timestamp: number;
  address?: string; // Optional reverse geocoded address (simulated)
}

export interface DriverProfile {
  name: string;
  phone: string;
  experience: string;
}

export interface BusStop {
  id: string;
  name: string;
  arrivalTime: string; // e.g., "08:15 AM"
}

export interface Bus {
  id: string;
  name: string;
  route: string;
  status: 'active' | 'inactive';
  lastLocation?: LocationData;
  driver: DriverProfile;
  stops: BusStop[];
}

export enum UserRole {
  NONE = 'NONE',
  DRIVER = 'DRIVER',
  STUDENT = 'STUDENT'
}

export interface User {
  username: string;
  password?: string; // In a real app, never store plain text passwords
  name: string;
  role: UserRole;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
