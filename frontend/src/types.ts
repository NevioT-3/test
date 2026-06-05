export type FuelType = 'GASOLINE' | 'DIESEL' | 'GPL' | 'METHANE';

export interface Station {
  id: number;
  name: string;
  brand?: string;
  address: string;
  city: string;
  province: string;
  latitude: number;
  longitude: number;
  latestPrices: Partial<Record<FuelType, Price>>;
}

export interface Price {
  id: number;
  stationId: number;
  fuelType: FuelType;
  price: number;
  updatedAt: string;
}

export interface StatisticsResponse {
  averages: Array<{ fuelType: FuelType; averagePrice: number }>;
  cheapestStation: {
    station: Station;
    fuelType: FuelType;
    price: number;
    updatedAt: string;
  } | null;
  totalStations: number;
  totalHistoryRecords: number;
}

export interface PriceHistoryEntry {
  id: number;
  stationId: number;
  fuelType: FuelType;
  price: number;
  recordedAt: string;
  station: {
    id: number;
    name: string;
    city: string;
    province: string;
  };
}
