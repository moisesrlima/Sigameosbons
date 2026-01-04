export interface GeoLocation {
  lat: number;
  lng: number;
}

export enum AppMode {
  HOME = 'HOME',
  LEADER = 'LEADER', // Sending location
  FOLLOWER = 'FOLLOWER', // Following a location
}

export interface MapMarker {
  position: GeoLocation;
  title: string;
  type: 'me' | 'target' | 'place';
}

export interface Suggestion {
  name: string;
  uri?: string;
}
