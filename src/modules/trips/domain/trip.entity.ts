export const TRIP_STATUSES = ['PLANNING', 'CONFIRMED', 'COMPLETED'] as const;

export type TripStatus = (typeof TRIP_STATUSES)[number];

/** Colour tag that helps tell trips apart in the list. */
export const TRIP_COLORS = [
  'BLUE',
  'TEAL',
  'GREEN',
  'YELLOW',
  'ORANGE',
  'RED',
  'PINK',
  'PURPLE',
] as const;

export type TripColor = (typeof TRIP_COLORS)[number];

export type TripRole = 'OWNER' | 'EDITOR' | 'VIEWER';

export interface Trip {
  id: string;
  name: string;
  description?: string | null;
  startDate?: Date | null;
  endDate?: Date | null;
  status: TripStatus;
  color?: TripColor | null;
  createdBy: string;
  currency: string;
  inviteCode: string;
  createdAt: Date;
}

export interface UserTrip extends Trip {
  role: TripRole;
}
